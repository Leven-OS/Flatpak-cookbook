# Permissions

[Home](../README.md) · [Portals](portals.md) · [Store flows](store.md) · [Acceptance tests](testing.md)

## The contract in five rules

1. **Show, do not quiz.** Before install, say in plain language what the app can reach. Nobody has to tick boxes to get an app running; people rarely read permission lists, and a wall of switches teaches them to click through. Warn prominently, above the install button, when an unverified publisher asks for broad access.
2. **Change it later, in one place.** Settings (and the Store, if you like) shows what each installed app can reach and lets the person turn it off.
3. **Ask when access grows.** An update that needs new or wider access waits for approval. Everything else updates on its own.
4. **A refusal stays.** What the person turned off stays off across restarts, updates and rollbacks.
5. **Be honest about the limits.** If an app can start programs outside the sandbox or talk to the whole session bus, say that switches do not contain it.

This works with unmodified upstream Flatpak and its standard per-app overrides.

## What counts as wider access

Comparing a few coarse categories misses real escalations. Compare each of these, using the semantics of the Flatpak version you ship:

| Family | An update widens access when it |
|---|---|
| Files | adds a path, moves from a subfolder to its parent, changes read-only to read/write or create, reaches mounted disks |
| Devices | adds a device class (input, USB, shared memory, KVM) or all devices |
| Sockets | adds X11, the session or system bus, SSH or GPG agent, smart cards, printing, audio |
| D-Bus | adds a talk or own name on the session or system bus, or a wider wildcard |
| Network and features | adds network, or a feature such as development or multiarch |
| Anything you do not recognise | treat it as wider and ask |

Use one parser for the Store, Settings and any command-line tool. Two parsers drift apart.

A renamed or replaced app (end-of-life rebase) is compared with the app it replaces, so a new name cannot bring new rights in silently. A rollback to an older version must not restore access the person removed.

## What stock overrides do not guarantee

Overrides are user preferences, not a mandatory gate. Another tool with the same rights can change them, and a filesystem deny for one path does not necessarily cover a different path that a later version requests. Test the behaviour you promise, and describe it no more strongly than you tested it.

## Portal access

Files picked in a file chooser are granted one by one through the document portal and are separate from the app's static permissions. Show these grants and let the person remove them. Removing one does not remove access that a static permission to a parent folder still gives. Screen sharing and similar sessions end when the person stops them or logs out.

See the upstream [sandbox permissions](https://docs.flatpak.org/en/latest/sandbox-permissions.html) and [command reference](https://docs.flatpak.org/en/latest/flatpak-command-reference.html).
