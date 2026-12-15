# Copyright (c) 2026, Revamp Consulting and contributors
# For license information, please see license.txt

from unittest.mock import MagicMock, patch

import frappe
from frappe.tests.utils import FrappeTestCase


class TestNotificationSoundSettings(FrappeTestCase):
	def test_get_settings_returns_current_settings(self):
		from frappe_notification_sounds.frappe_notification_sounds.doctype.notification_sound_settings.notification_sound_settings import (
			get_settings,
		)

		settings = get_settings()

		self.assertIn("enabled", settings)
		self.assertIn("sound_source", settings)
		self.assertIn("volume", settings)

	def test_validate_rejects_unsupported_extension(self):
		doc = frappe.get_single("Notification Sound Settings")
		doc.sound_source = "Custom"
		doc.custom_sound = "/files/notify.txt"

		with self.assertRaises(frappe.ValidationError):
			doc.validate()

	def test_validate_accepts_supported_extensions(self):
		doc = frappe.get_single("Notification Sound Settings")
		doc.sound_source = "Custom"

		for url in ("/files/notify.mp3", "/files/notify.ogg?ver=1", "/private/files/notify.WAV"):
			doc.custom_sound = url
			doc.validate_sound_file_extension()

	def test_unknown_file_url_is_left_untouched(self):
		doc = frappe.get_single("Notification Sound Settings")
		doc.sound_source = "Custom"
		doc.custom_sound = "/files/not-in-file-table.mp3"

		doc.make_file_public_if_private()

		self.assertEqual(doc.custom_sound, "/files/not-in-file-table.mp3")

	def test_private_attached_file_is_made_public(self):
		# Note: exercised with a stubbed File doc; a real private->public move
		# inside a rolled-back test transaction leaves a stale on_rollback
		# handler in frappe's File doctype and errors in tearDownClass.
		doc = frappe.get_single("Notification Sound Settings")
		doc.sound_source = "Custom"
		doc.custom_sound = "/private/files/notify.mp3"

		file_stub = MagicMock(is_private=1, file_url="/private/files/notify.mp3")

		def fake_save():
			file_stub.file_url = "/files/notify.mp3"

		file_stub.save.side_effect = fake_save

		with (
			patch("frappe.db.get_value", return_value="FILE-0001"),
			patch("frappe.get_doc", return_value=file_stub),
		):
			doc.make_file_public_if_private()

		file_stub.save.assert_called_once()
		self.assertEqual(doc.custom_sound, "/files/notify.mp3")
		self.assertEqual(file_stub.is_private, 0)

	def test_validate_rejects_volume_out_of_range(self):
		doc = frappe.get_single("Notification Sound Settings")
		doc.volume = 150
		with self.assertRaises(frappe.ValidationError):
			doc.validate()

	def test_validate_accepts_volume_bounds(self):
		doc = frappe.get_single("Notification Sound Settings")
		for value in (0, 50, 100):
			doc.volume = value
			doc.validate()

	def test_public_attached_file_is_untouched(self):
		doc = frappe.get_single("Notification Sound Settings")
		doc.sound_source = "Custom"
		doc.custom_sound = "/files/notify.mp3"

		file_stub = MagicMock(is_private=0, file_url="/files/notify.mp3")

		with (
			patch("frappe.db.get_value", return_value="FILE-0001"),
			patch("frappe.get_doc", return_value=file_stub),
		):
			doc.make_file_public_if_private()

		file_stub.save.assert_not_called()
		self.assertEqual(doc.custom_sound, "/files/notify.mp3")
