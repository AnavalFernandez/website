(function () {
  var grid = document.getElementById("grid");
  if (!grid || !window.PROJECTS) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  grid.innerHTML = window.PROJECTS.map(function (p, i) {
    var href = "/work/" + p.slug;
    var text =
      "<h3>" + esc(p.heading) + "</h3>" +
      '<p class="sub">' + esc(p.sub) + "</p>" +
      '<a class="view" href="' + href + '">View project</a>';
    var credits = '<dl class="mini-credits">' +
      p.credits.map(function (c) { return "<div><dt>" + esc(c[0]) + "</dt><dd>" + esc(c[1]) + "</dd></div>"; }).join("") +
      "</dl>";
    return (
      '<article class="card">' +
        '<div class="frame" data-href="' + href + '" tabindex="0" role="button" aria-label="' + esc(p.heading + " — " + p.sub) + '">' +
          '<video muted loop playsinline preload="none" poster="/assets/posters/' + p.file + '.jpg" data-src="/assets/previews/' + p.file + '.mp4" aria-hidden="true"></video>' +
          '<div class="overlay">' + text + "</div>" +
        "</div>" +
        '<div class="meta">' + credits + "</div>" +
      "</article>"
    );
  }).join("");

  var cards = grid.querySelectorAll(".card");

  var mobile = window.matchMedia("(max-width: 759px)");

  // Previews play only while the mouse is over them (desktop) or after a tap (mobile).
  function load(v) { if (!v.src) { v.preload = "auto"; v.src = v.dataset.src; } }
  function play(v) { if (reduce) return; load(v); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
  function stop(v) { if (!v.paused) v.pause(); }

  // Desktop: clicking a preview opens the project.
  // Mobile: tap toggles the title overlay (and plays the preview), then "View project" opens it.
  cards.forEach(function (card) {
    var frame = card.querySelector(".frame");
    var video = card.querySelector("video");
    function toggle(e) {
      if (e.target.closest(".view")) return; // let the link work
      if (!mobile.matches) { location.href = frame.dataset.href; return; }
      var open = card.classList.contains("is-open");
      cards.forEach(function (c) { c.classList.remove("is-open"); stop(c.querySelector("video")); });
      if (!open) { card.classList.add("is-open"); play(video); }
    }
    // Desktop hover (and keyboard focus): play + show title inside the video + credits beside it
    function on() { if (mobile.matches) return; card.classList.add("is-hover"); play(video); }
    function off() { card.classList.remove("is-hover"); if (!mobile.matches) stop(video); }
    frame.addEventListener("mouseenter", on);
    frame.addEventListener("mouseleave", off);
    frame.addEventListener("focusin", on);
    frame.addEventListener("focusout", off);
    frame.addEventListener("click", toggle);
    frame.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(e); }
    });
  });

  // Preload previews shortly before they scroll into view, so they start instantly on hover
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { load(en.target); io.unobserve(en.target); }
    });
  }, { rootMargin: "300px 0px" });
  grid.querySelectorAll("video").forEach(function (v) { io.observe(v); });
})();
