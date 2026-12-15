app_name = "frappe_notification_sounds"
app_title = "Frappe Notification Sounds"
app_publisher = "Ahmed Yousef"
app_description = "Notification sounds for the Desk notification bell"
app_email = "ay716881@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "frappe_notification_sounds",
# 		"logo": "/assets/frappe_notification_sounds/logo.png",
# 		"title": "Frappe Notification Sounds",
# 		"route": "/frappe_notification_sounds",
# 		"has_permission": "frappe_notification_sounds.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
app_include_js = [
	"/assets/frappe_notification_sounds/js/notification_sounds.js",
	"frappe_notification_sounds.bundle.js",
]
# app_include_css = "/assets/frappe_notification_sounds/css/frappe_notification_sounds.css"

# Inject Notification Sound Settings into frappe.boot (no extra API call on page load)
extend_bootinfo = "frappe_notification_sounds.boot.extend_bootinfo"

# include js, css files in header of web template
# web_include_css = "/assets/frappe_notification_sounds/css/frappe_notification_sounds.css"
# web_include_js = "/assets/frappe_notification_sounds/js/frappe_notification_sounds.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "frappe_notification_sounds/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "frappe_notification_sounds/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "frappe_notification_sounds.utils.jinja_methods",
# 	"filters": "frappe_notification_sounds.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "frappe_notification_sounds.install.before_install"
# after_install = "frappe_notification_sounds.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "frappe_notification_sounds.uninstall.before_uninstall"
# after_uninstall = "frappe_notification_sounds.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "frappe_notification_sounds.utils.before_app_install"
# after_app_install = "frappe_notification_sounds.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "frappe_notification_sounds.utils.before_app_uninstall"
# after_app_uninstall = "frappe_notification_sounds.utils.after_app_uninstall"

# Build
# ------------------
# To hook into the build process

# after_build = "frappe_notification_sounds.build.after_build"

# To hook into the build process of other apps
# The list of apps being built is passed as an argument

# after_app_build = "frappe_notification_sounds.build.after_app_build"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "frappe_notification_sounds.notifications.get_notification_config"

# Awesome Bar
# -----------
# Extra search results: list of dicts with label, description, route, index.
# route: ["List", "ToDo"], "/desk/docs/some/page", or "https://example.com"
# awesomebar_search = ["frappe_notification_sounds.search.awesomebar_results"]

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"frappe_notification_sounds.tasks.all"
# 	],
# 	"daily": [
# 		"frappe_notification_sounds.tasks.daily"
# 	],
# 	"hourly": [
# 		"frappe_notification_sounds.tasks.hourly"
# 	],
# 	"weekly": [
# 		"frappe_notification_sounds.tasks.weekly"
# 	],
# 	"monthly": [
# 		"frappe_notification_sounds.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "frappe_notification_sounds.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "frappe_notification_sounds.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "frappe_notification_sounds.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["frappe_notification_sounds.utils.before_request"]
# after_request = ["frappe_notification_sounds.utils.after_request"]

# Job Events
# ----------
# before_job = ["frappe_notification_sounds.utils.before_job"]
# after_job = ["frappe_notification_sounds.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"frappe_notification_sounds.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []

