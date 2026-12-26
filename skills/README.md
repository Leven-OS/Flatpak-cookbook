# Flatpak integration skill

Use the [portable instructions](flatpak-integration/SKILL.md) with a tool that supports the [Agent Skills format](https://agentskills.io/specification). The skill includes three short references for offline use. It has no installation script, runtime dependency or automatic system access.

## Install

1. Download **flatpak-integration.zip** from [GitHub Releases](https://github.com/Leven-OS/Flatpak-cookbook/releases) and inspect its contents. Alternatively, copy the [flatpak-integration](flatpak-integration/) directory from this repository.
2. If the client accepts a skill ZIP, import it directly. Otherwise extract the folder into the client's documented project or personal skills directory. Keep exactly one folder level between that directory and `SKILL.md`. Keep `references/` beside the file.
3. Reload skills as required by the client. Check that `flatpak-integration` is listed. For clients without skill discovery, open the Markdown instructions and the relevant reference manually.

## Try it

| Prompt | Check the response |
|---|---|
| Review an update from read-only to writable Downloads access. | Identifies wider access and describes what happens when declined |
| My app starts from a terminal but has no launcher on GNOME. | Checks desktop exports and session paths before changing permissions |
| Design a test for revoking screen sharing on KDE. | Separates the active stream from future sessions and labels unrun tests |

To update, replace the whole skill folder with a reviewed version. To uninstall, remove that folder and reload the client. Neither action changes Flatpak permissions.

[Back to the cookbook](../README.md)
