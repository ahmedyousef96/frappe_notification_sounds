# Frappe Notification Sounds

Play an audible sound in Desk when a new system notification (Notification Log)
arrives. Core Frappe only updates the bell badge silently; this app adds the
sound — for submit/save-triggered Notification alerts, mentions, assignments,
and anything else that creates a Notification Log.

## Features

- Global on/off switch plus volume control (Site-wide Single DocType).
- Built-in sounds shipped with the app: **Alert**, **Email**, **Chime**.
- Custom sound: attach any MP3/OGG/WAV file in the settings.
- Live settings: changes apply to open tabs without a page refresh (realtime).
- Respects each user's **Mute Sounds** user setting.
- Does not alter core bell behavior — it runs alongside it.

## Installation

```sh
bench get-app https://github.com/ahmedyousef96/frappe_notification_sounds.git version-15
bench --site yoursite.local install-app frappe_notification_sounds
bench --site yoursite.local migrate
bench build --app frappe_notification_sounds
```

## Configuration

Open **Notification Sound Settings** (requires System Manager role):

| Field | Description |
|---|---|
| Enable Notification Sounds | Master switch |
| Volume | 0–100 (%) |
| Sound Source | Built-in or Custom |
| Built-in Sound | Alert / Email / Chime |
| Custom Sound | MP3, OGG or WAV; private files are made public automatically |

## Compatibility

Frappe v15 and v16 (branch per version: `version-15`, `version-16`).

## Author

**Ahmed Yousef** — +20 102 817 1836 · ay716881@gmail.com

## License

MIT
