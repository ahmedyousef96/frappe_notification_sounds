// frappe_notification_sounds: play a sound in Desk when a new system
// notification (Notification Log) arrives.
//
// Core Frappe only updates the bell badge on the "notification" realtime
// event; this adds a second listener (socket.io supports multiple listeners)
// so the bell behavior stays untouched.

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

	function get_src() {
		if (!settings || !settings.enabled) return null;
		if (settings.sound_source === "Custom" && settings.custom_sound) {
			return settings.custom_sound;
		}
		return BUILTIN[settings.builtin_sound] || BUILTIN.Alert;
	}

	function clamp_volume() {
		const v = Number(settings && settings.volume);
		return Number.isFinite(v) ? Math.min(Math.max(v, 0), 1) : 0.5;
	}

	function preload() {
		const src = get_src();
		if (!src || src === current_src) return;
		current_src = src;
		audio = new Audio(src);
		audio.volume = clamp_volume();
		audio.load(); // avoid delay on the first notification
	}

	function play() {
		if (!settings || !settings.enabled) return;
		if (frappe.boot.user && frappe.boot.user.mute_sounds) return;

		const src = get_src();
		if (!src) return;
		if (src !== current_src) preload();
		if (!audio) return;

		try {
			audio.currentTime = 0; // restart on rapid successive notifications
		} catch (e) {
			// audio not seekable yet
		}
		audio.play().catch(() => {}); // ignore autoplay-policy rejections
	}

	frappe.realtime.on("notification", play);

	// settings changed in another tab: reload them live
	frappe.realtime.on("notification_sound_settings_updated", () => {
		frappe.call(GET_SETTINGS_METHOD).then((r) => {
			settings = r.message;
			current_src = null; // force re-preload
			preload();
		});
	});

	preload();
})();
