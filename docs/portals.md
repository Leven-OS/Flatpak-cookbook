# Desktop portals

[Home](../README.md) · [Host guide](host.md) · [Permissions policy](permissions.md) · [Portal matrix template](../templates/portal-matrix.md)

## Select backends by desktop and interface

Install the portal frontend and each backend required by the image. Configure selection with the desktop-specific `portals.conf`, using the name derived from `XDG_CURRENT_DESKTOP`. Prefer a desktop-native backend where the interface needs compositor interaction. Supply a fallback only for interfaces the fallback actually supports. Confirm the configuration used by a login session and test D-Bus activation in that session.

| Interface family | Verify on the installed host |
|---|---|
| FileChooser, Documents, FileTransfer | Select individual files or a directory, honor read/write bounds, open or save through the exported handle, and revoke chosen entries. |
| OpenURI and application chooser | Default/selected handlers and expected system prompts. An application preference is distinct from a standing resource grant. |
| ScreenCast and RemoteDesktop | Exact source selection, scoped session, restoration only within approved policy, PipeWire stream, and behavior on stop or lock. |
| Camera and USB | Selected data stream or device capabilities, denial, unplug and restart. Compare portal and direct paths separately. |
| Background and DynamicLauncher | Per-app decisions, launcher provenance, stop/disable, and behavior after login. |
| Settings, Print, Secret, Notifications and other advertised services | Availability, actual privilege mediated, what prompts, and what can be viewed or changed later. |

Audit supported interface versions. If the selected stack implements portal entitlements, distinguish eligibility to use a portal from subsequent consent for a specific action. Preserve compatibility with legacy packages where allowed by the product policy. Check browser, GTK, Qt, and app-specific integrations instead of assuming every framework calls the same portals.

## Persist decisions at their approved scope

An explicit allow or deny is recorded automatically according to what the dialog grants. Standing decisions survive app restart and reboot. A user choosing a window for the current session grants that session's access. When the session ends, the grant expires and does not expand to other windows or later sessions. Cancellation and an explicit deny can have different results; record denial only when the user made that choice.

Use the Documents interface for document access. Use portal-specific APIs for sessions and resources. The Permission Store serves the portals that use it; table names and values are portal-specific. A generic record deletion can bring back the prompt. Any promise of persistent denial requires verified support in the responsible portal path. When the existing stack cannot enforce the profile, adapt the trusted portal integration or mark the capability unavailable in that profile.

## Operations

Store and Settings may unify the display while using the proper backend for each action. State whether a decision affects current activity, future use or the next app launch. Avoid repeated confirmations for an identical, still-valid standing decision. When a feature is unavailable, distinguish backend mismatch, a missing service, an unsupported interface, a denial, and the application never calling a portal.

See [XDG Desktop Portal APIs](https://flatpak.github.io/xdg-desktop-portal/docs/api-reference.html) and the [security model](https://flatpak.github.io/xdg-desktop-portal/docs/security-model.html).
