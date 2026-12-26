# The umbrella-jar checks report a listed module that has no folder (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-63-umbrella-missing-module-folder`.
- **Consequences:** [`../consequences.md`](../consequences.md), the file of the unit whose work this fix corrects, holds
  the follow-up it leaves, [#84][i84] ([section 7](../consequences.md#7-follow-ups-this-unit-leaves)), its known gaps
  and the statement that no longer holds ([section 8](../consequences.md#8-known-gaps)).

A section number below is one of the plan's.

## As built

- **The finding** ([section 3](plan.md#3-fix)). `UmbrellaJarScan.missingFolders` gives one line for each listed module
  that is no directory under the settings directory. `VerifyUmbrellaJar` holds the lines, sorted by module, in the
  computed input `folderFindings`, and `verifyJar` fails on them ahead of the scans' findings, so
  `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` both report them. `moduleSources`, `sources`, `javadoc` and
  the two reports are as they were, and the API dump is unchanged.
- **Why the lines are an input** ([section 3](plan.md#3-fix)). Gradle records the folders that the tree of `sourceFiles`
  enters, so removing the folder of an ordinary name runs the task again in any case. A name that the tree's include
  pattern cannot match, such as `./core`, is in no other input, and there the new one runs the check again. Under such a
  name the module's sources are still outside the inputs ([#84][i84]).
- **The tests** ([section 4](plan.md#4-regression-test)). In `build-publishing`: the two tests of
  `VerifyUmbrellaJarsComponentTest` and the one of `UmbrellaJarScanComponentTest` that the plan names; in
  `UmbrellaJarsIntegrationTest`, a listed `./gamma` removed between two builds, with `CheckSamples.UMBRELLA_BUILD`
  taking that module from the Gradle property `extraModule`; and the two tests of deviation 1.
  `UmbrellaJarScanDeterministicTest` is unchanged.
- **The version and the documents** ([section 3](plan.md#3-fix)). `gradle.properties` has the framework line at `1.0.1`
  and the markers line at `1.0.0`. With it go `README.md`, whose catalog coordinate reads `build-catalog:1.0.1` and
  whose account of the two checks says that a listed name with no folder fails both, and `CHANGELOG.md`, whose
  `## [1.0.1]` section records the fix under `### Fixed` beside the entries that stood under `[Unreleased]`.
  `settings.gradle.kts` still names the release `1.0.0`. `1.0.1` is the framework's first bug-fix release, and its
  number settles for it
  [the open question of the numbering](../../../23-self-hosting/consequences.md#7-follow-ups-this-unit-leaves). The
  roadmap [notes](../../../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies) when #73 and #37,
  of the same unit, share a release with it.

## Deviations

1. **Two tests the plan does not list** ([section 4](plan.md#4-regression-test)).
   - `modules with no folder get one line each, sorted by name`, in `VerifyUmbrellaJarsComponentTest`: two names with no
     folder, listed out of order around a sound one, give their lines by name. [Section 3](plan.md#3-fix) sorts the
     modules, and no listed test holds that order.
   - `a listed module with no folder is refused with the setting's name and its own`, in a new class of the gating set,
     `UmbrellaModuleFolderGatingTest`: the sources-jar check as the plugin registers it in an in-memory library, with no
     nested build, refuses a listed module with no folder though the jar holds all that the other module asks for. The
     component tests register a task and give it each input. This one takes the inputs as the plugin wires them, and
     stands in the set that runs before a commit.
2. **The inline documentation goes further than section 3 lists** ([section 3](plan.md#3-fix)). The KDoc of the class
   `UmbrellaJarsSettings` names both ways the checks fail, the sentence of `VerifyUmbrellaJar` on its cacheable result
   names the modules' folders among what must be unchanged, and a line comment at `folderFindings` says why the folders
   are an input.

## Acceptance

| Requirement ([section 1](plan.md#1-requirements)) | Outcome |
|---|---|
| 1. Both checks fail on a listed name that is no folder, whatever the jar holds, with one finding for each that names the setting and the folder | Met. `VerifyUmbrellaJarsComponentTest` for both tasks; `UmbrellaModuleFolderGatingTest` for the sources-jar check as registered; `UmbrellaJarsIntegrationTest` in a nested build |
| 2. A folder with no Kotlin source asks nothing and is no finding | Met. `UmbrellaJarScanComponentTest`, and the passing build of `UmbrellaJarsIntegrationTest` with the empty `gamma` |
| 3. A listed folder that goes between two builds runs the check again, however the setting writes its name | Met. `UmbrellaJarsIntegrationTest`: under the name `./gamma`, the build after the folder is deleted fails |
| 4. The other findings and the two reports stay as they are | Met. The scans are unchanged, and the checks' tests and `LibraryConventionsEndToEndTest` pass |

## Verification

Run on 2026-12-26.

| What ran | Result |
|---|---|
| `build-publishing`'s gating, component, deterministic and integration sets | 21, 116, 99 and 64 tests, all passing |
| `LibraryConventionsEndToEndTest` and `ReadmeSnippetsEndToEndTest`, of the e2e set of `acceptance-tests` | 22 tests, all passing |
| `ReleaseDocumentsGatingTest`, of the gating set of `build-logic`, at `1.0.1` | 3 tests, all passing |
| The new tests without the fix | 2 of the 6 tests `VerifyUmbrellaJarsComponentTest` then had and 1 of the 5 of `UmbrellaJarsIntegrationTest` failed |
| `dokkaGeneratePublicationHtml` | no warning |

[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
