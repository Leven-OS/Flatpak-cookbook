# Repositories, catalog, and lifecycle

[Home](../README.md) · [Store](store.md) · [Repository operations](operations.md)

## Remotes and identity

Present the source separately from the package and its permissions. Record an internal remote ID, installation scope, location, verification settings and trust identity. Show publisher verification or curation separately. A verified publisher label and repository verification represent different evidence.

- Ship remotes using the supported provisioning mechanism for the packaged version. For system-wide defaults, review `/usr/share/flatpak/remotes.d` and administrator overrides in `/etc/flatpak/remotes.d`.
- Before a client saves a new remote, display which source is being added, what it may provide, and which installation it affects. Authorize changes at the appropriate scope.
- Validate a source or trust-root change using a documented rotation procedure or explicit review. Never silently retain permission approvals when independently distributed builds replace an existing ref.
- Support list, enable/disable, refresh, remove, and inspection of affected applications. Confirm the impact of removing a remote that supplies installed apps or runtimes.

## AppStream and install routes

Use AppStream for search, presentation, categories, localized labels, icons, release metadata and ratings when supported. Keep catalog/cache data isolated by source and installation. Display stale/offline states and fallbacks for missing or invalid metadata. Read authoritative refs, commits, dependency metadata and permissions from the transaction. Preserve alternative sources and branches even when display IDs match.

| Route | Product behavior |
|---|---|
| Catalog entry | Resolve the exact source, ref, architecture and branch. Build the dependency plan and show access changes. |
| `.flatpakref` | Open an application install request. Offer approval of any remote it would add, then perform normal app consent. |
| `.flatpakrepo` | Open a remote-management request. Explain source and trust configuration. App permissions have their own confirmation. |
| `.flatpak` | Open a bundle install request. Inspect package identity and authenticity according to product policy; resolve a runtime when absent and verify the source change if applicable. |
| Offline repository | Verify a preconfigured trusted remote and compatible offline repository. A single app bundle normally does not include runtime dependencies or AppStream. |

For runtime choice, use Flatpak's dependency solver and standard related-ref logic. Respect scope, architecture, branch, runtime availability and remote selection. A catalog action must never silently swap app source or select beta because stable is unavailable.

## Updates and repair

- Expose per-app and batch updates, cancellation, progress, required download and disk estimates where available, and detail for partial failures. Display which operations still need a user decision.
- For unattended updates, apply approved work without silently applying broadened permissions. Show deferred updates and the current active version. Keep metadata refresh access separate from sandbox permissions.
- Handle runtime and application EOL. Show the proposed replacement for a rebase. Review origin, ID, policy and any data migration before switching to it.
- Identify pinned runtimes, dependent apps and extensions before offering cleanup. Do not conflate arch/branch variants on shared installations. Explain app data retention as a separate user choice when uninstalling.
- Provide actionable states for missing runtime, insufficient disk, failed verification, authentication, user cancellation, unavailable commit and partial deploy. Resume through the transaction API and revalidate the plan and policy.
- Keep a read-only diagnosis path and offer repair for the affected installation only after inspecting the error. See the [runbook](operations.md).

Use [Flatpak repositories](https://docs.flatpak.org/en/latest/repositories.html), [bundle documentation](https://docs.flatpak.org/en/latest/single-file-bundles.html), and [AppStream catalog metadata](https://distributions.freedesktop.org/software/appstream/docs/chap-CatalogData.html) for format details.
