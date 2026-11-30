/* Isometric "Cloud City": each district links to a tool. MDCity.render(el) */
(function () {
  var D = [
    { n: "Advisory HQ", t: "Work with me", u: "work-with-me.html", c: "#e5b04a", x: 3, y: 1, w: 1.3, d: 1.3, h: 150 },
    { n: "Governance Tower", t: "CCoE charter & RACI", u: "ccoe-charter.html", c: "#3ecf9a", x: 1, y: 1, w: 1, d: 1, h: 110 },
    { n: "Security Vault", t: "NCA / PDPL gap assessment", u: "nca-gap-assessment.html", c: "#6ea8fe", x: 5, y: 1, w: 1.2, d: 1.2, h: 70 },
    { n: "FinOps Bank", t: "Cloud Bill Shock simulator", u: "bill-shock.html", c: "#b79cf5", x: 1, y: 3.2, w: 1.2, d: 1.2, h: 85 },
    { n: "Landing Zone Plaza", t: "Landing Zone designer", u: "landing-zone-designer.html", c: "#e5b04a", x: 3, y: 3.2, w: 1.8, d: 1.4, h: 16 },
    { n: "Migration Port", t: "Migration path & residency map", u: "migration-map.html", c: "#e5b04a", x: 5.4, y: 3.4, w: 1.2, d: 1.2, h: 42 },
    { n: "DR Bunker", t: "Disaster recovery planner", u: "dr-planner.html", c: "#e5b04a", x: 1.2, y: 5.2, w: 1.4, d: 1, h: 30 },
    { n: "Academy", t: "AWS mastery roadmap", u: "aws-roadmap.html", c: "#38cfc0", x: 3.4, y: 5.4, w: 1.2, d: 1, h: 64 },
    { n: "Readiness Lab", t: "Readiness scorecard", u: "readiness-scorecard.html", c: "#6ea8fe", x: 5.4, y: 5.3, w: 1, d: 1, h: 50 }
  ];
  var OX = 450, OY = 120, SX = 62, SY = 31, NS = "http://www.w3.org/2000/svg";
  function P(x, y, z) { return [OX + (x - y) * SX, OY + (x + y) * SY - (z || 0)]; }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  function render(el, o) {
    o = o || {}; var s = "";
    s += '<svg viewBox="0 0 900 610" style="width:100%;display:block" role="img" aria-label="Isometric Cloud City: each building opens a tool"><style>.bd{transition:transform .25s;cursor:pointer}.bd:hover,.bd:focus{transform:translateY(-8px)}.bd:hover .nm,.bd:focus .nm{opacity:1}.nm{opacity:.0;transition:opacity .2s;font:700 12px sans-serif}.cn{font:700 12px sans-serif;fill:var(--text);paint-order:stroke;stroke:var(--surface);stroke-width:4px;stroke-linejoin:round}.cs{font:11px sans-serif;fill:var(--muted)}.win{animation:tw 3s infinite}@keyframes tw{0%,100%{opacity:.25}50%{opacity:.95}}</style>';
    s += '<polygon points="' + pts([P(-.4, -.4), P(7.4, -.4), P(7.4, 7.4), P(-.4, 7.4)]) + '" fill="var(--s2)" stroke="var(--border)"/>';
    for (var i = 0; i <= 7; i++) { s += '<polyline points="' + pts([P(i, -.4), P(i, 7.4)]) + '" stroke="var(--border)" stroke-width=".5" fill="none" opacity=".6"/><polyline points="' + pts([P(-.4, i), P(7.4, i)]) + '" stroke="var(--border)" stroke-width=".5" fill="none" opacity=".6"/>'; }
    var roads = [[[3.6, 2.4], [3.6, 4]], [[2, 2.4], [6, 2.4]], [[2, 4.4], [6.6, 4.4]], [[2, 2.4], [2, 5.4]], [[6, 2.4], [6, 5.4]]];
    roads.forEach(function (r, k) {
      var a = P(r[0][0], r[0][1]), b = P(r[1][0], r[1][1]);
      s += '<path id="rd' + k + '" d="M' + a.join(" ") + " L" + b.join(" ") + '" stroke="var(--muted)" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" fill="none" opacity=".5"/>';
      for (var j = 0; j < 2; j++) s += '<circle r="3.4" fill="#e5b04a"><animateMotion dur="' + (5 + k) + 's" begin="' + (j * 2.4 + k * .5) + 's" repeatCount="indefinite"><mpath href="#rd' + k + '"/></animateMotion></circle>';
    });
    D.slice().sort(function (a, b) { return (a.x + a.y) - (b.x + b.y); }).forEach(function (b, idx) {
      var x = b.x, y = b.y, w = b.w, d = b.d, h = b.h;
      var top = [P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)];
      var left = [P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)];
      var right = [P(x + w, y, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x + w, y, h)];
      var win = "";
      var cols = Math.max(2, Math.round(w * 3)), rows = Math.max(0, Math.floor(h / 26));
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
        var u = (c + .5) / cols * w, z = 10 + r * 24, p0 = P(x + u - .07, y + d, z + 11), p1 = P(x + u + .07, y + d, z + 11), p2 = P(x + u + .07, y + d, z), p3 = P(x + u - .07, y + d, z);
        win += '<polygon class="win" style="animation-delay:' + (((r * 7 + c * 3 + idx) % 10) * .3) + 's" points="' + pts([p0, p1, p2, p3]) + '" fill="#fff"/>';
      }
      var lab = P(x + w / 2, y + d / 2, h + 16);
      s += '<a href="' + b.u + '" aria-label="' + b.n + " — " + b.t + '"><g class="bd" tabindex="0">' +
        '<polygon points="' + pts(left) + '" fill="' + b.c + '"/><polygon points="' + pts(left) + '" fill="#000" opacity=".28"/>' +
        '<polygon points="' + pts(right) + '" fill="' + b.c + '"/><polygon points="' + pts(right) + '" fill="#000" opacity=".45"/>' +
        '<polygon points="' + pts(top) + '" fill="' + b.c + '"/><polygon points="' + pts(top) + '" fill="#fff" opacity=".18"/>' + win +
        (b.h > 100 ? '<line x1="' + lab[0] + '" y1="' + (lab[1] + 8) + '" x2="' + lab[0] + '" y2="' + (lab[1] - 18) + '" stroke="' + b.c + '" stroke-width="2"/><circle cx="' + lab[0] + '" cy="' + (lab[1] - 20) + '" r="4" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/></circle>' : "") +
        '<text class="cn" x="' + lab[0] + '" y="' + (lab[1] - (b.h > 100 ? 30 : 4)) + '" text-anchor="middle">' + b.n + '</text>' +
        '<text class="cs nm" x="' + lab[0] + '" y="' + (lab[1] - (b.h > 100 ? 16 : -10)) + '" text-anchor="middle">' + b.t + '</text></g></a>';
    });
    s += "</svg>";
    el.innerHTML = s + (o.list === false ? "" : '<div class="bar" style="justify-content:center;margin-top:10px">' + D.map(function (b) { return '<a class="btn sm" href="' + b.u + '"><span style="color:' + b.c + '">●</span> ' + b.n + "</a>"; }).join("") + "</div>");
  }
  window.MDCity = { render: render, districts: D };
})();
