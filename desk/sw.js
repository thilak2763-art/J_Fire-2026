/*
  J FIRE DESK, HELPER FILE
  Version 9, 30 December 2026
  Created by Trexark, www.trexark.com

  Keeps a copy of the app on the phone or computer, so it opens quickly and also without internet.
  It keeps only the app itself. Your records are not in here.
*/

/* A new name for every version. The copies of older versions are removed. */
var KEEP = "jfdesk-9";

/* What is kept */
var FILES = [
  "index.html",
  "look9.css",
  "desk-tools.js",
  "desk-papers.js",
  "desk-pages.js",
  "desk-people.js",
  "desk-sample.js",
  "desk-read.js",
  "desk-view.js",
  "desk-folders.js",
  "desk-home.js",
  "desk-look.js",
  "desk-help.js",
  "desk-phone.js",
  "desk-twoscreens.js",
  "home9.css",
  "phone9.css",
  "desk-shell.js",
  "config.js",
  "jspdf.umd.min.js",
  "inter.woff2",
  "manifest.webmanifest",
  "icon-v9-192.png",
  "icon-v9-512.png",
  "icon-maskable-v9-512.png",
  "apple-touch-icon-v9.png"
];

/* These never change, so the kept copy is used at once. The files in pdfjs and ocr read old PDFs and photos. They are kept after they were needed once. */
var SAME = /(jspdf\.umd\.min\.js|inter\.woff2|icon-[a-z0-9-]+\.png|apple-touch-icon[a-z0-9-]*\.png|pdf(\.worker)?\.min\.mjs|ocr\/[a-z.-]+)$/;

/* How long to wait for a slow internet before the kept copy opens the app */
var PATIENCE = 3000;

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(KEEP).then(function (box) {
      return Promise.all(
        FILES.map(function (f) {
          return box.add(new Request(f, { cache: "reload" })).catch(function () {});
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.filter(function (n) { return n.indexOf("jfdesk") === 0 && n !== KEEP; }).map(function (n) { return caches.delete(n); }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* The address without what follows the question mark, so every shortcut finds the same copy */
function plain(request) {
  var u = new URL(request.url);
  u.search = "";
  return u.href;
}

function kept(request) {
  return caches.match(plain(request)).then(function (copy) {
    return copy || (request.mode === "navigate" ? caches.match("index.html") : undefined);
  });
}

/* From the internet. A good answer also replaces the kept copy. */
function online(request) {
  return fetch(request).then(function (answer) {
    if (answer.status === 200) {
      var copy = answer.clone();
      caches.open(KEEP).then(function (box) { return box.put(plain(request), copy); }).catch(function () {});
    }
    return answer;
  });
}

/* The newest file wins. The kept copy helps when the internet is slow, broken or missing. */
function newest(request) {
  var net = online(request).then(function (answer) {
    return answer.status < 500 ? answer : kept(request).then(function (copy) { return copy || answer; });
  });
  var late = new Promise(function (go) { setTimeout(go, PATIENCE); }).then(function () {
    return kept(request);
  }).then(function (copy) {
    return copy || net;
  });
  return Promise.race([net, late]).catch(function () {
    return kept(request).then(function (copy) {
      if (copy) return copy;
      throw new Error("offline");
    });
  });
}

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  /* Google Drive and everything else outside this website goes straight through */
  if (e.request.method !== "GET" || url.origin !== location.origin || e.request.headers.has("range")) return;
  if (SAME.test(url.pathname)) {
    e.respondWith(kept(e.request).then(function (copy) { return copy || online(e.request); }));
    return;
  }
  e.respondWith(newest(e.request));
});
