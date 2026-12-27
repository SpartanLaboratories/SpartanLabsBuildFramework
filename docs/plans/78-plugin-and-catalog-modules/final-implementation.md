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
3. **The repeated groups in `CatalogReader`'s patterns are possessive** ([`plan.md`](plan.md#68-mcatalogreaderkt-new)
   section 6.8). `LIST`, `VERSION` and the pattern of a bundle repeat a group with `*+`, where the plan has `*`. Java
   matches the plan's form by recursion, so a bundle or a `reject` list of thousands of entries ended in a stack
   overflow. The lines that match are the same, since none of these groups ever has to give an element back.
   `CatalogReaderDeterministicTest` reads such lists.

## Verification

On 2026-12-27, at version `1.1.0`, each command with `--max-workers=2` on Linux, with the nested builds' downloads
already in place:

| Command | Result | Time |
|---|---|---|
| `./gradlew build` | passed; `build-publishing` 327 tests and `build-logic` 245, and the tests of the other modules, whose inputs had not changed since they last passed, were up to date | 35 s |
| `./gradlew :build-publishing:integrationTest` | passed, 81 tests | 2 min 16 s; before this work, 64 tests in 2 min 15 s |
| `./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest` | passed, 85 and 3 tests | 4 min 3 s; before this work, 72 and 3 tests in 4 min 5 s |
| `./gradlew :build-logic:nonfunctionalTest` | passed, 12 tests of the project site's pages | 1 s |
| `./gradlew :build-logic:integrationTest` | passed, 7 tests, the site's assembly among them | 13 s |
| `./gradlew dokkaGeneratePublicationHtml` | passed, the pages up to date; those of `ReleaseMetadataSettings` show `failOnCatalogSnapshots` | 10 s |

The nested-build tests take about as long as before, so "about half an hour" for a first run, downloads included, stays
in `README.md` and `CONTRIBUTING.md`. That first run was not measured. Whether Maven Central accepts the two new kinds
shows only in the first release of either.
