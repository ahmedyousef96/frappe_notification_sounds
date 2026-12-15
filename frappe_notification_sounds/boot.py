import frappe


def extend_bootinfo(bootinfo):
	"""Add Notification Sound Settings to frappe.boot (used by the client player)."""
	if not frappe.db.exists("DocType", "Notification Sound Settings"):
		# app files can be served before the DocType is synced (fresh install)
		return

	bootinfo.notification_sound_settings = frappe.get_single(
		"Notification Sound Settings"
	).as_dict()
