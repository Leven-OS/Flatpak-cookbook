# Implementation roadmap

[Home](../README.md) · [Reference profile](../profiles/fedora-gnome-wayland.md) · [Acceptance tests](testing.md)

## Scope and starting point

Integrate upstream Flatpak into a bootable Linux desktop image and deliver a management surface for installed apps, runtimes, updates, and permissions. Review the target project's build instructions and existing desktop, packaging, security, and Store decisions before writing code. Use the [profile template](../templates/profile.md) to record unresolved choices. Use the [reference profile](../profiles/fedora-gnome-wayland.md) for a disposable baseline when a target is unspecified.

| Decision | Options and acceptance requirement |
|---|---|
| Client | Adapt an existing Store or build a new one. Both must exercise the same policy and transaction paths. |
| Scope | User, system, or both. Test multiple accounts for every shared installation advertised. |
| Remotes | Preconfigured, opt-in, or user-added. Record trust roots, allowlisted or curated remotes, and the policy for local bundles. |
| Wider access on update | Wait for approval; the rest keeps updating. |
| Sessions | Record the desktop and compositor, included portal backends, Wayland and any advertised X11 support. |
| Permissions | Standard Flatpak overrides, managed from Settings. See [Permissions](permissions.md). |

## Work in verifiable stages

| Stage | Build | Gate |
|---|---|---|
| 1. Host | Package the host stack. Set session exports and activation. | A fixture installs, appears in the application menu, opens, and uses the expected portals in a clean VM. |
| 2. Distribution | Implement remote and catalog discovery, dependency resolution, import, and updates. | Install from an existing remote and an explicit file association. Display dependencies and diagnose a missing runtime. |
| 3. Permissions | Show access, manage overrides and portal grants, compare permissions on update. | A fixture verifies that a refusal holds after restart, reboot, update and rollback. |
| 4. Lifecycle | Cover unattended operation, packaging migrations, users, end-of-life refs, uninstall and recovery. | No activation paths offer wider access during a partial failure or concurrent operation. |
| 5. Release | Test representative runtime families, devices and sessions; publish results. | All in-scope release gates pass. Unverified hardware and unsupported paths appear in the report. |

## Deliverables

- Reproducible image build or installation configuration, plus a pinned bill of materials with versions and upstream patches.
- Store and System Settings integration, migration strategy, and deployment units.
- Synthetic application fixtures, an isolated test remote, automated regressions, and manual VM/hardware instructions.
- An [acceptance report](../templates/release-evidence.md) with the app ref, commit, scope, result, and evidence for each case.
- A maintainer runbook that covers recovery, version upgrades, and any unverified paths.

Completion of a Linux implementation requires the matching acceptance evidence.
