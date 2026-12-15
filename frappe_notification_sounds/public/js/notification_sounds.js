// frappe_notification_sounds: play a sound in Desk when a new system
// notification (Notification Log) arrives.
//
// Core Frappe only updates the bell badge on the "notification" realtime
// event; this adds a second listener (socket.io supports multiple listeners)
// so the core bell behavior stays untouched.

(function () {
	const BUILTIN = {
		Alert: "/assets/frappe_notification_sounds/sounds/alert.mp3",
		Email: "/assets/frappe_notification_sounds/sounds/email.mp3",
		Chime: "/assets/frappe_notification_sounds/sounds/chime.mp3",
	};

	const GET_SETTINGS_METHOD =
		"frappe_notification_sounds.frappe_notification_sounds.doctype" +
		".notification_sound_settings.notification_sound_settings.get_settings";

	let settings = frappe.boot.notification_sound_settings;
	let current_src = null;
	let audio = null;
	let registered = false;

	const GET_LOGS_METHOD =
		"frappe.desk.doctype.notification_log.notification_log.get_notification_logs";

	function show_toast() {
		// show_toast may be unset on sites installed before this field existed — treat as on
		if (!settings || !settings.enabled || settings.show_toast === 0) return;

		frappe.call(GET_LOGS_METHOD, { limit: 1 }).then((r) => {
			const logs = r && r.message && r.message.notification_logs;
			const latest = logs && logs[0];
			frappe.show_alert({
				message:
					(latest && latest.subject) || __("You have a new notification"),
				indicator: "info",
			});
		});
	}

	function get_src() {
		if (!settings || !settings.enabled) return null;
		if (settings.sound_source === "Custom" && settings.custom_sound) {
			return settings.custom_sound;
		}
		return BUILTIN[settings.builtin_sound] || BUILTIN.Alert;
	}

	function clamp_volume() {
		// volume is a percent (0–100); default 50% when unset
		const v = Number(settings && settings.volume);
		if (!Number.isFinite(v)) return 0.5;
		return Math.min(Math.max(v, 0), 100) / 100;
	}

	function dbg(...args) {
		console.log("[notification sounds]", ...args);
	}

	function preload() {
		const src = get_src();
		if (!src || src === current_src) return;
		current_src = src;
		audio = new Audio(src);
		audio.volume = clamp_volume();
		audio.load(); // avoid delay on the first notification
		dbg("preloaded:", src, "volume:", audio.volume);
	}

	function play() {
		if (!settings) {
			dbg("skip: no settings in boot (stale page? reload)");
			return;
		}
		if (!settings.enabled) {
			dbg("skip: disabled in Notification Sound Settings");
			return;
		}
		if (frappe.boot.user && frappe.boot.user.mute_sounds) {
			dbg("skip: user has Mute Sounds enabled");
			return;
		}

		const src = get_src();
		if (!src) {
			dbg("skip: no sound selected (source:", settings.sound_source + ")");
			return;
		}
		if (src !== current_src) preload();
		if (!audio) return;

		try {
			audio.currentTime = 0; // restart on rapid successive notifications
		} catch (e) {
			// audio not seekable yet
		}
		audio.play().catch((err) => {
			dbg("play() rejected:", err && (err.name + ": " + err.message));
		});
		dbg("playing:", src);
	}

	// NOTE: app_include_js executes before Desk boot calls
	// frappe.realtime.init(), and frappe.realtime.on() silently drops
	// callbacks when the socket does not exist yet — so wrap init itself.
	function register_listeners() {
		if (registered) return;
		registered = true;

		frappe.realtime.on("notification", () => {
			play();
			show_toast();
		});

		// settings changed in another tab: reload them live
		frappe.realtime.on("notification_sound_settings_updated", () => {
			frappe.call(GET_SETTINGS_METHOD).then((r) => {
				settings = r.message;
				current_src = null; // force re-preload
				preload();
				dbg("settings reloaded from server");
			});
		});

		dbg("listeners registered");
	}

	if (frappe.realtime.socket) {
		register_listeners();
	} else {
		const init = frappe.realtime.init.bind(frappe.realtime);
		frappe.realtime.init = function (...args) {
			init(...args);
			register_listeners();
		};
		dbg("waiting for realtime init (socket not created yet)");
	}

	dbg(
		"loaded; settings in boot:",
		settings
			? { enabled: settings.enabled, show_toast: settings.show_toast, source: settings.sound_source }
			: "MISSING"
	);
	preload();
})();
