# Why support Flatpak?

[Home](../README.md) · [Implementation roadmap](implementation.md) · [Distribution setup directory](https://flathub.org/en/setup)

A distribution can keep its base system on a predictable release schedule and still give users current desktop applications. With Flatpak, an application publisher can ship a build against a versioned runtime and make it available across distributions that support its architecture. The distribution can focus on how people discover, install, update, and control those applications.

## What changes in practice?

Consider a photo editor that needs a newer graphics library than the one in a stable desktop release. Its publisher can use a runtime that provides the library or bundle the missing dependency. Users can update the editor without replacing the desktop's copy of that library. When the editor opens a photo through the file chooser portal, the user can select the image without giving the editor permanent access to their entire home directory.

| Benefit | What makes it work |
|---|---|
| A larger application catalog | A distribution can integrate existing repositories, publish its own selection, or offer both. The Store can show which source supplies each build. |
| Less duplicated packaging work | Publishers can share the same build across compatible distributions. Maintainers can spend more time on desktop integration and testing. |
| Independent updates | Applications and runtimes have their own release cycles. Multiple runtime branches can coexist when applications need different versions. |
| Control over access | The sandbox limits what an app can reach. Portals let users share particular resources, such as a file or a window, when the application requests them. |
| Flexible installation | A user can install apps in their own account. A shared computer can also provide system-wide installations while keeping personal access decisions separate. |
| Efficient repeat installs | Apps can share a runtime. Flatpak reuses identical content and downloads changes between revisions, reducing repeat transfers. |

See the [Flatpak overview](https://docs.flatpak.org/en/latest/introduction.html), [runtime and repository model](https://docs.flatpak.org/en/latest/basic-concepts.html), and [sandbox permissions guide](https://docs.flatpak.org/en/latest/sandbox-permissions.html).

## Distributions and setup options

Flatpak runs applications. Flathub is one repository that distributes them. A system can ship Flatpak and still ask the user to enable Flathub. The links below describe setup for selected distributions and editions. LevenOS links to the project's integration plan.

| Distribution | Flatpak availability | Setup or project notes |
|---|---|---|
| **LevenOS** | Integration target | [The LevenOS cookbook](implementation.md) describes the planned Store, permission review, and compatibility checks. |
| AlmaLinux | Included with GNOME on 8 and later | [Enable Flathub](https://flathub.org/en/setup/AlmaLinux) |
| elementary OS | Built in since 5.1 | [Open a Flatpak reference with Sideload](https://flathub.org/en/setup/elementary%20OS) |
| Endless OS | Built in since 3.0.0 | [Setup guide](https://flathub.org/en/setup/Endless%20OS) |
| Fedora | Included in Workstation, Silverblue, and Kinoite | [Enable Flathub through Third-Party Repositories](https://flathub.org/en/setup/Fedora) |
| KDE neon | Built in since 19 | [Setup guide](https://flathub.org/en/setup/KDE%20neon) |
| Linux Mint | Built in since 18.3 | [Setup guide](https://flathub.org/en/setup/Linux%20Mint) |
| Manjaro | Installed by default since 20 | [Enable integration in Software Manager](https://flathub.org/en/setup/Manjaro) |
| MX Linux | Built in since MX 18 | [Activate Flathub in MX Package Installer](https://flathub.org/en/setup/MX%20Linux) |
| Pop!_OS | Built in since 20.04 | [Setup guide](https://flathub.org/en/setup/Pop%21_OS) |
| Rocky Linux | Included with GNOME software selections on 8 and later | [Check the installation profile](https://flathub.org/en/setup/Rocky%20Linux) |
| Solus | Built in since 4.7 | [Install applications with Bazaar](https://flathub.org/en/setup/Solus) |
| Zorin OS | Built in | [Use the Software Store](https://flathub.org/en/setup/Zorin%20OS) |
| Alpine Linux | Available in the community repository | [Install with APK](https://flathub.org/en/setup/Alpine) |
| Arch Linux | Available as a package | [Install with pacman](https://flathub.org/en/setup/Arch) |
| Debian | Available since Debian 10 | [Install with APT](https://flathub.org/en/setup/Debian) |
| EndeavourOS | Available as a package | [Set up Flatpak](https://flathub.org/en/setup/EndeavourOS) |
| Gentoo | Available through Portage | [Install with emerge](https://flathub.org/en/setup/Gentoo) |
| Kubuntu | Available as a package | [Install with APT](https://flathub.org/en/setup/Kubuntu) |
| NixOS | Configurable as a system service | [Enable `services.flatpak.enable`](https://flathub.org/en/setup/NixOS) |
| openSUSE | Available in Leap and Tumbleweed repositories | [Install with Zypper](https://flathub.org/en/setup/openSUSE) |
| Raspberry Pi OS | Available as a package | [Install with APT](https://flathub.org/en/setup/Raspberry%20Pi%20OS) |
| Ubuntu | Available as a package | [Install with APT](https://flathub.org/en/setup/Ubuntu) |
| Void Linux | Available as a package | [Install with XBPS](https://flathub.org/en/setup/Void%20Linux) |

The version numbers indicate when support became available. Check the target release and installation profile before choosing defaults. For more distributions, see the [Flathub setup directory](https://flathub.org/en/setup).

## What does the distribution still need to handle?

- **Download size.** The first app on a runtime branch may require a large download. Show the complete transaction estimate and identify shared dependencies in the [Store](store.md).
- **Maintenance.** Runtime updates cover libraries supplied by that runtime. Publishers need to update bundled copies separately. Track [end-of-life runtimes and replacements](distribution.md).
- **Desktop features.** File selection, printing, and screen sharing depend on the application and the desktop's [portal backends](portals.md). Test them in each supported session.
- **Permission boundaries.** A broad static grant can give an app direct access to a folder even after a document grant is revoked. This cookbook's [consent-managed profile](permissions.md) adds persistent decisions and checks for expanded access during updates. These are distribution design choices.
- **Host integration.** Drivers, system services, and device rules belong in the host integration plan. For an app that depends on a host toolchain or helper, test the full workflow before deciding how to package it.

## Try it on a clean installation

Start with the [reference profile](../profiles/fedora-gnome-wayland.md). Install two applications that share a runtime, compare their download plans, and open a file through a portal. Then update one application, restart the computer, and confirm the selected permissions still apply. Record the results in the [compatibility report](../templates/release-evidence.md) using the [acceptance tests](testing.md).
