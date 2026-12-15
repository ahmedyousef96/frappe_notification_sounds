// Entry point for the frappe_notification_sounds desk bundle.
// Doctype client scripts are imported here so `bench build` picks them up
// (esbuild only bundles files named *.bundle.js from the app's public dir).
import "../../frappe_notification_sounds/doctype/notification_sound_settings/notification_sound_settings.js";
