/* demo-a: settings <-> details sync + slot switching */
(function () {
  var settings = document.getElementById("panel-settings");
  var details = document.getElementById("panel-details");
  var tSettings = document.getElementById("t-settings");
  var tDetails = document.getElementById("t-details");
  var tTrace = document.getElementById("t-trace");

  function show(which) {
    var showDetails = which === "details";
    settings.hidden = showDetails;
    details.hidden = !showDetails;
    tSettings.classList.toggle("on", !showDetails);
    tDetails.classList.toggle("on", showDetails);
    tTrace.classList.toggle("on", showDetails);
    if (showDetails) {
      var sec = document.getElementById("d-trace-sec");
      if (which === "trace" && sec) sec.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
  tSettings.addEventListener("click", function () { show("settings"); });
  tDetails.addEventListener("click", function () { show("details"); });
  tTrace.addEventListener("click", function () { show("details"); show("trace"); });
  document.getElementById("details-btn").addEventListener("click", function () { show("details"); });
  document.getElementById("open-runtime").addEventListener("click", function () {
    window.RDDropdown.closeAll(null);
    show("settings");
  });
  document.getElementById("close-settings").addEventListener("click", function () { settings.hidden = true; tSettings.classList.remove("on"); });
  document.getElementById("close-details").addEventListener("click", function () { details.hidden = true; tDetails.classList.remove("on"); tTrace.classList.remove("on"); });
  document.getElementById("a-open-trace").addEventListener("click", function () { show("trace"); });

  /* dropdown menus (portal popover, same approach as rpi-web Dropdown) */
  window.RDDropdown.register("model-btn", "model-dd");
  window.RDDropdown.register("think-btn", "think-dd", { align: "end" });

  /* state sync: settings -> details */
  var state = { model: "MiniMax M2.5", provider: "minimax", think: "关", tools: { read: true, edit: true, bash: true, todo: false, webfetch: true } };

  function renderTools() {
    var wrap = document.getElementById("d-tools");
    if (!wrap) return;
    wrap.innerHTML = "";
    Object.keys(state.tools).forEach(function (name) {
      var on = state.tools[name];
      var chip = document.createElement("span");
      chip.className = "chip" + (on ? "" : " neutral");
      chip.textContent = on ? name : name + " · 关";
      wrap.appendChild(chip);
    });
    var calls = 31;
    document.getElementById("d-toolcalls").textContent = String(calls);
  }
  function renderModel() {
    document.getElementById("d-model").textContent = state.model;
    document.getElementById("d-provider").textContent = state.provider;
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
    document.getElementById("d-think").textContent = state.think;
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
      var sel = document.getElementById("a-model");
      sel.selectedIndex = state.model === "MiniMax M2.5" ? 0 : state.model === "abab7-preview" ? 1 : 2;
      renderModel();
    });
  });
  document.getElementById("a-model").addEventListener("change", function () {
    var v = this.value;
    state.model = v.split("（")[0];
    state.provider = v.indexOf("anthropic") >= 0 ? "anthropic" : "minimax";
    renderModel();
  });
  document.querySelectorAll("#think-dd [data-think]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.think = b.getAttribute("data-think");
      document.getElementById("a-thinking").value = { "关": "off", "低": "low", "中": "mid", "高": "high" }[state.think];
      renderThink();
    });
  });
  document.getElementById("a-thinking").addEventListener("change", function () {
    state.think = { off: "关", low: "低", mid: "中", high: "高" }[this.value];
    renderThink();
  });
  document.querySelectorAll("#a-tools input[data-tool]").forEach(function (input) {
    input.addEventListener("change", function () {
      state.tools[input.getAttribute("data-tool")] = input.checked;
      renderTools();
    });
  });
  renderModel(); renderThink(); renderTools();
})();
