# Issue #42 — the API docs job and a plugin version that no cache holds (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-42-api-docs-dokka-plugin-resolution`.
- **Consequences:** [`consequences.md`](consequences.md): the follow-ups (section 2), the outcome of the plan's
  assumptions (section 3) and the known gaps (section 4).

## As built

- **`gradle.properties`.** After the Dokka lines, a blank line, the six-line comment of
  [`plan.md`](plan.md#3-fix) section 3 item 1 and the two settings
  `systemProp.org.gradle.internal.repository.max.tentatives=5` and
  `systemProp.org.gradle.internal.repository.initial.backoff=2000`, word for word as the plan has them. The file has 38
  lines, nine more than before.
- **`RootBuildFilesGatingTest`.** The test of [`plan.md`](plan.md#4-regression-test) section 4 stands as written, after
  `gradle properties sets the build's switches` and with no new import; the class has 16 tests. The class KDoc's first
  sentence names Gradle's retries of a failing repository, as the plan has it, and the paragraph is wrapped at 120
  columns.
- **`CONTRIBUTING.md`.** The bullet of [`plan.md`](plan.md#3-fix) section 3 item 3 ends the list under **Continuous
  integration**.
- **`CHANGELOG.md`.** A `### Fixed` heading follows the `### Added` list under `## [Unreleased]`, with the entry of
  [`plan.md`](plan.md#3-fix) section 3 item 4.
- **Not changed:** `ci.yml`, `WorkflowsGatingTest`, the cache inputs, the repositories, the Dokka version and the
  README, as [`plan.md`](plan.md#3-fix) section 3 has it. Both version lines stay at `1.0.0-SNAPSHOT`.

## Acceptance

The requirements of [`plan.md`](plan.md#1-requirements) section 1, in their order.

| # | Requirement | As built |
|---|---|---|
| 1 | A plugin version no cache holds does not fail the job on a short fault | Met as far as a build can show it: the settings are in and reach the build, and a server that fails every request gets 5 requests from it ([Verification](#verification)). That the hosted job stops failing waits on the hosted runs that follow the change, the first known gap of [`consequences.md`](consequences.md#4-known-gaps). |
| 2 | The patience is the repository's: 5 tries from 2 seconds, 30 in all, in every build, and the answers Gradle never retries unchanged | Met: the committed file puts `5` and `2000` into the build, and a 503 got 5 requests 2, 4, 8 and 16 seconds apart; a 404 got one ([Verification](#verification)). |
| 3 | Nothing else moves | Met: the change is the four files of **As built** and the documents of this folder. |
| 4 | The settings are kept | Met: the new test asserts both values, fails on a `gradle.properties` without them and passes on the committed one ([Verification](#verification)). |
| 5 | The prose is current | Met: the bullet of `CONTRIBUTING.md` and the entry of `CHANGELOG.md`. |

## Deviations

1. **The change is committed as `fix:`, where the plan names `build:`** ([`plan.md`](plan.md#6-version-control)
   section 6, *One `build:` change*). The plan took R-150's rule (*When a version moves*) that a change no consumer of a
   published artifact would see takes a type that moves no version. The commit takes the type that R-143's table gives
   a small fix. No version line moves in it, both stay at `1.0.0-SNAPSHOT`, and no published artifact differs, so the
   tree is the planned one and the type is the only difference. R-150's table lists `fix:` among the types that bump a
   version.

Nothing else differs from the plan.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain, on a fresh Gradle daemon for
each command. The first five runs are of the committed tree exported to a scratch directory; the first compiled
`build-logic` and the others reused its output. The last two resolve a plugin from a local server that answers every
request with one status, in a small project of their own, with the two settings copied from the committed file. The
times are of the whole command.

| Run | Time | Outcome |
|---|---|---|
| `./gradlew :build-logic:gatingTest --tests "com.spartanlabs.testing.gating.buildlogic.RootBuildFilesGatingTest"` | 27 seconds | Passes: 16 tests, `gradle properties widens Gradle's retries of a failing repository` among them. |
| `./gradlew :build-logic:gatingTest` | 17 seconds | Passes: 48 tests in seven classes, 16 of them in `RootBuildFilesGatingTest` and 11 in `WorkflowsGatingTest`. |
| The first command, on the `gradle.properties` as it was before the change | 8 seconds | Fails: the new test alone, of the 16, at `RootBuildFilesGatingTest.kt:69` with `expected: <5> but was: <null>`. |
| `./gradlew help --no-configuration-cache`, with a line added to the copy's root script that prints the two system properties | 12 seconds | Prints `retries: 5 tries, first wait 2000 ms`. |
| The same, on the `gradle.properties` as it was before the change | 15 seconds | Prints `retries: null tries, first wait null ms`. |
| Plugin `org.jetbrains.dokka` 2.3.1 resolved from the server, which answers 503 | 35 seconds | Fails with `Plugin [id: 'org.jetbrains.dokka', version: '2.3.1'] was not found`, after 5 `HEAD` requests 2.0, 4.0, 8.0 and 16.0 seconds apart, 30.1 seconds from the first to the last. |
| The same, with the server answering 404 | 5 seconds | Fails with the same message, after one request. |

No test failed or was skipped, apart from the expected failure of the third run.

The plan's measurement of what the settings do to Gradle's retries ([`plan.md`](plan.md#4-regression-test) section 4)
was made with a first wait of 500 ms; the last two runs repeat it at the committed 2000 ms.
