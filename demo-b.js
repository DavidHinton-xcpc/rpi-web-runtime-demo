/* demo-b: tabbed single panel + settings->details sync */
(function () {
  var panes = {
    settings: document.getElementById("tabpane-settings"),
    details: document.getElementById("tabpane-details"),
    trace: document.getElementById("tabpane-trace"),
  };
  var tabs = {
    settings: document.getElementById("tab-settings"),
    details: document.getElementById("tab-details"),
    trace: document.getElementById("tab-trace"),
  };
  var tSettings = document.getElementById("t-settings");
  var tDetails = document.getElementById("t-details");
  var tTrace = document.getElementById("t-trace");

  function showTab(which) {
    Object.keys(panes).forEach(function (k) {
      panes[k].hidden = k !== which;
      tabs[k].setAttribute("aria-selected", String(k === which));
    });
    tSettings.classList.toggle("on", which === "settings");
    tDetails.classList.toggle("on", which === "details");
    tTrace.classList.toggle("on", which === "trace");
  }
  tSettings.addEventListener("click", function () { showTab("settings"); });
  tDetails.addEventListener("click", function () { showTab("details"); });
  tTrace.addEventListener("click", function () { showTab("trace"); });
  tabs.settings.addEventListener("click", function () { showTab("settings"); });
  tabs.details.addEventListener("click", function () { showTab("details"); });
  tabs.trace.addEventListener("click", function () { showTab("trace"); });
  document.getElementById("details-btn").addEventListener("click", function () { showTab("details"); });
  document.getElementById("open-runtime").addEventListener("click", function () {
    window.RDDropdown.closeAll(null);
    showTab("settings");
  });
  document.getElementById("close-main").addEventListener("click", function () {
    var panel = document.getElementById("panel-main");
    panel.hidden = true;
    [tSettings, tDetails, tTrace].forEach(function (b) { b.classList.remove("on"); });
  });

  /* state sync */
  var state = { model: "MiniMax M2.5", provider: "minimax", think: "关", tools: { read: true, edit: true, bash: true, todo: false, webfetch: true } };
  function renderTools() {
    var wrap = document.getElementById("bd-tools");
    if (!wrap) return;
    wrap.innerHTML = "";
    Object.keys(state.tools).forEach(function (name) {
      var on = state.tools[name];
      var chip = document.createElement("span");
      chip.className = "chip" + (on ? "" : " neutral");
      chip.textContent = on ? name : name + " · 关";
      wrap.appendChild(chip);
    });
  }
  function renderModel() {
    document.getElementById("bd-model").textContent = state.model;
    document.getElementById("bd-provider").textContent = state.provider;
    var label = document.querySelector("#model-btn span");
    if (label) label.textContent = state.model;
    document.querySelectorAll("#model-dd [data-model]").forEach(function (b) {
      var sel = b.getAttribute("data-model") === state.model;
      b.setAttribute("aria-selected", String(sel));
      var ck = b.querySelector(".ck");
      if (ck) ck.innerHTML = sel ? window.RD.icon("check", 13) : "";
    });
  }
  function renderThink() {
    document.getElementById("bd-think").textContent = state.think;
    var label = document.querySelector("#think-btn span");
    if (label) label.textContent = "思考：" + state.think;
    document.querySelectorAll("#think-dd [data-think]").forEach(function (b) {
      var sel = b.getAttribute("data-think") === state.think;
      b.setAttribute("aria-selected", String(sel));
      var ck = b.querySelector(".ck");
      if (ck) ck.innerHTML = sel ? window.RD.icon("check", 13) : "";
    });
  }
  document.querySelectorAll("#model-dd [data-model]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.model = b.getAttribute("data-model");
      state.provider = state.model.indexOf("claude") === 0 ? "anthropic" : "minimax";
      document.getElementById("b-model").selectedIndex = state.model === "MiniMax M2.5" ? 0 : state.model === "abab7-preview" ? 1 : 2;
      renderModel();
    });
  });
  document.getElementById("b-model").addEventListener("change", function () {
    var v = this.value;
    state.model = v.split("（")[0];
    state.provider = v.indexOf("anthropic") >= 0 ? "anthropic" : "minimax";
    renderModel();
  });
  document.querySelectorAll("#think-dd [data-think]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.think = b.getAttribute("data-think");
      document.getElementById("b-thinking").value = { "关": "off", "低": "low", "中": "mid", "高": "high" }[state.think];
      renderThink();
    });
  });
  document.getElementById("b-thinking").addEventListener("change", function () {
    state.think = { off: "关", low: "低", mid: "中", high: "高" }[this.value];
    renderThink();
  });
  document.querySelectorAll("#b-tools input[data-tool]").forEach(function (input) {
    input.addEventListener("change", function () {
      state.tools[input.getAttribute("data-tool")] = input.checked;
      renderTools();
    });
  });
  renderModel(); renderThink(); renderTools();

  /* trace rows: click to highlight selection */
  document.querySelectorAll("#tabpane-trace .trace-row-select").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("#tabpane-trace .trace-row-select").forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
    });
  });
})();
