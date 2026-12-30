/* J FIRE DESK, version 9. The start screen. Until version 8 this stood in index.html. Created by Trexark, www.trexark.com */
document.getElementById("splashLogo").src = JF_LOGO;
if (JF_CREATOR.name) document.getElementById("splashBy").innerHTML = "Created by<strong></strong>";
if (JF_CREATOR.name) document.querySelector("#splashBy strong").textContent = JF_CREATOR.name;
/* already opened a moment ago: no start screen */
try { if (sessionStorage.getItem("jfsplash") === "1") document.getElementById("splash").remove(); } catch (e) {}
setTimeout(function () { var s = document.getElementById("splash"); if (s) s.remove(); }, 15000);
