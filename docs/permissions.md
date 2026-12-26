# Permissions and enforcement

[Home](../README.md) · [Portals](portals.md) · [Store flows](store.md) · [Acceptance tests](testing.md)

## Product contract

The consent-managed profile exposes one management surface for installed Flatpaks and their rights. An App Store and a System Settings panel may both expose it when they use the same decisions and policy. Show declared requests, the user's decisions, and the effective access separately.

1. Before first activation, present declared static capabilities in a single review with individual controls and one confirmation by default. Per-capability prompts are also possible.
2. Persist explicit allows and denials automatically. An app restart or reboot preserves the same standing decisions. Load the policy before creating the sandbox. If policy cannot be loaded or validated, withhold additional access or block launch.
3. On update, require new approval for new or wider access. Preserve explicit denials. Permissions the new version no longer requests should be removed from its effective grants. Showing that removal is optional. Keeping independently managed access requires explicit authorization and a clearly separate product policy.
4. Support restricted install/update, deferral, or both. Where restricted deployment is available, show the feature impact or explain that the impact is unknown. A declined grant remains denied in every case.
5. The documented sandbox baseline covers the private application data directory, runtime, and necessary sandbox plumbing. Inventory the actual baseline for the version shipping. Access outside that baseline requires a standing grant or an action-specific user decision within the stated scope. Inspect portal paths that can act without a prompt.

## Represent the correct scope

| Permission family | Track and compare |
|---|---|
| Files and mounts | Canonical paths and documented XDG mappings, descendants, read/write/create, conditional exceptions, and which host paths actually remain exposed. |
| D-Bus | Session or system bus, exact or wildcard names, talk/own rules, and access through whole-bus sockets. |
| Sockets and subsystems | Wayland, X11, fallback conditions, IPC, audio server, network, print service, credential agents. Use the actual scope of the upstream option in UI. |
| Devices | DRM, input, USB, and broad device access as supported by the deployed version. Raw device exposure and portal-managed devices are different paths. |
| Features and policy namespaces | Inherited or conditional permission, Flatpak/portal-version handling, and narrowly scoped policy supported upstream. |
| Portal access | Ability to invoke the interface, the user decision, its resource, session or time bounds, and other paths to the same resource. |

A plain text diff cannot detect broader file scope or a switch from read to write. Normalize using the pinned Flatpak's semantics. Compare after considering runtime defaults, app metadata, overrides, and supported conditions. A narrower path might remain exposed after a broad filesystem deny. Assert the resulting behavior using synthetic data. Unknown permission types or uncertain scope must remain withheld until the implementation can enforce and present them accurately.

## Identity and decision storage

Record the account, installation ID/scope, full app ref, verified source identity, capability, allowed bounds and conditions, decision, policy generation and validity. Associate each confirmation with the resolved plan and commit. A later commit from the same verified origin may reuse an unexpired decision for equivalent or narrower scope. Do not copy grants to another source, ref, account or installation implicitly. Keep provenance with each decision. Protect the record from untrusted clients and sandboxed apps. Store as little resource data as the implementation needs.

Use atomic durable storage at the authority boundary, with a change generation and recoverable transaction state. For a strict profile, derive caller identity from the system or bus, validate administrative authority separately, and bind a confirmation to the nonce and plan shown in trusted UI. Do not accept a claimed UID, App ID, ref, or grant from an app as authoritative. Keep logs free of sensitive paths and authentication material.

## Implement a final cap

For a prototype, use the standard override model and portal APIs on the paths you manage. Record its boundary. Stock per-app overrides have precedence rules and are not, on their own, a mandatory policy gate for every launch path. Review the [command and metadata reference](https://docs.flatpak.org/en/latest/flatpak-command-reference.html) against the pinned version.

In a production consent-managed profile, put the final static cap in the shared path that assembles the actual sandbox, after interpreting all sources of permissions and before exposing the resources. Use the host policy layer or carry a tested downstream integration in Flatpak where required. Bound any temporary run arguments and lower-layer override changes by that cap. Ensure in-scope menu, CLI, D-Bus, file activation, auto-start, and user/system launch routes all traverse it. Use a separate authoritative enforcement path for portal decisions. Define how unmanaged or externally installed apps are held for review before first launch.

The Store's transaction callback can stop its own transaction. It cannot alone control other clients or portal grants. Deploy the policy and new app version together where possible. If committing them separately, block or restrict activation during the transition. A crash, canceled dialog, failed transaction, stale confirmation or concurrent revoke must never lead to a broader sandbox.

## Update and rollback recipe

1. Resolve the specific install or update. Read old and target metadata and the current policy generation. Build the user-visible permission diff.
2. Pause on widened or new bounds. If the user confirms a narrower set, record the selected range plus any explicit denials. Revalidate the commit, verified origin, policy generation and account immediately before applying.
3. Stage the capped policy or ensure the launch gate stays closed. Deploy the app, reconcile what actually changed, then allow activation under the stored state. Partial batch failures resolve per app.
4. Re-run scope checks after changes to defaults, runtime, source identity or enforcement versions. On rollback, cap by current decisions; never restore a grant that was revoked. Migrate existing clients by inventorying installs and overrides, then obtain explicit agreement before treating imported access as approved.

## Revocation semantics

| Request | Action |
|---|---|
| Remove standing static access | Persist the denial, cap the next launch, and mark any running instance as needing restart. Offer to close it. |
| Remove a document grant | Call the appropriate Documents operation for that app, document, and access mode. Test the next open and explain the status of already-open resources. |
| Stop active camera or screen sharing | End the active session through the responsible broker, compositor, or portal. Remove any separate standing approval when requested. |
| Forget decision | Clear the recorded choice, return to the profile's default, and prompt again when appropriate. Keep this action distinct from persistent denial. |
| Reset or uninstall | Specify which app data, settings, portal entries and policy state each action changes. Set deliberate defaults for reinstall. |

A resource may also be available through a static grant. For example, removing a document portal grant does not remove a separate grant to its parent folder. Show all routes the system manages. Revocation controls future access; it does not erase data already copied by the app. A fully privileged host administrator and ordinary native processes are outside the Flatpak consent boundary.
