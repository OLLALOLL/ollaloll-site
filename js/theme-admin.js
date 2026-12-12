// Light/dark toggle for the admin pages (same look and behaviour as the main site).
(function () {
  function get() { try { return localStorage.getItem("theme"); } catch (e) { return null; } }
  function apply(t) {
    document.documentElement.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#141414" : "#d6c7a6");
  }
  function init() {
    var bar = document.querySelector(".admin-bar");
    if (!bar || bar.querySelector(".theme-toggle")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "search-toggle theme-toggle"; b.setAttribute("aria-label", "Toggle light/dark mode");
    b.innerHTML = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.addEventListener("click", function () {
      var root = document.documentElement;
      var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      var save = function () { apply(t); try { localStorage.setItem("theme", t); } catch (e) {} };
      if (document.startViewTransition) {
        var r = b.getBoundingClientRect();
        var x = r.left + r.width / 2, y = r.top + r.height / 2;
        var h = Math.max(window.innerHeight, document.documentElement.clientHeight, screen.height || 0);
        var w = Math.max(window.innerWidth, document.documentElement.clientWidth);
        var rad = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 40;
        root.classList.add("theme-instant");
        var tr = document.startViewTransition(save);
        tr.finished.finally(function () { root.classList.remove("theme-instant"); });
        tr.ready.then(function () {
          root.animate(
            { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] },
            { duration: 550, easing: "cubic-bezier(.45,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
          );
        }).catch(function () {});
        return;
      }
      root.classList.add("theme-anim");
      save();
      setTimeout(function () { root.classList.remove("theme-anim"); }, 400);
    });
    var user = bar.querySelector(".admin-user");
    bar.insertBefore(b, user || null);
    apply(root() === "dark" ? "dark" : "light");
  }
  function root() { return document.documentElement.getAttribute("data-theme"); }
  try {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSys = function (e) { if (!get()) apply(e.matches ? "dark" : "light"); };
    if (mq.addEventListener) mq.addEventListener("change", onSys);
  } catch (e) {}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
