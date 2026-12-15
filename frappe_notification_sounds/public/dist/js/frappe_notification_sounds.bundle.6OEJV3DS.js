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
				-webkit-appearance: none;
				appearance: none;
				flex: 1;
				height: 4px;
				border-radius: 4px;
				outline: none;
				/* track (unfilled) color: subtle in light theme, white in dark (overridden below) */
				--fns-track-color: var(--control-bg);
				/* filled portion up to the thumb (--progress) */
				background: linear-gradient(
					to right,
					var(--primary) 0%,
					var(--primary) var(--progress, 50%),
					var(--fns-track-color) var(--progress, 50%),
					var(--fns-track-color) 100%
				);
			}
			[data-theme="dark"] .volume-slider-control .volume-range {
				--fns-track-color: #ffffff;
			}
			.volume-slider-control .volume-range::-webkit-slider-thumb {
				-webkit-appearance: none;
				appearance: none;
				width: 16px;
				height: 16px;
				border-radius: 50%;
				background: var(--primary);
				/* white ring keeps the thumb visible on the blue fill (e.g. at 100%) */
				border: 2px solid #ffffff;
				box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
				cursor: pointer;
			}
			.volume-slider-control .volume-range::-moz-range-thumb {
				width: 16px;
				height: 16px;
				border-radius: 50%;
				background: var(--primary);
				border: 2px solid #ffffff;
				box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
				cursor: pointer;
			}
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
				style="--progress: ${value}%;"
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
    $range.on("input", () => {
      const v = cint($range.val());
      $value.text(`${v}%`);
      $range[0].style.setProperty("--progress", `${v}%`);
    });
    $range.on("change", () => frm.set_value("volume", cint($range.val())));
  }
})();
//# sourceMappingURL=frappe_notification_sounds.bundle.6OEJV3DS.js.map
