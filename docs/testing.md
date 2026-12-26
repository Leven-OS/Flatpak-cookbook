# Compatibility and acceptance

[Home](../README.md) · [Roadmap](implementation.md) · [Evidence template](../templates/release-evidence.md)

## Build a reproducible test environment

Start with a snapshot of a clean Linux VM and a second user. Record the image build, Flatpak and portal versions, test source and each test commit. Use a disposable verified fixture remote. Keep test trust outside production. Create original fixtures that access harmless test files, local services, and selected portal resources. Keep the same app ref and branch across versions to exercise the real update flow.

| Fixture | Capability |
|---|---|
| A | Reads a dedicated user-test folder or uses the chosen test portal. |
| B | Changes the test folder from read-only to write, requests a broader parent, or adds an independent grant. |
| C | Removes one capability and keeps another. |
| D | Uses a conditional capability, alternate branch, separate remote or changed dependency. Use this for precedence, identity and compatibility checks. |

Build fixtures using [Flatpak Builder](https://docs.flatpak.org/en/latest/flatpak-builder.html). Publish successive builds to the same test remote. Use small UI/GUI fixtures where a real desktop gesture or window is involved. Verify access from inside the normal sandbox, and distinguish sandbox state from displayed manifest metadata. Use real applications for broader smoke testing.

## Release gates

| ID | Scenario | Expected observation |
|---|---|---|
| HOST-01 | Clean login, catalogue install, menu and CLI launch | Runtime resolves, identity is correct, app appears in the desktop and both paths use the selected installation. |
| HOST-02 | File association, URI and D-Bus activation | Correct app starts through supported entry points with the same policy. |
| SRC-01 | Existing remote, new remote and each imported file type | Remote trust and app permissions are handled separately. Missing runtimes are actionable. |
| SRC-02 | Two remotes with the same app ID, source/branch change | The expected source wins; grants only follow approved identity and scope rules. |
| POL-01 | Approve one grant, reject another, or cancel the review | Approved scope works, denied scope fails, and cancel creates no grant. |
| POL-02 | Reopen app and reboot the machine | Standing approvals and denials still apply from the first activation. |
| POL-03 | Update changing read to write, child to parent, or adding a device | The expansion needs approval. A restricted update retains the intended cap. |
| POL-04 | Update removes a permission; attempt rollback | Removed exposure stays removed unless explicitly and separately approved. |
| POL-05 | Store, CLI, scheduled updates, alternate launcher and overridden app context | The final cap holds on all advertised routes. Test the sandbox with a benign protected fixture. |
| POL-06 | Storage unavailable, interrupted deployment, delayed decision, concurrently revoked grant | At no point does an app activate with unauthorized rights. Recovery rechecks revision and decisions. |
| POL-07 | Two local accounts, same app installed in multiple scopes | Access follows the correct account, source and installation. |
| PORT-01 | File picker, save, reopen, revoke; separate direct folder grant | Effective access and independent paths match the UI. |
| PORT-02 | Screen or camera session starts, stops or ends at logout | No lingering active stream. Standing decisions and scoped expiration behave as described. |
| PORT-03 | Missing backend, expired grant, explicit persistent deny | User sees an accurate explanation and later requests follow the saved policy. |
| OPS-01 | Network drops, disk full, partial batch failure, cancel and retry | The actual deployment and UI converge. Retried operations preserve decisions. |
| OPS-02 | EOL/rebase, missing runtime, cleanup and old installation import | Replacement identity and permissions are reviewed; app data and prerequisites are handled as documented. |

Add profile-specific gates for X11, PipeWire devices, physical GPUs, USB, codecs, per-session behavior, named installs, and offline media when supported. For actual apps, choose representatives that cover the Freedesktop, KDE and GNOME runtime families and a realistic mix of browser, office/editor, camera, media, screen share, printing, and GPU workloads. Include at least one app that relies on wide static permissions.

## Reporting compatibility

For every claim, state the image, architecture, desktop/compositor, app source/ref/commit, runtime and hardware profile. Mark each outcome passed, failed, conditional or unverified. Conditional means the tested function needs a grant, backend, architecture or device you can identify. Unverified means the relevant test was not performed. Ship no broad compatibility promise based on a catalog install alone. The tests in the [evidence template](../templates/release-evidence.md) are ready to extend.
