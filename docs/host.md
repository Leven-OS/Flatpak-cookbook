# Host and desktop integration

[Home](../README.md) · [Reference profile](../profiles/fedora-gnome-wayland.md) · [Portal integration](portals.md)

## Build and package the host stack

1. Package a supported Flatpak version with its expected OSTree, sandbox implementation, D-Bus proxy, FUSE support, and distro integration. Validate the kernel features and security policy used by the native packages. Retain the distribution's protections and investigate incompatible assumptions in a test image.
2. Package XDG Desktop Portal and explicitly select compatible backends. Decide which parts come from the desktop and which belong in the base image. Track versions of Flatpak, libflatpak, OSTree, bubblewrap, xdg-dbus-proxy, the portal frontend/backends, compositor, PipeWire, and session manager.
3. For shared installations, verify the Flatpak system helper, service activation, and Polkit authorization. System installation authorization and a user's consent to expose their files or devices are separate decisions. For user installs, confirm the normal unprivileged workflow.
4. Support the standard user and system installation layouts. If offering named system installations, expose their name and location where relevant. Test collisions when the same app is present in multiple scopes. When launching a specific Store entry, preserve its intended scope, ref and branch.

## Keep Flatpak itself patched

The sandbox is only as good as the installed Flatpak and bubblewrap. A stable distribution release can lag behind upstream security fixes. Compare the packaged versions with the upstream [Flatpak advisories](https://github.com/flatpak/flatpak/security/advisories) and your distribution's security tracker, decide where fixes will come from, and check this before every release.

On a shared computer, remove unused runtimes with care: one account cannot see which runtimes another account's apps still need.

## Integrate the session

- Propagate the application export paths to `XDG_DATA_DIRS` for the shell and D-Bus activation environment. The usual exports are under `/var/lib/flatpak/exports/share` and `$XDG_DATA_HOME/flatpak/exports/share`. Include configured installations where applicable. Log in again after altering session setup.
- Verify `XDG_RUNTIME_DIR` and session activation. The document portal needs its runtime directory and FUSE mount. For desktop backends confirm `XDG_CURRENT_DESKTOP`, `WAYLAND_DISPLAY` and, as applicable, `DISPLAY` in the activated services.
- Respect Flatpak's exported desktop entries, icons and services. Exercise menu launch, search, opening files and URIs, default handlers, D-Bus activation, and launch from a file manager. Use desktop APIs or argument vectors. Treat launch metadata as input data.
- Assign MIME handlers for `.flatpak`, `.flatpakref` and `.flatpakrepo` where available. Route each into the matching Store action and apply the same consent rules used by the catalog.

## Validate desktop parity

| Area | Smoke checks |
|---|---|
| Display | Wayland, optional XWayland/X11, scaling, multi-monitor, input methods, accessibility, theme and font rendering. |
| Graphics | Mesa or other supported drivers, matching Flatpak GL extensions, hardware acceleration and software fallback. Retest after driver updates. |
| Media | Audio output and input, camera, selected-device workflows and portal-mediated screen sharing. Verify compositor, PipeWire and session-manager integration together. |
| App dependencies | Test GNOME, KDE and Freedesktop runtime families, a locale extension and an app-specific plugin. Verify architecture and branch matching. |
| Desktop services | File chooser, open URI, notifications, print, secrets, background/autostart and global shortcuts where advertised. Inventory them in the [portal matrix](../templates/portal-matrix.md). |

Follow [Flatpak's distribution notes](https://github.com/flatpak/flatpak/wiki/Distribution) and [portal system integration](https://flatpak.github.io/xdg-desktop-portal/docs/system-integration.html) for the actual host stack.
