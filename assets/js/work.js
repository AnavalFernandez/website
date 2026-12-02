(function () {
  var list = window.PROJECTS || [];
  // Slug from /work/<slug> (or /work/?p=<slug> as a fallback)
  var slug = (location.pathname.match(/\/work\/([^\/?#]+)/) || [])[1] ||
             new URLSearchParams(location.search).get("p");
  var i = list.findIndex(function (p) { return p.slug === slug; });
  var main = document.getElementById("project");

  if (i < 0) {
    main.innerHTML = '<div class="project-head"><h1>Not found</h1><p class="sub">This project doesn’t exist. <a href="/#work">See all work</a>.</p></div>';
    document.title = "Not found — Ana Valeria Fernández";
    return;
  }

  var p = list[i];
  var prev = list[(i - 1 + list.length) % list.length];
  var next = list[(i + 1) % list.length];
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  document.title = p.heading + " — " + p.sub + " | Anaval Fernández";
  var d = document.querySelector('meta[name="description"]');
  if (d) d.setAttribute("content", p.heading + " — " + p.sub + ". Produced by Anaval Fernández (Ana Valeria Fernández y Rojas).");

  main.innerHTML =
    '<a class="back" href="/#work">← All work</a>' +
    '<header class="project-head">' +
      "<h1>" + esc(p.heading) + "</h1>" +
      '<p class="sub">' + esc(p.sub) + "</p>" +
    "</header>" +
    '<div class="player">' +
      '<video controls playsinline preload="metadata" poster="/assets/posters/' + p.file + '.jpg">' +
        '<source src="' + window.VIDEO_BASE + p.file + '.mp4" type="video/mp4">' +
      "</video>" +
    "</div>" +
    '<dl class="credits">' +
      p.credits.map(function (c) { return "<div><dt>" + esc(c[0]) + "</dt><dd>" + esc(c[1]) + "</dd></div>"; }).join("") +
    "</dl>" +
    '<nav class="prevnext" aria-label="More projects">' +
      '<a href="/work/' + prev.slug + '"><small>Previous</small><strong>' + esc(prev.heading) + "</strong></a>" +
      '<a href="/work/' + next.slug + '"><small>Next</small><strong>' + esc(next.heading) + "</strong></a>" +
    "</nav>";
})();
