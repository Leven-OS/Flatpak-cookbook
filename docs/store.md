# App Store implementation

[Home](../README.md) · [Permissions](permissions.md) · [Distribution lifecycle](distribution.md)

## Choose a backend

| Option | Integration work |
|---|---|
| GNOME Software | Use the Flatpak plugin. Check how it presents permissions and permission changes, and connect Settings to the same information. |
| KDE Discover | Use the Flatpak backend and Plasma's permissions panel. Verify behaviour in the Plasma release you ship. |
| Custom Store | Use libflatpak for installs and updates and an AppStream library for discovery. |

## A custom client

- Run installs in a separate service, not in the window. Closing the Store must not interrupt a download, and a queue should survive a crash or restart.
- Build a `FlatpakTransaction`. Read the resolved operations in the `ready` signal; abort there if an update widens access or the disk is too small. Compare permissions from the data actually being installed.
- Handle `end-of-lifed-with-rebase` and keep the old ref so the [permission comparison](permissions.md) still applies.
- If something else already did the job (another store, the command line), report success.
- Refuse to remove an app that is running.

## What the person sees

| Screen | Information | Actions |
|---|---|---|
| App page | Name, publisher and verification, source, size, what it can reach | Install, open, update, remove |
| Updates | What is waiting for approval and why, errors | Approve, retry, later |
| Settings | Access per installed app, folders and files it was given | Turn off, undo, remove grant |

Use plain labels such as “Read files in Documents” or “Restart the app to apply this change.”

## One list of installed software

People do not care how a program arrived. Show everything in one place, both in the store and in Settings: Flatpaks installed by the store or from the command line, and the distribution's own packages, including ones installed by hand. Offer the same actions where the format allows them, and say so where it does not.

Mark apps that are an essential part of the system. Before removing one, warn that removing it is not recommended and say what would stop working.

## Downloads that go wrong

- **A network outage is not an error.** Wait and resume on your own: after a few seconds, then every minute, and as soon as the network returns. Report an error only after a long while (we use half an hour). Cancel works at any time.
- **A full disk needs a number.** Say how much is missing and lead to freeing space. Keep a reserve. Flatpak reports translation sizes for all languages although it downloads only the chosen ones, so estimates can be far too high unless you correct them.
- **One progress value.** Flatpak restarts from zero for every part. Show one total that never goes backwards. To show progress in the panel, send the `com.canonical.Unity.LauncherEntry` signal.

## Automatic updates

Update apps without asking when it is a good moment: check at most about once a day, not on a metered connection, not on a low battery, not while a fullscreen program is running. Skip apps that want wider access and versions the person rolled back from. Failures of automatic updates retry later without a dialog. Let the person turn automatic updates off.

## Requests from other programs and AI agents

If you offer a command that installs apps for scripts or assistants, a person confirms every install and removal in a system window. Take the name and permissions from the catalogue, never text supplied by the requester. Treat app names and summaries as data, not instructions.

## Downloaded files

Many people download an installer from a website first. When the Store already has the same app from the same publisher, point there. From a `.flatpakref` of an unknown origin, do not silently add its remote or key.
