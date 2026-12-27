# The JVM library plugin says why it fails under isolated projects (as built)

- **Plan:** [`plan.md`](plan.md).
- **Covers:** the interim half of [SpartanLaboratories/SpartanLabsBuildFramework#37][i37].
- **Branch:** `fix/issue-37-isolated-projects-root-library`.
- **Consequences:** [`../consequences.md`](../consequences.md), the file of the unit whose work this fix corrects, holds
  the follow-up it leaves, for [#19][i19] ([section 7](../consequences.md#7-follow-ups-this-unit-leaves)), and the known
  gap and the statement that no longer holds ([section 8](../consequences.md#8-known-gaps)).

A section number below is one of the plan's.

## As built

- **The failure** ([section 3](plan.md#3-fix)). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies
  the validator after its other plugins, in `applyValidator`. Where that fails, it throws what
  `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an
  `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's
  message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the
  feature nor the child projects. The API dump is unchanged.
- **The tests** ([section 4](plan.md#4-regression-test)). `BuildFeaturesIntegrationTest` has the two new tests of the
  plan, for a root library with a plain project below it and for `:core` above a plain `:core:extra`; the first also
  passes the same build without isolated projects and with the violations ignored. They show of the plugin itself what
  the plan's trial builds showed of a stand-in. `ValidatorFailureDeterministicTest` holds what the function gives, and
  two classes stand beside these (deviation 1).
- **The version and the documents** ([section 3](plan.md#3-fix)). No version line moves: the fix goes out with the
  framework's `1.0.1`, which Maven Central does not serve yet. With the change go `README.md`, whose bullet on the
  validator's limits says that with isolated projects the plugin fails in a project that has projects below it, and
  `CHANGELOG.md`, whose `## [1.0.1]` section records the fix under `### Fixed`.

## Deviations

1. **Two test classes the plan does not list** ([section 4](plan.md#4-regression-test)), so the change holds four,
   where [section 6](plan.md#6-version-control) has two.
   - `ValidatorFailureComponentTest`, of the component set, applies the plugin to an in-memory root project with a
     project below it, with build features given by hand and a stand-in for Gradle's refusal. It holds what `apply`
     throws, with no nested build: the violation with the message, and, with isolated projects off or for another
     failure of the validator, the failure with nothing of the plugin's added.
   - `RefusalsGatingTest`, of the gating set, calls `explainValidatorFailure` for a violation and checks that the
     message names the project. It holds the refusal in the set that runs before a commit.
2. **Two cases more in `ValidatorFailureDeterministicTest`** ([section 4](plan.md#4-regression-test)): a violation that
   is the failure itself, and one several causes deep, each get the message. [Section 3](plan.md#3-fix) asks for the
   failure or one of its causes, and these hold the two ends of that.
3. **The comments and KDoc go further than section 3 lists** ([section 3](plan.md#3-fix)).
   - The class's KDoc narrows "reads no setting while it is applied" to the settings of `spartanBuild`, since the plugin
     now reads a build feature when the validator fails, and says that another failure of the validator is thrown on as
     it is.
   - The function's KDoc says that it changes nothing and may be called from any thread.
   - Line comments say why the failure is explained where it is, why its causes are searched, and why the type is
     `GradleScriptException`.

## Acceptance

| Requirement ([section 1](plan.md#1-requirements)) | Outcome |
|---|---|
| 1. With isolated projects, the failure in a project with projects below it names the project, the reason and both ways out, with Gradle's failure as its cause | Met. The two integration tests, for the root project and for one below it; the function's and the plugin's cases in the deterministic and component sets |
| 2. Every build that passes today still passes | Met. The plugin changes only what is thrown once the validator has failed, and the root library's build passes without isolated projects and with the violations ignored |
| 3. Any other failure to apply the validator is thrown on as it is | Met. `ValidatorFailureDeterministicTest` (`assertSame`), and `ValidatorFailureComponentTest` with the duplicate configuration that two library projects below one another make |
| 4. The README states the limit, and `consequences.md` records it as a known gap | Met. The bullet on the validator's limits, and [section 8](../consequences.md#8-known-gaps) |

## Verification

Run on 2026-12-27 (UTC).

| What ran | Result |
|---|---|
| `build-jvm-library`'s gating, component, deterministic and integration sets | 7, 31, 40 and 24 tests, all passing |
| The two new integration tests without the fix | both failed, on the message |
| `dokkaGeneratePublicationHtml` | no warning |

[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
