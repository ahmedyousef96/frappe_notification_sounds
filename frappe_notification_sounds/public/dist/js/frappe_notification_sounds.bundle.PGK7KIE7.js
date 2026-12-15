(() => {
  // ../frappe_notification_sounds/frappe_notification_sounds/frappe_notification_sounds/doctype/notification_sound_settings/notification_sound_settings.js
  frappe.ui.form.on("Notification Sound Settings", {
    refresh(frm) {
      ensure_volume_slider_styles();
      render_volume_slider(frm);
    }
  });
  function ensure_volume_slider_styles() {
    if (document.getElementById("fns-volume-slider-styles")) {
      return;
    }
    $("<style>", {
      id: "fns-volume-slider-styles",
      text: `
			.volume-slider-control { display: flex; align-items: center; gap: 12px; padding-top: 8px; }
			.volume-slider-control .volume-range { flex: 1; accent-color: var(--primary); }
			.volume-slider-control .volume-value { min-width: 52px; text-align: center; }
			.volume-slider-hint { margin: 4px 0 0; font-size: var(--text-xs); color: var(--text-light); }
		`
    }).appendTo("head");
  }
  function render_volume_slider(frm) {
    const $wrapper = frm.fields_dict.volume_slider.$wrapper;
    const value = frm.doc.volume == null ? 50 : cint(frm.doc.volume);
    $wrapper.html(`
		<div class="volume-slider-control">
			<input
				type="range"
				class="volume-range"
				min="0"
				max="100"
				step="5"
				value="${value}"
			/>
			<span class="volume-value indicator-pill gray">${value}%</span>
		</div>
		<p class="volume-slider-hint">${__("0 = silent, 100 = full volume")}</p>
	`);
    const $range = $wrapper.find(".volume-range");
    const $value = $wrapper.find(".volume-value");
    $range.on("input", () => $value.text(`${$range.val()}%`));
    $range.on("change", () => frm.set_value("volume", cint($range.val())));
  }
})();
//# sourceMappingURL=frappe_notification_sounds.bundle.PGK7KIE7.js.map
