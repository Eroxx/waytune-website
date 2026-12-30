// Fill these in once, here. Empty ones stay hidden.
var SUPPORT_EMAIL = "support@waytuneapp.com";
var DISCORD = "https://discord.gg/VX3VSFM2fM";

document.querySelectorAll("[data-email]").forEach(function (el) { if (!SUPPORT_EMAIL) return; el.hidden = false; var a = el.querySelector("a"); a.href = "mailto:" + SUPPORT_EMAIL; a.textContent = SUPPORT_EMAIL; });
document.querySelectorAll("[data-discord]").forEach(function (el) { if (!DISCORD) return; el.hidden = false; el.href = DISCORD; });

// Films: quiet until asked. A Play button starts its film from the top with sound, and stops any other.
(function () {
  var films = document.querySelectorAll("video[data-film]"), still = window.matchMedia("(prefers-reduced-motion: reduce)").matches, asked = null;
  function button(v) { return document.querySelector('[data-plays="' + v.id + '"]'); }
  function rest(v) {
    v.muted = true; var b = button(v); b.classList.remove("on"); b.lastChild.textContent = b.dataset.play; if (asked === v) asked = null;
    if (v.hasAttribute("data-loops") && !still && v.dataset.seen) { v.loop = true; v.play().catch(function () {}); } else v.pause();
  }
  films.forEach(function (v) {
    var b = button(v), chips = document.querySelectorAll('[data-route="' + v.id + '"] li'); b.dataset.play = b.textContent.trim(); b.textContent = b.dataset.play;
    b.addEventListener("click", function () {
      if (asked === v) return rest(v);
      if (asked) rest(asked);
      asked = v; v.loop = false; v.currentTime = 0; v.muted = false; v.volume = 1; v.play().catch(function () { rest(v); }); b.classList.add("on"); b.lastChild.textContent = "Stop";
    });
    v.addEventListener("ended", function () { if (asked === v) rest(v); });
    if (chips.length) v.addEventListener("timeupdate", function () { var n = v.paused ? -1 : Math.floor(v.currentTime / (240 / 104)); chips.forEach(function (c, i) { c.classList.toggle("now", i === n); }); });
    if (chips.length) v.addEventListener("pause", function () { chips.forEach(function (c) { c.classList.remove("now"); }); });
  });
  if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; v.dataset.seen = e.isIntersecting ? "1" : ""; if (asked === v) return; if (e.isIntersecting && !still) { v.loop = true; v.play().catch(function () {}); } else v.pause(); }); }, { threshold: 0.25 });
    document.querySelectorAll("video[data-loops]").forEach(function (v) { io.observe(v); }); }
})();

// Pictures open full size. Esc, a click or Close puts them away.
(function () {
  var viewer = document.querySelector(".viewer"); if (!viewer) return;
  var big = viewer.querySelector("img"), x = viewer.querySelector("button"), from = null;
  function close() { if (viewer.hidden) return; viewer.hidden = true; document.body.style.overflow = ""; big.removeAttribute("src"); if (from) from.focus(); }
  document.querySelectorAll("button[data-full]").forEach(function (b) { b.addEventListener("click", function () { from = b; big.src = b.dataset.full; big.alt = b.querySelector("img").alt; viewer.hidden = false; document.body.style.overflow = "hidden"; x.focus(); }); });
  viewer.addEventListener("click", close); document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); if (e.key === "Tab" && !viewer.hidden) { e.preventDefault(); x.focus(); } });
})();
