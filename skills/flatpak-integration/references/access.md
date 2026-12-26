# Access review

## Trace the grant

| Layer | Evidence to collect | What to verify |
|---|---|---|
| Deployed app | Installed metadata and exact proposed metadata | Requested filesystems, sockets, devices, shared namespaces, features and bus policies |
| Overrides | Global and per-app settings in relevant system and user scopes | Which grants and exclusions actually reach a new sandbox |
| Portals | Backend, interface, saved permission or document grant where supported | What the app can do after a user action, cancellation or restart |
| Running instance | Live sessions, open files and active streams | What survives revocation until the session ends or the app exits |

Static grants apply when constructing the sandbox. A denied access attempt does not automatically produce a portal request. A file chooser can grant access to one selected document while broad filesystem access remains denied. Conversely, removing that document grant cannot close a separate direct filesystem route.

## Review a transaction

1. Resolve the candidate before deployment. Keep origin, ref, commit, scope and account with the review. Repeat the review if the candidate or applicable policy changes.
2. Compare declared changes and effective access separately. Preserve path boundaries, exclusions, read versus write, bus name patterns and individual device classes. Use the target Flatpak version's semantics. A string diff alone cannot establish containment.
3. Classify each change as added, widened, reduced, unchanged or unresolved. Show lost access alongside gains. Treat unknown flags, origin changes and end-of-life replacements as review cases. Never auto-approve an unresolved comparison.
4. For the cookbook default, show access before installation in one summary with an explicit install action. Highlight broad access from an unverified source. Allow later edits in Settings. On update, ask about wider access before deployment. Skip an unattended update pending review. Keep the current deployment usable when the user declines.
5. Preserve explicit denials over restart, update and rollback. Avoid converting a removed package grant into a permanent local override. If an independent override still grants access, explain why. Recheck the deployed result in a fresh instance.

## Worked cases

| Before | Candidate | Decision |
|---|---|---|
| Downloads read-only | Downloads read-write | Review the new write capability |
| Home with a Pictures exclusion | Home without that exclusion | Review the newly reachable directory |
| Home | Downloads read-only, no other route | Apply the reduction and verify it |
| Network denied by user | New package request for network | Keep the denial, show requested versus effective access and verify isolation |
| Camera stream active | User revokes camera | Check stream termination separately from the next camera request |

For a stricter opt-in design, describe which launches, CLI transactions, background updaters and other users the policy covers. User-editable overrides express preferences. A Store dialog alone cannot enforce a system-wide ceiling. Document uncovered routes and avoid promising complete mediation.

If denial breaks an essential function, offer a limited mode, cancellation or a clearly explained request to reconsider. Never silently restore the grant. For temporary sessions, explain their lifetime. For persistent settings, verify both allow and deny after login without asking the user to remember the decision manually.
