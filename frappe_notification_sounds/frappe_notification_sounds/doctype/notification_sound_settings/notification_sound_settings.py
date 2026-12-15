# Copyright (c) 2026, Revamp Consulting and contributors
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import flt

ALLOWED_EXTENSIONS = ("mp3", "ogg", "wav")


class NotificationSoundSettings(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		builtin_sound: DF.Literal["Alert", "Email", "Chime"]
		custom_sound: DF.Attach
		enabled: DF.Check
		show_toast: DF.Check
		sound_source: DF.Literal["Built-in", "Custom"]
		volume: DF.Percent
	# end: auto-generated types

	def validate(self):
		if self.volume is not None and not (0 <= flt(self.volume) <= 100):
			frappe.throw(_("Volume must be between 0 and 100."))

		if self.custom_sound:
			self.validate_sound_file_extension()
			self.make_file_public_if_private()

	def validate_sound_file_extension(self):
		ext = self.custom_sound.split("?")[0].rsplit(".", 1)[-1].lower()
		if ext not in ALLOWED_EXTENSIONS:
			frappe.throw(
				_("Unsupported sound file type: .{0}. Allowed types: {1}").format(
					ext, ", ".join(ALLOWED_EXTENSIONS)
				)
			)

	def make_file_public_if_private(self):
		"""A private file URL is not fetchable by other users' browsers."""
		file_name = frappe.db.get_value("File", {"file_url": self.custom_sound}, "name")
		if not file_name:
			return

		file_doc = frappe.get_doc("File", file_name)
		if not file_doc.is_private:
			return

		file_doc.is_private = 0
		file_doc.save()  # moves the file to /files/ and rewrites file_url
		self.custom_sound = file_doc.file_url

	def on_update(self):
		# let open Desk tabs reload the settings without a page refresh
		for user in frappe.get_all(
			"User",
			filters={"enabled": 1, "user_type": "System User"},
			pluck="name",
		):
			frappe.publish_realtime("notification_sound_settings_updated", user=user)


@frappe.whitelist(methods=["GET", "POST"])
def get_settings() -> dict:
	"""Current notification sound settings (used by the client refresh listener)."""
	return frappe.get_single("Notification Sound Settings").as_dict()
