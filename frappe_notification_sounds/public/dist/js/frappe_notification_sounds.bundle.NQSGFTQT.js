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
			.volume-slider-control .volume-range {
				/* own colors: --primary stays near-black in dark mode */
				--fns-fill-color: var(--blue-500, #0289f7);
				--fns-track-color: var(--gray-300, #e2e2e2);
				--fns-direction: to right;
				-webkit-appearance: none;
				appearance: none;
				flex: 1;
				height: 4px;
				padding: 0;
				border: 0;
				border-radius: 4px;
				outline: none;
				cursor: pointer;
				background: linear-gradient(
					var(--fns-direction),
					var(--fns-fill-color) var(--progress, 50%),
					var(--fns-track-color) var(--progress, 50%)
				);
			}
			[data-theme="dark"] .volume-slider-control .volume-range {
				--fns-track-color: var(--gray-700, #525252);
			}
			[dir="rtl"] .volume-slider-control .volume-range {
				--fns-direction: to left;
			}
			.volume-slider-control .volume-range::-webkit-slider-thumb {
				-webkit-appearance: none;
				appearance: none;
				width: 16px;
				height: 16px;
				border-radius: 50%;
				background: var(--fns-fill-color);
				border: 2px solid #ffffff;
				box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
			}
			.volume-slider-control .volume-range::-moz-range-thumb {
				box-sizing: border-box;
				width: 16px;
				height: 16px;
				border-radius: 50%;
				background: var(--fns-fill-color);
				border: 2px solid #ffffff;
				box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
			}
			.volume-slider-control .volume-range:focus-visible {
				box-shadow: 0 0 0 3px rgba(2, 137, 247, 0.35);
			}
			.volume-slider-control .volume-value { min-width: 52px; text-align: center; }
			.volume-speaker { font-size: 18px; line-height: 1; }
			.volume-slider-hint { margin: 4px 0 0; font-size: var(--text-xs); color: var(--text-muted); }
		`
    }).appendTo("head");
  }
  function render_volume_slider(frm) {
    const $wrapper = frm.fields_dict.volume_slider.$wrapper;
    const value = frm.doc.volume == null ? 50 : cint(frm.doc.volume);
    $wrapper.html(`
		<div class="volume-slider-control">
			<span class="volume-speaker">${speaker_icon(value)}</span>
			<input
				type="range"
				class="volume-range"
				style="--progress: ${value}%;"
				min="0"
				max="100"
				step="5"
				value="${value}"
			/>
			<span class="volume-value indicator-pill gray">${value}%</span>
		</div>
		<p class="volume-slider-hint" dir="auto">${__("0 = silent, 100 = full volume")}</p>
	`);
    const $range = $wrapper.find(".volume-range");
    const $value = $wrapper.find(".volume-value");
    $range.on("input", () => {
      const v = cint($range.val());
      $value.text(`${v}%`);
      $wrapper.find(".volume-speaker").text(speaker_icon(v));
      $range[0].style.setProperty("--progress", `${v}%`);
    });
    $range.on("change", () => frm.set_value("volume", cint($range.val())));
  }
  function speaker_icon(v) {
    if (v === 0)
      return "\u{1F507}";
    if (v < 34)
      return "\u{1F508}";
    if (v < 67)
      return "\u{1F509}";
    return "\u{1F50A}";
  }
})();
//# sourceMappingURL=frappe_notification_sounds.bundle.NQSGFTQT.js.map
