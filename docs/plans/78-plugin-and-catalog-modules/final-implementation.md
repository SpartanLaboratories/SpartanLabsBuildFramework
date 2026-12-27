# Issue #78 — a Gradle plugin module and a version catalog in the publishing plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-78-plugin-and-catalog-modules`.

## Deviations

1. **`UnsupportedModuleComponentTest` has one case more than the plan lists** ([`plan.md`](plan.md#92-component)
   section 9.2). The plan names three cases for a precompiled script plugin: one script, several, and one that stands
   only among the test resources. The class also has a script outside the module's directory, which the message names by
   its file name ([`plan.md`](plan.md#58-what-is-refused) section 5.8, case 8), since no listed case held that wording.
2. **The test support has a value source the plan does not list** ([`plan.md`](plan.md#97-test-support) section 9.7).
   `InMemoryLibraries.kt` also holds `TrueSource` and `trueFromValueSource`, since two component classes give a setting
   by a value source ([`plan.md`](plan.md#92-component) section 9.2).
