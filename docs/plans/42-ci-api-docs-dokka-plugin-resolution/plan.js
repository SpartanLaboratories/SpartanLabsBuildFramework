/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 42,
  "slug": "42-ci-api-docs-dokka-plugin-resolution",
  "folder": "docs/plans/42-ci-api-docs-dokka-plugin-resolution",
  "kind": "issue",
  "title": "Ci api docs dokka plugin resolution",
  "issueTitle": "CI's API docs job fails to resolve the Dokka 2.3.1 plugin from Maven Central",
  "function": "Since Dokka moved from 2.3.0 to 2.3.1 (#8, PR #41), the `API docs (Dokka)` job has failed twice on its first attempt with `Plugin [id: 'org.jetbrains.dokka', version: '2.3.1'] was not found`, on runs whose restored caches held nothing of the new version. Gradle requests a plugin version no cache holds from Maven Central once, retries a failing request for 3 seconds at most, and reports any failure as not found. This fix sets Gradle's retries of a failing repository request in `gradle.properties` to 5 tries from 2 seconds, 30 seconds in all, keeps them with a gating test, and says in `CONTRIBUTING.md` and `CHANGELOG.md` what they cover; the workflow, the cache, the repositories and the Dokka version stay as they are. A fix to the repository's build settings that moves no version.",
  "status": "planned",
  "sized": "2026-12-20T16:12:30Z",
  "parent": null,
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "007976ccfb86a6c3effb5449ce22853572623de4",
    "date": "2026-12-15"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "slot": 10,
      "top": "Continuous integration",
      "status": "built",
      "board": null
    },
    {
      "slug": "repository-build",
      "name": "Repository build",
      "slot": 1,
      "top": "Repository build",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-20T16:50:00Z",
    "updated": "2026-12-20T17:15:15Z",
    "detail": "Document: 7 of 7 stages done; every stage done.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [],
    "remediation": {
      "pass": 1,
      "route": "on-the-spot"
    },
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-20T17:15:15Z",
      "note": "7 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-20T16:12:30Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-20T16:12:30Z",
          "ended": "2026-12-20T16:43:00Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-20T16:12:30Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-20T16:12:30Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-20T16:43:00Z",
          "ended": "2026-12-20T16:47:00Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-20T16:43:00Z"
          },
          "detail": "The fix widens Gradle's retries of a failing plugin repository request, and the stale-cache reading is not adopted."
        }
      ],
      "qa": [
        {
          "since": "2026-12-20T16:47:00Z",
          "ended": "2026-12-20T16:48:30Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T16:47:00Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T16:48:30Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "One minor code finding: the class KDoc of `RootBuildFilesGatingTest`, which gained Gradle's retries of a failing repository among the subjects of `gradle.properties`, was re-wrapped. Fixed on the spot; the gating test ran again green, 16 of 16."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-20T16:48:30Z",
          "ended": "2026-12-20T16:50:00Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T16:48:30Z",
            "note": "Quality Review 1: changes-requested"
          },
          "detail": "Quality Review 1: changes requested, 1 finding (1 minor; 1 code); minor fixes on the spot, then the Document step with no additional review.",
          "remediation": {
            "pass": 1,
            "route": "on-the-spot"
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T16:48:30Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "One minor code finding: the class KDoc of `RootBuildFilesGatingTest`, which gained Gradle's retries of a failing repository among the subjects of `gradle.properties`, was re-wrapped. Fixed on the spot; the gating test ran again green, 16 of 16."
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-20",
        "at": "2026-12-20T16:48:30Z",
        "findings": {
          "documentation": 0,
          "test": 0,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "One minor code finding: the class KDoc of `RootBuildFilesGatingTest`, which gained Gradle's retries of a failing repository among the subjects of `gradle.properties`, was re-wrapped. Fixed on the spot; the gating test ran again green, 16 of 16."
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-20T16:50:00Z",
          "finished": "2026-12-20T17:08:51Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "finished": "2026-12-20T17:08:51Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-20T17:08:51Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "finished": "2026-12-20T17:08:51Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-20T17:08:51Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-20T17:08:51Z",
          "finished": "2026-12-20T17:12:28Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-20T17:12:28Z",
          "finished": "2026-12-20T17:15:15Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "no research step: the gaps from plan.md §2 and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "no architecture: the options from plan.md §2 and §3"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-20",
      "ref": "plan.md"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: changes requested, 1 finding (1 minor; 1 code)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "retry-settings",
      "group": "Code",
      "name": "Gradle's retries of a failing repository request",
      "system": "repository-build",
      "where": "gradle.properties",
      "gap": {
        "kind": "bug",
        "summary": "A short fault of Maven Central fails the API docs job when it needs a plugin version no cache holds. While the root build configures, Gradle requests the Dokka plugin's marker from Maven Central, the one plugin repository the settings name; it retries a failing request only for answers it holds transient, 3 tries with waits of 1 and 2 seconds, and reports every failure as `Plugin [id: ...] was not found` with no cause. `gradle.properties` leaves both numbers at Gradle's defaults, so a fault that outlasts 3 seconds is final.",
        "evidence": [
          "`build.gradle.kts:5-11` — the root `plugins` block, `alias(libs.plugins.dokka)`",
          "`settings.gradle.kts:5-8` — `pluginManagement` with `mavenCentral()` alone",
          "`gradle.properties:1-29` — no retry setting: Gradle's defaults",
          "runs 49538282225 (PR #41, first attempt) and 49540466173 (push to main), 2026-12-15 — the docs job failed in 15 s and 17 s; the second attempt of the first passed",
          "Gradle 9.7.1 `ArtifactRepositoriesPluginResolver.java:179-187` and `ErrorHandlingModuleComponentRepository.java:130`, `:264-269` — any failure reported as not found; retries for transient answers only"
        ],
        "source": "plan.md §2",
        "link": "plan.md#2-root-cause"
      },
      "asBuilt": {
        "state": "pending"
      },
      "options": [
        {
          "id": "widen-retries",
          "name": "Widen Gradle's retries of a failing repository request in `gradle.properties`",
          "verdict": "accepted",
          "summary": "Two system properties: 5 tries, the first wait 2 seconds and each next twice the last (2, 4, 8 and 16 seconds, 30 in all), for every Gradle build of the repository. The answers Gradle never retries are not changed.",
          "why": "The repository controls how long a failing request is retried, and that was 3 seconds. Measured on Gradle 9.7.1 against a local server: a 503 and a 429 got 5 requests with the settings, 3 without; a 403 and a 404 got one either way.",
          "source": "plan.md §3, §4",
          "link": "plan.md#3-fix"
        },
        {
          "id": "plugin-portal",
          "name": "Name the Gradle Plugin Portal as a second plugin repository",
          "verdict": "declined",
          "why": "The root build resolves from Maven Central alone, and `RootBuildFilesGatingTest` requires that the Gradle Plugin Portal stay unnamed.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`gradle.properties` sets `systemProp.org.gradle.internal.repository.max.tentatives` to 5 and `systemProp.org.gradle.internal.repository.initial.backoff` to 2000: 5 tries, with waits of 2, 4, 8 and 16 seconds.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`gradle.properties`. After the Dokka lines (line 29), a blank line and:",
              "hash": "1bd580cac42b"
            }
          },
          {
            "text": "A comment above them says which answers they cover, that 401, 403, 404, an unknown host and a TLS error are never retried, and that both names are Gradle's internal ones, to be checked when the wrapper moves.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`gradle.properties`. After the Dokka lines (line 29), a blank line and:",
              "hash": "1bd580cac42b"
            }
          },
          {
            "text": "They reach every Gradle build of the repository, the three CI jobs and a developer's machine alike.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A plugin version no cache holds does not fail the job on a short fault. A hosted job that requests the marker of a plugin version for the first time, as the Dokka bump did, does not fail because Maven Central's first answers were a failure that Gradle retries (a server error, a request timeout, \"too many requests\", a dropped connection) and that clears within 30 seconds. · The patience is the repository's. Gradle retries a failing repository request 5 times, the first wait being 2 seconds and each next wait twice the last (2, 4, 8 and 16 seconds, 30 in all), in every Gradle build of this …",
              "hash": "a71b970fa023"
            }
          }
        ],
        "defense": "A fix to the repository's build settings. A build needs one request for a plugin version no cache holds, and Gradle gave up on it after 3 seconds; widening the patience covers the answers Gradle retries without touching the workflow, the cache or the repositories.",
        "steps": [
          {
            "id": "3.1",
            "what": "Add the two settings with their comment after the Dokka lines of `gradle.properties`.",
            "files": [
              "gradle.properties"
            ],
            "check": "the gating test of §4",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`, a new test of both values"
        ],
        "risks": [
          "Coverage: only the answers Gradle retries are covered, and the kind of the two failed requests is on no log",
          "A pass proves little: the fault is intermittent, and the second attempt on the same commit passed without the settings",
          "Both names are internal to Gradle and undocumented: a new wrapper can rename or drop them while the test still passes",
          "A request that keeps failing takes up to 30 seconds to fail instead of 3, once per build"
        ],
        "source": "plan.md §3 item 1, §5",
        "link": "plan.md#3-fix"
      }
    },
    {
      "id": "retry-test",
      "group": "Tests",
      "name": "Gating test of the retry settings",
      "system": "repository-build",
      "where": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
      "gap": {
        "kind": "missing",
        "summary": "No test keeps a retry setting in `gradle.properties`. `RootBuildFilesGatingTest` checks the file's group, version lines and build switches, and nothing in it names Gradle's retries of a failing repository.",
        "evidence": [
          "`RootBuildFilesGatingTest.kt:24` — the class KDoc's subjects of `gradle.properties`",
          "`RootBuildFilesGatingTest.kt:42-72` — the region `gradle.properties and the wrapper`, with `gradle properties sets the build's switches` at `:55`"
        ],
        "source": "plan.md §4",
        "link": "plan.md#4-regression-test"
      },
      "asBuilt": {
        "state": "pending"
      },
      "options": [
        {
          "id": "gating-test",
          "name": "A gating test in `RootBuildFilesGatingTest` that reads both values",
          "verdict": "accepted",
          "summary": "`gradle properties widens Gradle's retries of a failing repository` asserts `5` and `2000`; it fails today, the file holding neither key, and holds once the settings are in.",
          "source": "plan.md §4",
          "link": "plan.md#4-regression-test"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`RootBuildFilesGatingTest` gains `gradle properties widens Gradle's retries of a failing repository`, which asserts both values.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set, package, path: gating, `com.spartanlabs.testing.gating.buildlogic`, `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt`.",
              "hash": "216bcfc67c42"
            }
          },
          {
            "text": "The class KDoc's first sentence names Gradle's retries of a failing repository among the subjects of `gradle.properties`.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`gradle.properties`. After the Dokka lines (line 29), a blank line and:",
              "hash": "1bd580cac42b"
            }
          }
        ],
        "defense": "The settings are kept by the test that already holds the root files' other settings. A test cannot make Maven Central fail, so what the settings do was measured instead.",
        "steps": [
          {
            "id": "3.2",
            "what": "Add the test after `gradle properties sets the build's switches`, and the new subject to the class KDoc.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest --tests \"com.spartanlabs.testing.gating.buildlogic.RootBuildFilesGatingTest\"`",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`"
        ],
        "risks": [
          "The test still passes when a new wrapper stops reading the names: the measurement of §4 is repeated at a wrapper change"
        ],
        "source": "plan.md §3 item 2, §4",
        "link": "plan.md#4-regression-test"
      }
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "The contributor guide's Continuous integration section",
      "system": "continuous-integration",
      "where": "CONTRIBUTING.md, Continuous integration",
      "gap": {
        "kind": "missing",
        "summary": "The contributor guide does not say what a plugin reported not found on a hosted run can mean. Its Continuous integration section describes the three jobs, their names, their pins and their reports, and nothing of a failed request for a plugin's marker, which Gradle reports as `Plugin [id: ...] was not found` whatever the cause.",
        "evidence": [
          "`CONTRIBUTING.md:40-59` — the Continuous integration section"
        ],
        "source": "plan.md §1, requirement 5",
        "link": "plan.md#1-requirements"
      },
      "asBuilt": {
        "state": "pending"
      },
      "options": [
        {
          "id": "ci-bullet",
          "name": "One bullet ending the list under Continuous integration",
          "verdict": "accepted",
          "summary": "It says that Gradle reports any failed request for a plugin's marker as not found and hides the cause, that `gradle.properties` retries for up to 30 seconds, and what to do when the message still comes.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "readme",
          "name": "Describe it in the README too",
          "verdict": "declined",
          "why": "No command, module or build step changes, which is what the README describes.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A bullet ends the Continuous integration list: `Plugin [id: ...] was not found` on a hosted run is not always a missing plugin, the settings retry for up to 30 seconds, and a message that still comes means checking Maven Central, then one re-run.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`gradle.properties`. After the Dokka lines (line 29), a blank line and:",
              "hash": "1bd580cac42b"
            }
          }
        ],
        "defense": "A contributor who meets the message learns, in the section that describes the jobs, what it can hide and what to do.",
        "steps": [
          {
            "id": "3.3",
            "what": "Add the bullet at the end of the list under Continuous integration.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3 item 3",
        "link": "plan.md#3-fix"
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the fix",
      "system": "continuous-integration",
      "where": "CHANGELOG.md, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog has no entry for the docs job's failure. `## [Unreleased]` holds an `### Added` section only.",
        "evidence": [
          "`CHANGELOG.md:9-11` — `## [Unreleased]` and its one heading, `### Added`"
        ],
        "source": "plan.md §1, requirement 5",
        "link": "plan.md#1-requirements"
      },
      "asBuilt": {
        "state": "pending"
      },
      "options": [
        {
          "id": "fixed-entry",
          "name": "A `### Fixed` entry under `## [Unreleased]`",
          "verdict": "accepted",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A `### Fixed` heading follows `### Added` under `## [Unreleased]`, its entry saying that the docs job no longer fails on a short fault of Maven Central and what `gradle.properties` now sets.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`gradle.properties`. After the Dokka lines (line 29), a blank line and:",
              "hash": "1bd580cac42b"
            }
          }
        ],
        "defense": "The changelog records what lands on the default branch; no version moves, so the entry stays under Unreleased.",
        "steps": [
          {
            "id": "3.4",
            "what": "Add the `### Fixed` heading and its entry under `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3 item 4",
        "link": "plan.md#3-fix"
      }
    },
    {
      "id": "workflow-retry",
      "group": "Left for later",
      "name": "A retry of the workflow's Gradle step",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml",
      "gap": {
        "kind": "risk",
        "summary": "A docs job whose request still fails is recovered only by a re-run. The `docs` job runs one `./gradlew` command with no retry of its own, and `WorkflowsGatingTest` allows one `./gradlew` command per job and no `continue-on-error`.",
        "evidence": [
          "`.github/workflows/ci.yml:52-65` — the `docs` job and its one Gradle step"
        ],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "pending"
      },
      "options": [
        {
          "id": "leave-workflow",
          "name": "Leave `ci.yml` and `WorkflowsGatingTest` as they are",
          "verdict": "accepted",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "retry-step",
          "name": "Retry the docs job's Gradle step in the workflow",
          "verdict": "declined",
          "why": "A retry of the Gradle step would re-run a build that fails for a real reason, and `WorkflowsGatingTest` allows one `./gradlew` command per job and no `continue-on-error`.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Not changed: `ci.yml` and `WorkflowsGatingTest`; a job whose request still fails is re-run by hand, as before.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`gradle.properties`. After the Dokka lines (line 29), a blank line and:",
              "hash": "1bd580cac42b"
            }
          }
        ],
        "defense": "The retry belongs to the request that fails, not to the whole build.",
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      }
    },
    {
      "id": "cache-inputs",
      "group": "Left for later",
      "name": "The Gradle cache the jobs restore",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml",
      "gap": {
        "kind": "risk",
        "summary": "A cache restored from before the version bump was a suspected cause. The docs job's failed and passed attempts restored the same entry, written on `main` while Dokka was 2.3.0, which held nothing about 2.3.1: neither its marker nor a record of its absence.",
        "evidence": [
          "`.github/workflows/ci.yml:64` — `setup-gradle` with its default caching",
          "`plan.md` §2 — the docs job's five runs, their runners, caches and results"
        ],
        "source": "plan.md §2",
        "link": "plan.md#2-root-cause"
      },
      "asBuilt": {
        "state": "pending"
      },
      "options": [
        {
          "id": "leave-cache",
          "name": "Leave the cache inputs, the repositories and the Dokka version as they are",
          "verdict": "accepted",
          "source": "plan.md §2, §3",
          "link": "plan.md#2-root-cause"
        },
        {
          "id": "refresh-cache",
          "name": "Key the cache on `gradle/libs.versions.toml`, clean it, or build with `--refresh-dependencies`",
          "verdict": "declined",
          "why": "No restored entry held anything about 2.3.1, so none of these would have changed these runs; and a cold cache turns every dependency into a request, which is the thing that fails.",
          "source": "plan.md §2",
          "link": "plan.md#2-root-cause"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The stale-cache reading is not adopted: the entries the failed and passed attempts restored held nothing about 2.3.1.",
            "ref": "plan.md#2-root-cause",
            "excerpt": {
              "ref": "plan.md#2-root-cause",
              "heading": "2. Root cause",
              "paragraph": "Where it fails. `build.gradle.kts:5-11`, the root project's `plugins { ... alias(libs.plugins.dokka) }`. While it configures the build, before any task runs, Gradle requests the marker `org.jetbrains.dokka:org.jetbrains.dokka.gradle.plugin:2.3.1` from the one plugin repository that `settings.gradle.kts:5-8` names, `mavenCentral()`. A marker that a restored cache holds costs no request, so the request is made on the first build of a plugin version, as in a version bump.",
              "hash": "3c93ca1e804d"
            }
          },
          {
            "text": "Not changed: the cache inputs, the repositories (Maven Central alone) and the Dokka version.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A plugin version no cache holds does not fail the job on a short fault. A hosted job that requests the marker of a plugin version for the first time, as the Dokka bump did, does not fail because Maven Central's first answers were a failure that Gradle retries (a server error, a request timeout, \"too many requests\", a dropped connection) and that clears within 30 seconds. · The patience is the repository's. Gradle retries a failing repository request 5 times, the first wait being 2 seconds and each next wait twice the last (2, 4, 8 and 16 seconds, 30 in all), in every Gradle build of this …",
              "hash": "a71b970fa023"
            }
          }
        ],
        "defense": "The runs show the cache was not the cause: the same entry was restored by an attempt that failed and one that passed.",
        "source": "plan.md §2, §3",
        "link": "plan.md#2-root-cause"
      }
    },
    {
      "id": "failure-answer",
      "group": "Left for later",
      "name": "Recording what Maven Central answered",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml",
      "gap": {
        "kind": "risk",
        "summary": "What Maven Central answered the two failed requests is on no log. Gradle keeps the cause out of its message, even with `--stacktrace`, and the job records nothing else of the request, so whether a retry covers the fault cannot be shown.",
        "evidence": [
          "`plan.md` §2 — the failed jobs ran with `--stacktrace` and show no cause",
          "`consequences.md` §3 — the cause of the two failed requests is not established"
        ],
        "source": "plan.md §5, risk 1",
        "link": "plan.md#5-risks"
      },
      "asBuilt": {
        "state": "pending"
      },
      "options": [
        {
          "id": "later-change",
          "name": "Record the answer in a later change, should the message come again",
          "verdict": "accepted",
          "summary": "A step on failure that asks Maven Central for the marker from the same runner and prints the status line and the CDN's headers, with `WorkflowsGatingTest` taught that step in the same change.",
          "source": "consequences.md §2",
          "link": "consequences.md#2-follow-ups"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Not recorded in this change: should the message come again after it, the next change records what Maven Central answered.",
            "ref": "plan.md#5-risks",
            "excerpt": {
              "ref": "plan.md#5-risks",
              "heading": "5. Risks",
              "paragraph": "Coverage. The settings help only with answers Gradle retries. The kind of the two failed requests is on no log, so it is an assumption that they were of a kind it retries: had they been a 403, a 404, an unknown host or a TLS error, a job can still fail on its first try and the re-run is the recovery, as before. `consequences.md` holds the step that would record the kind. · A pass proves little. The fault is intermittent: the second attempt on the same commit passed without the settings. A pass of the pull request's own run does not show that the settings work; only the runs that follow it, …",
              "hash": "22afd53c6e2d"
            }
          }
        ],
        "defense": "A message that comes again with the retries in place says the retries were not what was missing; only then is the answer worth a step of its own.",
        "source": "plan.md §5, consequences.md §2",
        "link": "plan.md#5-risks"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "No published artifact changes and no version moves. Every Gradle build of the repository retries a failing repository request for up to 30 seconds where it retried for 3: a build that finds what it needs is unaffected, and one whose repository keeps failing waits longer, once. Whether the change covers the two failures is not established, as what Maven Central answered is on no log.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "a `build:` change; no module's output differs"
    },
    "none": null,
    "downstream": [
      {
        "who": "This repository's Gradle builds: the three CI jobs and a developer's machine",
        "kind": "system",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "A request that keeps failing waits up to 30 seconds before it fails, once per build, where it waited 3; the answers Gradle never retries are unchanged.",
        "link": "consequences.md#1-what-the-change-touches"
      },
      {
        "who": "The `API docs (Dokka)` job",
        "kind": "system",
        "system": "continuous-integration",
        "effect": "behaviour",
        "summary": "A first request for a plugin version no cache holds no longer fails the job on a fault Gradle retries that clears within 30 seconds; `ci.yml` is unchanged.",
        "link": "consequences.md#1-what-the-change-touches"
      }
    ],
    "adaptation": [
      {
        "who": "Contributors and consumers",
        "need": "none",
        "summary": "Nothing to adopt: no command, module, artifact or build step changes.",
        "system": null,
        "link": "consequences.md#1-what-the-change-touches"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md"
  },
  "tests": {
    "updated": "2026-12-20T16:48:30Z",
    "added": [],
    "amended": [],
    "relevant": [
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-20T16:48:30Z"
        }
      }
    ]
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "Record Maven Central's answer if the message comes again",
      "note": "A step on failure in the failing job that asks for the marker from the same runner and prints the status line and the CDN's headers, with `WorkflowsGatingTest` taught that step in the same change."
    },
    {
      "name": "The flaky `BuildFeaturesIntegrationTest` case",
      "note": "The push to `main` (run 49540466173) also failed `Plugin tests (TestKit)`: one case of `BuildFeaturesIntegrationTest` at `BuildFeaturesIntegrationTest.kt:101`, which passed on the same code in the pull request's run. A defect of its own, outside this fix."
    },
    {
      "name": "Measure again at each wrapper change",
      "note": "Resolve a plugin from a local server that answers 503 and count the requests: 5 with the settings, 3 without; 3 with them in place means Gradle no longer reads their names."
    }
  ],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "8": "../1-jvm-build-framework/8-publishing-plugin/dashboard.html"
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
