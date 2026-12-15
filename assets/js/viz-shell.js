(function () {
  const weeks = [
    { n: 1, notes: "Week-1/Basics.html", viz: "Week-1/visualizer.html" },
    { n: 2, notes: "Week-2/FlowchartToPseudocode.html", viz: "Week-2/visualizer.html" },
    { n: 3, notes: "Week-3/ProceduresAndSideEffects.html", viz: "Week-3/visualizer.html" },
    { n: 4, notes: "Week-4/Binning.html", viz: "Week-4/visualizer.html" },
    { n: 5, notes: "Week-5/ListAndCollection.html", viz: "Week-5/visualizer.html" },
    { n: 6, notes: "Week-6/ListAndSorting.html", viz: "Week-6/visualizer.html" },
    { n: 7, notes: "Week-7/IntroToDictionary.html", viz: "Week-7/visualizer.html" },
    { n: 8, notes: "Week-8/SideEffects.html", viz: "Week-8/visualizer.html" },
    { n: 9, notes: "Week-9/MatricesAndGraphs.html", viz: "Week-9/visualizer.html" },
    { n: 10, notes: "Week-10/TrainsAndGraphs.html", viz: "Week-10/week10_graphs_visualizer.html" },
    { n: 11, notes: "Week-11/DFS_Recursion.html", viz: "Week-11/visualizer.html" }
  ];

  // Theme initialization
  const savedTheme = localStorage.getItem("ct-theme");
  if (savedTheme === "dark" || (!savedTheme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.classList.add("dark");
  }

  window.initVizShell = function (weekNum) {
    const cur = weeks.find(w => w.n === weekNum);
    const prev = weeks.find(w => w.n === weekNum - 1);
    const next = weeks.find(w => w.n === weekNum + 1);

    const bar = document.createElement("header");
    bar.className = "viz-topbar";
    bar.innerHTML = `
      <div class="viz-topbar-inner">
        <div class="viz-nav-group">
          <a class="btn" href="../index.html">← CT Portal</a>
          <a class="btn" href="../revision.html">Revision</a>
          ${cur ? `<a class="btn" href="../${cur.notes}">📄 Week ${cur.n} Notes</a>` : ""}
        </div>
        <div class="viz-nav-group">
          ${prev ? `<a class="btn btn-sm" href="../${prev.viz}">‹ Week ${prev.n}</a>` : ""}
          <span class="badge info">Week ${weekNum} / 11</span>
          ${next ? `<a class="btn btn-sm" href="../${next.viz}">Week ${next.n} ›</a>` : ""}
          <button id="viz-theme-btn" class="btn btn-sm" type="button">Theme</button>
        </div>
      </div>
    `;
    document.body.prepend(bar);

    document.getElementById("viz-theme-btn").addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");
      localStorage.setItem("ct-theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
  };
})();
