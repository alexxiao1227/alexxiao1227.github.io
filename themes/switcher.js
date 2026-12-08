/* Floating theme switcher shared by every sample. Self-contained: injects its own styles. */
(function () {
  var THEMES = [
    { id: "index", label: "All themes", file: "index.html" },
    { id: "editorial", label: "Editorial", file: "editorial.html" },
    { id: "brutalist", label: "Brutalist", file: "brutalist.html" },
    { id: "bento", label: "Bento", file: "bento.html" },
    { id: "prada", label: "Prada", file: "prada.html" },
    { id: "redrising", label: "Red Rising", file: "redrising.html" },
    { id: "orv", label: "Omniscient Reader", file: "orv.html" },
    { id: "wukong", label: "Wukong", file: "wukong.html" },
    { id: "limbus", label: "Limbus", file: "limbus.html" },
    { id: "current", label: "Current (Anduril)", file: "../index.html" }
  ];
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var css =
    ".axsw{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;display:flex;gap:2px;padding:5px;border-radius:999px;" +
    "background:rgba(18,18,20,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 10px 40px rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.12);" +
    "font:500 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;max-width:calc(100vw - 16px);overflow-x:auto;scrollbar-width:none}" +
    ".axsw::-webkit-scrollbar{display:none}" +
    ".axsw a{color:rgba(255,255,255,.72);text-decoration:none;padding:14px 14px;border-radius:999px;white-space:nowrap;letter-spacing:0;transition:background .2s,color .2s}" +
    ".axsw a:hover{color:#fff;background:rgba(255,255,255,.1)}" +
    ".axsw a.on{color:#111;background:#fff}" +
    "@media print{.axsw{display:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  var nav = document.createElement("nav");
  nav.className = "axsw";
  nav.setAttribute("aria-label", "Theme samples");
  nav.setAttribute("data-lenis-prevent", "");
  THEMES.forEach(function (t) {
    var a = document.createElement("a");
    a.href = t.file;
    a.textContent = t.label;
    if (t.file.toLowerCase() === here) { a.className = "on"; a.setAttribute("aria-current", "page"); }
    nav.appendChild(a);
  });
  function mount() { document.body.appendChild(nav); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
