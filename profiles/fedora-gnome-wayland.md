# Reference profile: Fedora Workstation, GNOME, Wayland

[Home](../README.md) · [Host guide](../docs/host.md) · [Profile template](../templates/profile.md)

This reference is a lab starting point. Pick a currently supported Fedora Workstation image, record its build and package versions, and take a VM snapshot. The reference targets a single user on x86_64 first. Add a system installation and a second account before claiming shared-system support. Use a native target session for device and GPU testing.

## Assemble the lab

1. Inspect the base image for Flatpak, GNOME Software, the portal frontend, GNOME and GTK portal backends, PipeWire and WirePlumber. Resolve missing package names from the target release using its package manager. Preserve the desktop's packaged backend configuration unless your portal matrix requires changes.
2. Configure a separate, verified fixture remote following [Repository operations](../docs/operations.md). Optionally add Flathub stable after reviewing how the profile trusts the remote. Use a clean test account. Keep fixture and public repository trust settings independent.
3. Confirm GNOME on Wayland, start the Store, and install the app fixture from the catalog. Log out and back in after changes to export or activation environment.
4. Exercise file picker, open URI, notifications, screen sharing and audio. Confirm portal interface behavior inside the fixture. Add a protected operation for every grant the test needs.
5. Apply the [permissions recipe](../docs/permissions.md), adapt GNOME Software or use the [custom client recipe](../docs/store.md), and repeat the [test suite](../docs/testing.md).

These commands inspect the lab and are safe to run as the session user:

    flatpak --version
    flatpak --default-arch
    flatpak remotes --show-details
    flatpak list
    printf '%s\n' "$XDG_CURRENT_DESKTOP" "$XDG_SESSION_TYPE" "$WAYLAND_DISPLAY"
    systemctl --user status xdg-desktop-portal.service
    journalctl --user -b -u xdg-desktop-portal.service --no-pager

If testing Plasma, substitute the Plasma session, Discover and its supported portal backends. For another compositor, identify its ScreenCast implementation and FileChooser backend separately. On a non-systemd system, substitute its service supervisor and documented D-Bus activation environment setup. Create a separate [profile record](../templates/profile.md) for each supported combination.
