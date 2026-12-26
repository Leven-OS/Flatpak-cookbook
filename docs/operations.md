# Operations and publishing

[Home](../README.md) · [Lifecycle](distribution.md) · [Release gates](testing.md)

## Publish an application repository

1. Define who owns the app manifest, runtime selection, dependency updates, and vulnerability response for bundled libraries. Target a supported runtime and test on the distribution's supported architecture and desktop combinations.
2. Build in an isolated CI environment with Flatpak Builder and a pinned source configuration. Validate AppStream metadata, exported desktop entries, icons and permission manifest. Retain the build provenance and exact refs.
3. Export to an OSTree repository using upstream Flatpak tooling. Apply the repository verification workflow defined for the target remote, generate repository metadata and AppStream, and publish via staging. Consider static deltas where appropriate for the hosting setup.
4. Verify a fresh install and upgrade from the staging remote. Exercise metadata access, runtime dependencies, permission review, a stopped transaction, and download interruption. Keep CI credentials and release trust separate from the fixture remote.
5. Publish the release, retain the previous release artifacts under a defined retention policy, and document key rotation, CDN/cache behavior, EOL handling, and what happens if a ref disappears. For offline distribution, consult the documented signature and collection ID requirements.

[Hosting a repository](https://docs.flatpak.org/en/latest/hosting-a-repository.html) · [Offline USB drives](https://docs.flatpak.org/en/latest/usb-drives.html)

## Read-only triage

    flatpak --version
    flatpak remotes --show-details
    flatpak list
    flatpak info APP_ID
    flatpak info --show-permissions APP_ID
    flatpak override --user --show APP_ID
    flatpak permission-show APP_ID
    flatpak ps

Select the correct installation with scope flags supported by the command. The first metadata inspection does not prove which files or services a currently running sandbox can reach. Correlate the instance, its application ref, decisions, effective policy and active sessions.

| Symptom | Check first |
|---|---|
| Missing application in the menu | Exported desktop entry, the user/system installation, shell environment and D-Bus activation environment. |
| File picker or screen sharing fails | Portal frontend version, selected interface backend, session variables, compositor and PipeWire. |
| Update stuck | Decision state, remote reachability, free space, EOL, pinned runtime, authentication and partially completed operations. |
| Permissions appear different after reboot | Policy record and migration, identity of the selected deployment, overrides, load errors and verified test access. |
| GPU acceleration breaks after system update | Host driver, matching runtime extensions, arch/branch and software fallback. |
| Unexpected disk growth | Installed runtimes, app versions, pinned refs and extensions; confirm scope before cleanup or repair. |

Use the [Flatpak command reference](https://docs.flatpak.org/en/latest/flatpak-command-reference.html) for mutations such as repairs and removal. Explain affected scope and data changes in the UI and runbook. Avoid storing secrets, identifiable share paths, or private app content in support logs.

## Release maintenance

Track upstream Flatpak, portal, compositor, D-Bus, PipeWire and runtime support. After upgrades, re-run the model's consent, restart and lifecycle gates on the real image. A compatibility incident should record the affected ref/runtime, version range, available workaround, and responsible component. A workaround that grants broader access requires fresh user approval and clear scope. Review every local patch for upstreamability and maintain a rollback procedure that preserves grants and denials.
