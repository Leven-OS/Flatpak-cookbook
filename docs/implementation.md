# Implementation roadmap

[Home](../README.md) · [Reference profile](../profiles/fedora-gnome-wayland.md) · [Acceptance tests](testing.md)

## Scope and starting point

Integrate upstream Flatpak into a bootable Linux desktop image and deliver a management surface for installed apps, runtimes, updates, and permissions. Review the target project's build instructions and existing desktop, packaging, security, and Store decisions before writing code. Use the [profile template](../templates/profile.md) to record unresolved choices. Use the [reference profile](../profiles/fedora-gnome-wayland.md) for a disposable baseline when a target is unspecified.

| Decision | Options and acceptance requirement |
|---|---|
| Client | Adapt an existing Store or build a new one. Both must exercise the same policy and transaction paths. |
| Scope | User, system, or both. Test multiple accounts for every shared installation advertised. |
| Remotes | Preconfigured, opt-in, or user-added. Record trust roots, allowlisted or curated remotes, and the policy for local bundles. |
| After a denial | Install with restrictions, defer, or offer both. Restricted installation requires an enforced cap before first launch. |
| Sessions | Record the desktop and compositor, included portal backends, Wayland and any advertised X11 support. |
| Policy | A prototype may preview and apply overrides on managed paths. A production consent-managed profile requires an authoritative enforcement point for every advertised path. |

## Work in verifiable stages

| Stage | Build | Gate |
|---|---|---|
| 1. Host | Package the host stack. Set session exports and activation. | A fixture installs, appears in the application menu, opens, and uses the expected portals in a clean VM. |
| 2. Distribution | Implement remote and catalog discovery, dependency resolution, import, and updates. | Install from an existing remote and an explicit file association. Display dependencies and diagnose a missing runtime. |
| 3. Policy | Implement a durable consent service, static cap, portal-specific management, and UI integration. | A fixture verifies denial inside the sandbox after application restart, reboot, an update, and simulated policy storage failure. |
| 4. Lifecycle | Cover unattended operation, packaging migrations, users, end-of-life refs, uninstall and recovery. | No activation paths offer wider access during a partial failure or concurrent operation. |
| 5. Release | Test representative runtime families, devices and sessions; publish results. | All in-scope release gates pass. Unverified hardware and unsupported paths appear in the report. |

## Deliverables

- Reproducible image build or installation configuration, plus a pinned bill of materials with versions and upstream patches.
- Store integration and System Settings integration, backend contract, policy schema, migration strategy, and deployment units.
- Synthetic application fixtures, an isolated test remote, automated regressions, and manual VM/hardware instructions.
- An [acceptance report](../templates/release-evidence.md) with the app ref, commit, scope, result, and evidence for each case.
- A maintainer runbook that covers recovery, policy rollback, version upgrades, and any unverified paths.

A pass in the documentation checks verifies repository structure. Completion of a Linux implementation requires the matching acceptance evidence.
