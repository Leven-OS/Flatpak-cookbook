# Verification

## Collect read-only evidence

Run only relevant commands on the target Linux host as the affected desktop user. Check local help for version differences. Replace the example ID, select the correct branch and repeat for the appropriate installation. For a named system installation use its installation selector.

```sh
app=org.example.Editor
flatpak --version
flatpak --installations
flatpak list --user --app
flatpak list --system --app
flatpak info --user --show-commit "$app"
flatpak info --user --show-metadata "$app"
flatpak override --system --show
flatpak override --system --show "$app"
flatpak override --user --show
flatpak override --user --show "$app"
flatpak permission-show "$app"
flatpak ps
```

These views are complementary. Empty portal records cannot establish that an app has no access. Inspect active backend interfaces and relevant session logs where available. Never reset overrides, remove data or run repair as a diagnostic shortcut.

## Exercise the feature

Use a disposable account and harmless fixtures for state-changing tests. Record results for each supported combination of session, architecture, installation, runtime and backend. Keep skipped cases visible.

| Scenario | Expected observation |
|---|---|
| Clean install from a configured remote | Source, scope and access appear before confirmation. Cancelling leaves the app absent |
| Same ID in two scopes | Correct deployment is targeted. Identify any shared per-ID state |
| Add write access during update | Unattended deployment pauses. Declining preserves the old deployment |
| Remove access and restart | A fresh instance loses the route unless a separate grant explains it |
| Deny, log out, update and roll back | Saved denial remains effective at each step |
| Select one file, then cancel a second selection | Only the intended document becomes available through that route |
| Disconnect during a download | UI reconciles actual state and offers a safe retry |
| Missing portal backend | Affected feature fails visibly with actionable diagnostics |
| Remove a running app | User is asked to close it. Data deletion remains separate |

## Record the outcome

For each case report the date, environment, exact ref and commit, preconditions, action, expected result, observed result and evidence. Mark pass, fail, blocked or untested. Include recovery and residual risk. If the target is unavailable, supply the procedure and mark it untested.

For a permission reduction, include a negative test against the formerly accessible resource and a positive test for a retained feature. Use an app's actual workflow where possible. A shell probe may miss a portal interaction.
