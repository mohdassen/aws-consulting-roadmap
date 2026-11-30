/* MD brand layer: logo mark, favicon, ADGO phase colour language, Vision 2030 theme badges. */
(function () {
  if (window.MDB) return;
  var PH = { assess: ["Assess", "#6ea8fe"], design: ["Design", "#e5b04a"], govern: ["Govern", "#3ecf9a"], optimise: ["Optimise", "#b79cf5"], enable: ["Enable", "#38cfc0"] };
  var TH = { eco: "Vision 2030 · Thriving Economy", nat: "Vision 2030 · Ambitious Nation", soc: "Vision 2030 · Vibrant Society" };
  var MAP = {
    "readiness-scorecard.html": ["assess", "nat"], "war-quick-scan.html": ["assess", "eco"], "nca-gap-assessment.html": ["assess", "nat"],
    "migration-readiness.html": ["assess", "eco"], "nca-pdpl-compliance.html": ["assess", "nat"], "nca-control-explorer.html": ["assess", "nat"],
    "landing-zone-designer.html": ["design", "eco"], "scp-generator.html": ["design", "eco"], "nca-config-mapper.html": ["design", "nat"],
    "dr-planner.html": ["design", "eco"], "migration-map.html": ["design", "eco"], "architecture-battle.html": ["design", "eco"], "cloud-best-practices.html": ["design", "eco"],
    "ccoe-charter.html": ["govern", "nat"], "cloud-governance.html": ["govern", "nat"], "engagement-tracker.html": ["govern", "nat"], "war-template.html": ["govern", "nat"],
    "tco-calculator.html": ["optimise", "eco"], "roi-estimator.html": ["optimise", "eco"], "cost-compare.html": ["optimise", "eco"], "bill-shock.html": ["optimise", "eco"],
    "proposal-sow.html": ["optimise", "eco"], "case-study-builder.html": ["optimise", "eco"],
    "aws-roadmap.html": ["enable", "soc"], "certificate.html": ["enable", "soc"], "scenario-game.html": ["enable", "soc"], "cloud-brief.html": ["enable", "soc"],
    "insights.html": ["enable", "soc"], "toolkits.html": ["enable", "nat"], "cloud-advisory.html": ["assess", "nat"], "framework.html": ["assess", "nat"], "cloud-city.html": ["assess", "eco"], "architecture-builder.html": ["design", "eco"], "before-after.html": ["design", "eco"], "health-report.html": ["govern", "nat"], "wave-simulator.html": ["design", "eco"], "exec-dashboard.html": ["govern", "nat"], "policy-pack.html": ["design", "nat"], "store.html": ["enable", "eco"], "work-with-me.html": ["govern", "nat"]
  };
  function file(u) { return (u || location.pathname).split("?")[0].split("#")[0].split("/").pop() || "index.html"; }
  function logo(size) {
    var cx = 24, cy = 24, r = 15, cols = ["#6ea8fe", "#e5b04a", "#3ecf9a", "#b79cf5"], d = "";
    cols.forEach(function (c, i) {
      var a0 = (-90 + i * 90 + 9) * Math.PI / 180, a1 = (-90 + (i + 1) * 90 - 9) * Math.PI / 180;
      d += '<path d="M' + (cx + r * Math.cos(a0)).toFixed(2) + " " + (cy + r * Math.sin(a0)).toFixed(2) + " A" + r + " " + r + " 0 0 1 " + (cx + r * Math.cos(a1)).toFixed(2) + " " + (cy + r * Math.sin(a1)).toFixed(2) + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="' + (size || 28) + '" height="' + (size || 28) + '" role="img" aria-label="Mohammad Dassen ADGO mark"><rect width="48" height="48" rx="11" fill="#0a0e1a"/>' + d + '<circle cx="24" cy="24" r="4.2" fill="#e5b04a"/></svg>';
  }
  function favicon() {
    if (document.querySelector('link[rel~="icon"]')) return;
    var l = document.createElement("link"); l.rel = "icon"; l.type = "image/svg+xml"; l.href = "favicon.svg"; document.head.appendChild(l);
  }
  function badges() {
    var m = MAP[file()]; if (!m) return;
    var h = document.querySelector("h1"); if (!h || document.querySelector(".md-badges")) return;
    var p = PH[m[0]], b = document.createElement("div"); b.className = "md-badges";
    b.innerHTML = '<a class="md-ph" href="framework.html" style="--ph:' + p[1] + '" title="ADGO Framework phase"><i></i><span>' + p[0] + '</span></a>' +
      '<span class="md-v" title="Indicative alignment with a Vision 2030 theme; not an official endorsement."><span>' + TH[m[1]] + "</span></span>";
    h.insertAdjacentElement("afterend", b);
  }
  function brandMark() {
    var bb = document.querySelector(".back-bar .site-id") || document.querySelector(".back-bar > :last-child:not(a)");
    if (bb && !bb.querySelector("svg")) bb.insertAdjacentHTML("afterbegin", '<a href="framework.html" class="md-logo" aria-label="ADGO framework">' + logo(22) + "</a> ");
    var br = document.querySelector(".brand i");
    if (br) { br.outerHTML = '<span class="md-logo-lg">' + logo(32) + "</span>"; }
  }
  function init() { favicon(); badges(); brandMark(); }
  window.MDB = { logo: logo, phaseOf: function (u) { var m = MAP[file(u)]; return m ? { key: m[0], name: PH[m[0]][0], color: PH[m[0]][1], theme: TH[m[1]] } : null; }, PH: PH, TH: TH };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
