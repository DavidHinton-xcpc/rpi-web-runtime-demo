/* shared behaviour for demo pages: chrome icons + dropdown toggles */
(function () {
  var I = window.RD.icon;
  function put(id, name, size) { var el = document.getElementById(id); if (el) el.innerHTML = I(name, size || 14); }
  /* chrome */
  put("s-ic", "search", 13); put("clock-ic", "clock", 12); put("set-ic", "settings", 14);
  put("panel-ic", "panelLeft", 16);
  var lo = document.querySelector('button[aria-label="会话大纲"]');
  if (lo) lo.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 12h11"/><path d="M10 18h11"/><path d="M10 6h11"/><path d="M4 10h2"/><path d="M4 6h1v4"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>';
  put("folder-ic", "folderOpen", 12); put("clip-ic", "paperclip", 14);
  put("chev-ic", "chevronDown", 11); put("chev-ic2", "chevronRight", 10); put("chev-ic3", "chevronDown", 11);
  put("sliders-ic", "sliders", 14); put("up-ic", "arrowUp", 15);
  put("db-ic", "database", 12); put("gauge-ic", "gauge", 12); put("clock-ic2", "clock", 12);
  put("x-ic", "x", 15); put("x-ic2", "x", 15);
  put("ic-base", "file", 13); put("ic-append", "file", 13); put("ic-agents", "folder", 13); put("ic-skills", "sparkles", 13);
  put("ic-ext", "message", 13); put("ic-mcp", "message", 13);
  put("act-ic", "activity", 13); put("bot-ic", "bot", 13); put("bot2-ic", "bot", 13); put("wr-ic", "wrench", 13);
  put("max-ic", "maximize", 12); put("trace-ic-mini", "activity", 12);

})();
