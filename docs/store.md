# App Store implementation

[Home](../README.md) · [Permissions](permissions.md) · [Distribution lifecycle](distribution.md)

## Choose a backend

| Option | Integration work |
|---|---|
| GNOME Software | Use the Flatpak plugin as the starting point. Keep existing AppStream indexing, UI, and operation history. Add consent to the resolved transaction path, connect unattended operations to the same policy, and share permission management with Settings. |
| KDE Discover | Use the Flatpak backend, and inspect Plasma's permissions panel for existing static and portal UI. Verify behavior in the supported Plasma release. |
| Custom Store | Use libflatpak for installs, refs, remotes and transactions; use an AppStream library for discovery. Delegate policy and any privileged operations to the appropriate system components. |

Keep UI behavior compatible with the permissions contract regardless of client. Maintain a thin interface between the UI and the policy authority. Show progress and confirmation asynchronously so catalog browsing and settings remain responsive.

## Backend contracts for a custom client

| Operation | Input | Result |
|---|---|---|
| Search | Terms, locale, selected installations/remotes | Stable result keys and available variants, some possibly cached. |
| Plan | Action, ref or imported file, installation, chosen source | Immutable review plan with resolved refs, target commits, runtime dependencies, permission delta, policy generation and expiry. |
| Review | Plan identifier and trusted UI response | The app/commit and range the user approved or denied, scoped to the current account and installation. |
| Execute | Validated plan and decisions | Operation progress, cancellation handling, and actual final state for each affected ref. |
| Inspect permissions | Installed instance identifier | Requested capabilities, approval state, effective access, and pending restart where relevant. |
| Change or revoke | Effective item, scope and requested change | Updated policy generation and any running session or app state affected. |

These names describe responsibilities. Choose transport and API names for the target stack. Derive and authorize the caller's identity in the authority layer. A frontend cannot authorize itself by submitting a boolean.

### libflatpak transaction recipe

1. Build on a `FlatpakInstallation` and construct a `FlatpakTransaction` for the selected scope. Add install/update/uninstall or bundle/ref operations using the APIs available on the pinned version.
2. Connect transaction signals for remotes and dependency source choice, authentication as applicable, progress, EOL and error handling. Interact with official authentication mechanisms and prevent prompts from being triggered by untrusted display metadata.
3. Observe `FlatpakTransaction::ready` when operation refs have resolved. Inspect `flatpak_transaction_get_operations()` and each operation's previous and target metadata. Record exact commits. The callback can abort. Avoid blocking the UI loop while waiting for review. If your integration pauses or rebuilds a plan, revalidate the targets before applying a decision.
4. Proceed only after the [policy layer](permissions.md) can enforce the chosen cap on every activation. Handle per-operation results and cross-client notifications. Re-read installed state after app termination or a lost client connection.
5. Present operation state as queued, resolving, awaiting review, downloading, deploying, complete, failed or canceled as appropriate. Separate cancellation of a pending prompt from interruption of deployment. Preserve confirmed policy data across restart while treating unfinished work as unfinished.

## UI specification

| Screen | Information | Actions |
|---|---|---|
| Catalog/detail | Name, publisher information, installation scope, source, requested/effective permissions and relevant status. | Select variant, install, launch, update, uninstall, manage rights. |
| Install review | Identity, source, scope, capabilities in plain language, dependency/download summary. | Toggle capabilities and confirm once. Offer cancel or the selected restricted/deferred policy. |
| Update review | New or wider access, previously denied items and optional explanation of removed rights. | Approve selected changes, install within the cap if supported, or defer. |
| Unified permissions | Standing access, portal access, effective scope, active session or pending restart. | Allow, deny, revoke, forget or stop session as appropriate. |
| Updates and sources | Per-item state, pending consent, errors, remote identity and in-use dependencies. | Retry, review, add/disable/remove remote, or safely proceed with independent items. |

Use labels such as “Read and change files in Documents,” “Share the selected window for this session,” and “Restart the app to apply this change.” Describe network, device and whole-bus access faithfully. If the application provides a reason, identify it as publisher-provided text. Treat “required for the app” as an assertion to verify; metadata alone cannot predict runtime behavior after denial. Support keyboard navigation, localization, accessible switches and text status. Keep the same decision visible in Store and Settings.

Example lifecycle: the first release asks for read-only Documents access. The user approves it. An update requests write access, so the review shows the expansion. If the user rejects writing and selects a restricted update, the next launch keeps only read-only access. Reboot preserves the decision. Settings can subsequently revoke the remaining read-only access; a running process must be restarted or stopped before presenting it as fully applied.
