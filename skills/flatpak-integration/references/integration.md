# Host and Store

## Follow one app through the desktop

1. Inventory the host image, Flatpak and sandbox dependencies, supported architectures, writable state, runtime sources and update mechanism. On immutable images check what survives an image replacement.
2. In a real graphical login, check the desktop ID, display protocol, session bus and activation environment. Confirm both system and user export directories reach desktop search paths. Compare launching the same ref from the menu and terminal.
3. Inspect the active portal service, desktop-specific backend selection and interfaces offered in the session. Test file selection and cancellation. For screen sharing trace the compositor, portal session and PipeWire stream separately. A running service alone proves little.
4. Exercise graphics acceleration, audio playback and capture, input, notifications and file associations where relevant. Include a second login and a second account. Record fallback behavior on older backends.

Example diagnosis — if terminal launch works but the icon is missing, verify the exported desktop file, active branch and login search paths before changing permissions. If a picker works but screen sharing fails, inspect the ScreenCast backend and compositor support before replacing the entire portal stack.

## Build or adapt a Store

Evaluate an existing GNOME Software or KDE Discover integration first. For a custom client, use libflatpak for installation inventory and transactions. Keep the UI separate from the component that owns an operation. Use AppStream for discovery and installed refs for installed state.

| Phase | Required checks |
|---|---|
| Discover | Show source and scope, disambiguate duplicate app IDs, refresh after external changes |
| Resolve | Inspect remote trust, target ref, runtime, extensions, related operations and disk reserve |
| Review | Present requested access, source changes and impact. Follow [Access review](access.md) |
| Execute | Require human confirmation for installs or removals requested by another app or tool. Track cancellation and retry bounded transient failures |
| Reconcile | Read back actual deployments after success, cancellation or partial failure. Refresh every view |

Avoid passing untrusted strings to a shell. Treat adding a remote as a distinct trust decision. Inspect the origin and dependencies of local bundles and reference files. Never disable verification to make an import succeed.

Show monotonic overall progress when a reliable total exists. Use an indeterminate phase during resolution. Persist enough operation identity to reconnect after the UI closes. Reconcile before retrying to avoid repeating completed work.

Under the cookbook policy, defer automatic updates on metered networks, during fullscreen activity, on low battery, while a rollback is held or when wider access needs review. Explain the reason and allow a deliberate manual review.

Before removal check running instances, dependencies and essential-app impact. Ask the user to close a running app first. Treat deleting personal data as a separate destructive action. For rollback, confirm the prior commit is available and check data-format compatibility before promising recovery.
