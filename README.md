![Flatpak Cookbook by LevenOS — Tux holding the Flatpak logo above a stack of packages](assets/header.svg)

# Flatpak Integration Cookbook

Build a Linux distribution that installs, runs, updates, and manages standard Flatpaks with a consistent permissions experience.

The portable guides use Fedora Workstation with GNOME on Wayland as a reference profile. Choose the distribution, desktop, Store, and deployment model that fit your project. The recommended approach works with unmodified upstream Flatpak: show what an app can reach, let people change it later, and ask only when an update widens access.

| Start here | Use it to |
|---|---|
| [Why support Flatpak?](docs/why-flatpak.md) | Explore the benefits, trade-offs, and setup options across Linux distributions. |
| [Implementation roadmap](docs/implementation.md) | Plan the work and verify release readiness. |
| [Host and desktop integration](docs/host.md) | Package Flatpak and connect the shell, desktop sessions, GPU drivers, audio, and portal backends. |
| [Repositories, catalog, and lifecycle](docs/distribution.md) | Handle remotes, AppStream, runtimes, bundles, offline installs, repairs, and updates. |
| [Permissions](docs/permissions.md) | What to show, when to ask, and what counts as wider access. |
| [Desktop portals](docs/portals.md) | Audit interfaces, implement prompts, and manage live sessions and remembered grants. |
| [App Store implementation](docs/store.md) | Adapt GNOME Software or KDE Discover, or build a client using libflatpak. |
| [Compatibility and acceptance](docs/testing.md) | Verify real access, installer entry points, restart behavior, migration, and hardware coverage. |
| [Operations and publishing](docs/operations.md) | Diagnose failures, maintain images, and publish application repositories. |
| [Reference profile](profiles/fedora-gnome-wayland.md) | Start with a concrete Fedora/Wayland lab and adapt it to another host. |
| [Reusable templates](templates/README.md) | Record profile choices, portal contracts, and release evidence. |
| [Optional integration skill](skills/README.md) | Install the portable checklist and offline references. |
| [Upstream references](docs/references.md) | Look up specification details and behavior for the versions you ship. |

**Compatibility target.** Support upstream Flatpak refs, remotes, runtimes, and application packages without requiring repackaging. Record working behavior per desktop, architecture, runtime, device, and permission selection. A package can install successfully while a feature remains unavailable because a grant was declined or a backend is missing.

**Status.** This is an implementation and verification guide. Linux integration results belong in a release report for a concrete built image. See [Contributing](CONTRIBUTING.md) to add a profile or validated result.
