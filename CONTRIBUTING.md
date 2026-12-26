# Contributing

Start with the [roadmap](docs/implementation.md) and [upstream references](docs/references.md). Follow the repository's existing contribution and licensing rules where present.

- Describe the exact user action or integration task. Link the matching chapter and use vocabulary already defined there.
- Mark Linux commands as inspection, lab-only mutation, or production setup. Include the installation scope and prerequisites.
- Separate a requirement of the consent-managed profile from a recommended default or a configurable product choice.
- For upstream behavior, link the API or documentation and record the component version used to verify it. Use the [profile template](templates/profile.md) and [release evidence template](templates/release-evidence.md).
- For a new desktop or distribution, document how it differs from the [reference profile](profiles/fedora-gnome-wayland.md) and run its acceptance cases. Report missing hardware or backend coverage as unverified.
- Run `node scripts/check-links.mjs` from the repository root before submitting a change. For security-sensitive topics, use local synthetic fixtures and omit private paths, device identifiers, and authentication material from published reports.
