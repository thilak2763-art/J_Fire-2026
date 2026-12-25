/* J Fire Desk data layer: works offline on this device, syncs one JSON file in Google Drive. */
(function(){"use strict";
var C=window.JF_CONFIG||{},P="jfdesk.",FILE=C.FILE_NAME||"JFire-Desk-Data.json",SCOPE="https://www.googleapis.com/auth/drive openid email";
var DRIVE="https://www.googleapis.com/drive/v3/files";
var store={docs:{}},subs=[],tok=null,tokExp=0,tc=null,pend=null,busy=false,again=false,pushT=0,cbs=[],stat="",statLive=false,noFile=false;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(P+k);if(v===null)localStorage.removeItem(P+k);else localStorage.setItem(P+k,v)}catch(e){}return null}
var email=ls("email")||"",fileId=ls("fid")||"";
function save(){ls("data",JSON.stringify(store))}
function load(){try{var j=JSON.parse(ls("data"));if(j&&j.docs)store=j}catch(e){}
  if(!Object.keys(store.docs).length&&window.JF_SEED){Object.keys(window.JF_SEED).forEach(function(k){store.docs[k]={d:window.JF_SEED[k],u:0,x:false}});save()}}
function clone(o){return JSON.parse(JSON.stringify(o))}
function newId(){var a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",s="";var r=crypto.getRandomValues(new Uint8Array(20));for(var i=0;i<20;i++)s+=a[r[i]%a.length];return s}
/* ---- local db with the same calls the app already uses ---- */
function colDocs(name){var out=[],pre=name+"/";Object.keys(store.docs).forEach(function(k){var e=store.docs[k];if(e.x||k.indexOf(pre)!==0)return;var id=k.slice(pre.length);if(id.indexOf("/")>=0)return;out.push({id:id,data:function(){return clone(e.d)}})});return out}
function emit(){subs.slice().forEach(function(s){try{s.run()}catch(e){}})}
function touch(){save();emit();clearTimeout(pushT);pushT=setTimeout(syncNow,1500)}
function docRef(path,id){return{id:id,
  set:function(d){store.docs[path]={d:clone(d),u:Date.now(),x:false};touch();return Promise.resolve()},
  update:function(d){var e=store.docs[path];var base=e&&!e.x?clone(e.d):{};Object.keys(d).forEach(function(k){if(d[k]&&d[k].__delete__)delete base[k];else base[k]=d[k]});store.docs[path]={d:base,u:Date.now(),x:false};touch();return Promise.resolve()},
  delete:function(){store.docs[path]={d:{},u:Date.now(),x:true};touch();return Promise.resolve()},
  onSnapshot:function(cb){var s={run:function(){var e=store.docs[path];cb({exists:!!(e&&!e.x),data:function(){return e&&!e.x?clone(e.d):undefined}})}};subs.push(s);setTimeout(s.run,0);return function(){subs=subs.filter(function(x){return x!==s})}}}}
var db={collection:function(name){return{doc:function(id){id=id||newId();return docRef(name+"/"+id,id)},
  onSnapshot:function(cb){var s={run:function(){cb({docs:colDocs(name)})}};subs.push(s);setTimeout(s.run,0);return function(){subs=subs.filter(function(x){return x!==s})}}}},
  doc:function(path){var p=path.split("/");return docRef(path,p[p.length-1])}};
/* ---- status pill ---- */
function status(t,live){if(t!==undefined){stat=t;statLive=!!live}
  var text=stat;if(!C.CLIENT_ID)text="This device only";else if(!tok&&!busy&&!live)text=ls("signed")?"Tap to reconnect":"Sign in to sync";
  var s=document.getElementById("sync");if(s&&s.lastChild){s.className="sync"+(live?" live":"");s.lastChild.textContent=text}
  cbs.forEach(function(f){try{f()}catch(e){}})}
/* ---- Google sign-in ---- */
function initGsi(cb){if(window.google&&google.accounts&&google.accounts.oauth2){cb(true);return}
  var s=document.createElement("script");s.src="https://accounts.google.com/gsi/client";s.async=true;s.onload=function(){cb(true)};s.onerror=function(){cb(false)};document.head.appendChild(s)}
function requestToken(interactive){return new Promise(function(res){
  initGsi(function(ok){if(!ok){status("Offline",false);res(false);return}
    if(!tc)tc=google.accounts.oauth2.initTokenClient({client_id:C.CLIENT_ID,scope:SCOPE,
      callback:function(r){var p=pend;pend=null;if(!r||r.error){if(p)p(false);return}tok=r.access_token;tokExp=Date.now()+((r.expires_in||3600)-90)*1000;ls("signed","1");ls("consented","1");
        (email?Promise.resolve():fetch("https://www.googleapis.com/oauth2/v3/userinfo",{headers:{Authorization:"Bearer "+tok}}).then(function(x){return x.json()}).then(function(j){if(j.email){email=j.email;ls("email",email)}}).catch(function(){})).then(function(){closeGate();syncNow();if(p)p(true)})},
      error_callback:function(){var p=pend;pend=null;if(p)p(false)}});
    pend=res;try{tc.requestAccessToken({prompt:interactive?(ls("consented")?"":"consent"):"",login_hint:email||undefined})}catch(e){pend=null;res(false)}})})}
/* ---- Drive file ---- */
async function api(url,opt){opt=opt||{};opt.headers=Object.assign({Authorization:"Bearer "+tok},opt.headers||{});var r=await fetch(url,opt);
  if(r.status===401){tok=null;status();throw new Error("auth")}
  if(!r.ok){var t="";try{t=await r.text()}catch(e){}throw new Error("drive "+r.status+" "+t.slice(0,100))}return r}
async function ensureFile(){if(fileId)return fileId;
  var r=await api(DRIVE+"?q="+encodeURIComponent("name='"+FILE+"' and trashed=false")+"&orderBy=createdTime&fields=files(id)&pageSize=5");var j=await r.json();
  if(j.files&&j.files.length){fileId=j.files[0].id;ls("fid",fileId);noFile=false;return fileId}
  if(!C.OWNER_EMAIL||!email||email.toLowerCase()!==String(C.OWNER_EMAIL).toLowerCase()){noFile=true;throw new Error("nofile")}
  var b="jfb"+Date.now(),body="--"+b+"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"+JSON.stringify({name:FILE,mimeType:"application/json"})+"\r\n--"+b+"\r\nContent-Type: application/json\r\n\r\n"+JSON.stringify(store)+"\r\n--"+b+"--";
  r=await api("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id",{method:"POST",headers:{"Content-Type":"multipart/related; boundary="+b},body:body});
  fileId=(await r.json()).id;ls("fid",fileId);noFile=false;return fileId}
async function syncNow(){if(!C.CLIENT_ID)return;if(!tok||Date.now()>tokExp){status();return}
  if(busy){again=true;return}busy=true;status("Syncing",false);
  try{await ensureFile();var r=await api(DRIVE+"/"+fileId+"?alt=media");var remote={docs:{}};try{var j=JSON.parse(await r.text());if(j&&j.docs)remote=j}catch(e){}
    var chg=false,push=false,k;
    for(k in remote.docs){var a=store.docs[k],b=remote.docs[k];if(!a||b.u>a.u){store.docs[k]=b;chg=true}else if(a.u>b.u)push=true}
    for(k in store.docs){if(!remote.docs[k])push=true}
    if(chg){save();emit()}
    if(push)await api("https://www.googleapis.com/upload/drive/v3/files/"+fileId+"?uploadType=media",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(store)});
    status("Synced",true)}
  catch(e){var m=String(e&&e.message||e);if(m==="auth")status();else if(m==="nofile")status("Ask the owner to share the file",false);else{if(m.indexOf("drive 404")===0){fileId="";ls("fid",null)}status("Sync problem. Retrying",false)}}
  finally{busy=false;if(again){again=false;setTimeout(syncNow,800)}}}
setInterval(function(){if(!C.CLIENT_ID||!ls("signed"))return;if(!tok||Date.now()>tokExp-60000){requestToken(false).then(function(){})}else syncNow()},25000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)syncNow()});
window.addEventListener("online",function(){syncNow()});
/* ---- login page ---- */
var gate=null;
function closeGate(){if(gate){gate.remove();gate=null}}
function showGate(){var g=document.createElement("div");g.style.cssText="position:fixed;inset:0;z-index:9999;background:#f3f3f3;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,Arial,sans-serif";
  g.innerHTML='<div style="background:#fff;border:1px solid #d6d6d6;border-top:5px solid #c8102e;border-radius:6px;max-width:380px;width:100%;padding:28px 22px;text-align:center"><img src="icon-192.png" alt="" width="84" height="84" style="border-radius:16px"><h1 style="margin:14px 0 2px;font-size:22px;letter-spacing:.04em;color:#c8102e">J FIRE DESK</h1><p style="margin:0 0 18px;color:#555;font-size:14px">Invoices, warranty certificates, MOUs, leads and AMC. Sign in with your Google account to open the company data.</p><button id="jfIn" type="button" style="width:100%;padding:13px;border:0;border-radius:4px;background:#c8102e;color:#fff;font-size:16px;font-weight:700">Sign in with Google</button><p id="jfMsg" style="color:#9c170b;font-size:13px;min-height:18px;margin:10px 0 0"></p><button id="jfLocal" type="button" style="border:0;background:none;color:#555;font-size:13px;text-decoration:underline;margin-top:6px">Use on this device only for now</button></div>';
  document.body.appendChild(g);gate=g;
  g.querySelector("#jfIn").onclick=function(){g.querySelector("#jfMsg").textContent="";requestToken(true).then(function(ok){if(!ok){var m=g.querySelector("#jfMsg");if(m)m.textContent="Sign in did not finish. Try again."}})};
  g.querySelector("#jfLocal").onclick=function(){ls("local","1");closeGate();status()}}
/* ---- public bits ---- */
window.JF_SYNC={state:function(){return{configured:!!C.CLIENT_ID,drive:!!tok,email:email,noFile:noFile,owner:!!(C.OWNER_EMAIL&&email&&email.toLowerCase()===String(C.OWNER_EMAIL).toLowerCase())}},
  signIn:function(){return requestToken(true)},
  signOut:function(){try{if(tok&&window.google)google.accounts.oauth2.revoke(tok)}catch(e){}tok=null;["signed","email","fid","consented"].forEach(function(k){ls(k,null)});email="";fileId="";status();location.reload()},
  onChange:function(f){cbs.push(f)},
  people:async function(){await ensureFile();var r=await api(DRIVE+"/"+fileId+"/permissions?fields=permissions(id,emailAddress,role)");return (await r.json()).permissions||[]},
  addPerson:async function(e){await ensureFile();await api(DRIVE+"/"+fileId+"/permissions?sendNotificationEmail=false",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({role:"writer",type:"user",emailAddress:e})})},
  removePerson:async function(id){await ensureFile();await api(DRIVE+"/"+fileId+"/permissions/"+id,{method:"DELETE"})},
  syncNow:syncNow};
window.claude={use:async function(n){
  if(n==="db")return db;
  if(n==="user")return{can:function(){return true},isOwner:function(){return true},canEdit:function(){return true},id:async function(){return email||"local"}};
  if(n==="downloads")return{save:async function(o){var blob=o.data,name=o.filename;
    try{var f=new File([blob],name,{type:blob.type||"application/pdf"});
      if(/iPhone|iPad|Android/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return}catch(e){if(e&&e.name==="AbortError"){var er=new Error("declined");er.code="declined";throw er}}}}catch(e2){if(e2&&e2.code==="declined")throw e2}
    var u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},30000)}};
  return null}};
load();
document.addEventListener("DOMContentLoaded",function(){
  var pill=document.getElementById("sync");if(pill){pill.style.cursor="pointer";pill.addEventListener("click",function(){if(C.CLIENT_ID&&!tok)requestToken(true);else syncNow()})}
  if(!C.CLIENT_ID){status();return}
  if(ls("signed")){status();requestToken(false)}
  else if(!ls("local"))showGate();
  setTimeout(function(){status()},400)});
})();
