/* rpi-web style dropdown: fixed-position popover anchored to the trigger,
   rendered at document body level (same approach as App.tsx Dropdown). */
(function () {
  var popovers = []; /* {btn, dd, align} */
  function closeAll(except) {
    popovers.forEach(function (p) {
      if (p === except) return;
      p.dd.hidden = true;
      p.btn.setAttribute("aria-expanded", "false");
    });
  }
  document.addEventListener("pointerdown", function (event) {
    var target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest("[data-dropdown]") || target.closest(".dropdown-popover")) return;
    closeAll(null);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeAll(null);
  });
  window.addEventListener("resize", function () { closeAll(null); });

  function position(p) {
    var box = p.btn.getBoundingClientRect();
    var width = Math.max(box.width, 224);
    p.dd.style.minWidth = width + "px";
    var height = p.dd.getBoundingClientRect().height;
    var viewportBottom = window.innerHeight - 8;
    var below = box.bottom + 6;
    var top = below + height <= viewportBottom ? below : Math.max(8, box.top - height - 6);
    var left = p.align === "end" ? box.right - width : box.left;
    p.dd.style.top = Math.min(top, Math.max(8, viewportBottom - height)) + "px";
    p.dd.style.left = Math.max(8, Math.min(left, window.innerWidth - width - 8)) + "px";
  }
  function register(btnId, ddId, opts) {
    var btn = document.getElementById(btnId), dd = document.getElementById(ddId);
    if (!btn || !dd) return;
    document.body.appendChild(dd); /* portal to body */
    var p = { btn: btn, dd: dd, align: (opts && opts.align) || "start" };
    popovers.push(p);
    btn.setAttribute("data-dropdown", "");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dd.hidden;
      closeAll(open ? null : p);
      if (open) { dd.hidden = false; position(p); btn.setAttribute("aria-expanded", "true"); }
      else { dd.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    });
    dd.addEventListener("click", function (event) {
      var target = event.target instanceof Element ? event.target : null;
      if (target && target.closest('[role="option"]')) {
        dd.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }
  window.RDDropdown = { register: register, position: position, closeAll: closeAll };
})();
