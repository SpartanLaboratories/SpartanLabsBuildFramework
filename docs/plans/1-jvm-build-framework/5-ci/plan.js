/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 5,
  "slug": "5-ci",
  "folder": "docs/plans/1-jvm-build-framework/5-ci",
  "kind": "issue",
  "title": "Continuous integration",
  "issueTitle": "Continuous integration",
  "function": "Adds `.github/workflows/ci.yml`, the repository's continuous integration: three jobs on every push and pull request to `main`, the build (`./gradlew build`), the API documentation (`./gradlew dokkaGeneratePublicationHtml`) and the plugin tests (the test sets that start nested builds), whose commands name set-level tasks, never modules, so a later unit's module joins them with no edit to the workflow. Its actions are pinned by commit and it holds `contents: read` only. A gating test keeps the job names in agreement, and the ruleset on `main` that requires the three jobs is named as a repository setting to apply by hand. It settles the design's assumptions on one job for every nested-build set and on the API documentation job with no member module. Nothing is published, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-13T09:34:22Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-5-ci",
  "baseline": {
    "ref": "main",
    "sha": "753b9370250732a3316f1153dbadc8e8d2b3b354",
    "date": "2026-12-13"
  },
  "asBuilt": {
    "sha": "0bc78d2ca01f9e273f40d3cafd58a18ebfd3a7ce",
    "merge": "0bc78d2ca01f9e273f40d3cafd58a18ebfd3a7ce",
    "pr": 28,
    "date": "2026-12-13",
    "at": "2026-12-13T12:34:49Z",
    "commits": [
      {
        "sha": "39fa5b2",
        "at": "2026-12-13T09:54:29Z",
        "step": "research"
      },
      {
        "sha": "2c3b6f9",
        "at": "2026-12-13T10:15:35Z",
        "step": "research"
      },
      {
        "sha": "1b97c5d",
        "at": "2026-12-13T10:29:07Z",
        "step": "research"
      },
      {
        "sha": "f4cb719",
        "at": "2026-12-13T10:43:09Z",
        "step": "research"
      },
      {
        "sha": "abd84c3",
        "at": "2026-12-13T11:15:25Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "753b937",
        "merge": "0bc78d2",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 32,
        "add": 29648,
        "del": 12345,
        "byKind": {
          "tests": {
            "files": 2,
            "add": 179,
            "del": 5
          },
          "build": {
            "files": 3,
            "add": 117,
            "del": 5
          },
          "documents": {
            "files": 11,
            "add": 2905,
            "del": 4
          },
          "boards": {
            "files": 16,
            "add": 26447,
            "del": 12331
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 24,
          "add": 29311,
          "del": 12331,
          "kinds": {
            "documents": 2864,
            "boards": 38778
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 20,
              "add": 29250,
              "del": 12274,
              "kinds": {
                "documents": 2864,
                "boards": 38660
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 17,
                  "add": 28444,
                  "del": 12068,
                  "kinds": {
                    "documents": 2864,
                    "boards": 37648
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/5-ci/",
                      "files": 9,
                      "add": 17538,
                      "del": 0,
                      "kinds": {
                        "documents": 2858,
                        "boards": 14680
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/4-test-harness/",
                      "files": 3,
                      "add": 5086,
                      "del": 2401,
                      "kinds": {
                        "boards": 7487
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 61,
              "del": 57,
              "kinds": {
                "boards": 118
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 3,
          "add": 184,
          "del": 8,
          "kinds": {
            "tests": 184,
            "build": 8
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 2,
              "add": 179,
              "del": 5,
              "kinds": {
                "tests": 184
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 2,
                  "add": 179,
                  "del": 5,
                  "kinds": {
                    "tests": 184
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 2,
                      "add": 179,
                      "del": 5,
                      "kinds": {
                        "tests": 184
                      },
                      "system": "repository-build"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": ".github/",
          "files": 1,
          "add": 91,
          "del": 0,
          "kinds": {
            "build": 91
          },
          "system": "continuous-integration",
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 91,
              "del": 0,
              "kinds": {
                "build": 91
              },
              "system": "continuous-integration"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/dashboard.html",
          "add": 8645,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 2016,
          "del": 3231,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 1899,
          "del": 3218,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 1899,
          "del": 3218,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/plan.js",
          "add": 3019,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/plan.json",
          "add": 3016,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/dashboard.html",
          "add": 1696,
          "del": 801,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/plan.js",
          "add": 1695,
          "del": 800,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/plan.json",
          "add": 1695,
          "del": 800,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/plan.md",
          "add": 1323,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/research/nested-build-job.md",
          "add": 500,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/research/set-level-task-names.md",
          "add": 496,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 340,
          "del": 70,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 233,
          "del": 68,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 233,
          "del": 68,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/research/README.md",
          "add": 268,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/consequences.md",
          "add": 168,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
          "add": 162,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/final-implementation.md",
          "add": 103,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": ".github/workflows/ci.yml",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "continuous-integration"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 43,
          "del": 40,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 30,
          "del": 3,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build.gradle.kts",
          "add": 21,
          "del": 2,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "add": 17,
          "del": 5,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 7,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 7,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 5,
          "del": 3,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "CHANGELOG.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/architecture.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/consequences.md",
          "add": 2,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "slot": 10,
      "top": "Continuous integration",
      "status": "built",
      "board": "docs/dashboards/continuous-integration/index.html"
    },
    {
      "slug": "repository-build",
      "name": "Repository build",
      "slot": 1,
      "top": "Repository build",
      "status": "built",
      "board": "docs/dashboards/repository-build/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-13T12:43:32Z",
    "updated": "2026-12-13T12:43:32Z",
    "detail": "Landed in PR #28.",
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
    "current": [],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [
      {
        "id": "set-tasks",
        "name": "Root set tasks",
        "state": "done",
        "rows": [
          "set-task-names"
        ],
        "brief": "The root project has a task for each test set that starts nested builds, and a test ties the names to the enum.",
        "kind": "work",
        "steps": [
          {
            "id": "root-tasks",
            "name": "Register the three root tasks",
            "state": "done",
            "finished": "2026-12-13T11:23:44Z"
          },
          {
            "id": "root-test",
            "name": "Add the root-script test",
            "state": "done",
            "finished": "2026-12-13T11:24:16Z"
          }
        ],
        "ref": "plan.md#stage-set-tasks",
        "started": "2026-12-13T11:23:09Z",
        "finished": "2026-12-13T11:24:17Z",
        "report": "The root project has the tasks integrationTest, e2eTest and nonfunctionalTest, and a gating test compares their names with TestSet.nestedBuildTaskNames. The 35 gating tests of build-logic pass, ./gradlew e2eTest passes and prints its line, and a dry run of the three names selects the five expected tasks."
      },
      {
        "id": "workflow",
        "name": "Workflow",
        "state": "done",
        "rows": [
          "build-job",
          "docs-job",
          "plugin-tests-job",
          "runner-jdk",
          "workflow-hardening",
          "job-names-agreement"
        ],
        "brief": "The three jobs and their agreement test exist, and a changed workflow runs the gating tasks again.",
        "kind": "work",
        "steps": [
          {
            "id": "ci-yml",
            "name": "Write ci.yml",
            "state": "done",
            "finished": "2026-12-13T11:24:28Z"
          },
          {
            "id": "workflows-test",
            "name": "Write WorkflowsGatingTest",
            "state": "done",
            "finished": "2026-12-13T11:24:34Z"
          },
          {
            "id": "workflows-input",
            "name": "Declare the workflow folder as an input",
            "state": "done",
            "finished": "2026-12-13T11:24:47Z"
          }
        ],
        "ref": "plan.md#stage-workflow",
        "started": "2026-12-13T11:24:17Z",
        "finished": "2026-12-13T11:24:48Z",
        "report": "The workflow ci.yml has its three jobs, WorkflowsGatingTest checks it with nine tests, and the workflow folder is an input of build-logic's gatingTest and test. The 44 gating tests of build-logic pass. The workflow has not run on GitHub yet."
      },
      {
        "id": "prose",
        "name": "Prose",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, CONTRIBUTING and the CHANGELOG say what the unit adds.",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "Write the README's part",
            "state": "done",
            "finished": "2026-12-13T11:24:59Z"
          },
          {
            "id": "contributing",
            "name": "Write CONTRIBUTING's part",
            "state": "done",
            "finished": "2026-12-13T11:25:04Z"
          },
          {
            "id": "changelog",
            "name": "Write the CHANGELOG entry",
            "state": "done",
            "finished": "2026-12-13T11:25:10Z"
          }
        ],
        "ref": "plan.md#stage-prose",
        "started": "2026-12-13T11:24:48Z",
        "finished": "2026-12-13T11:25:11Z",
        "report": "The README and CONTRIBUTING each have a Continuous integration section, CONTRIBUTING says how to filter a test that starts nested builds, and the CHANGELOG has its entry under Unreleased. The link from the README to CONTRIBUTING resolves."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "build-job",
          "docs-job",
          "plugin-tests-job"
        ],
        "brief": "The three jobs' commands have been run on the machine and their outcomes recorded.",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "Run ./gradlew build",
            "state": "done",
            "finished": "2026-12-13T11:25:31Z"
          },
          {
            "id": "dokka",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml",
            "state": "done",
            "finished": "2026-12-13T11:25:44Z"
          },
          {
            "id": "plugin-tests",
            "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
            "state": "done",
            "finished": "2026-12-13T11:28:28Z"
          },
          {
            "id": "record",
            "name": "Record the outcomes",
            "state": "done",
            "finished": "2026-12-13T11:28:45Z"
          }
        ],
        "started": "2026-12-13T11:25:11Z",
        "finished": "2026-12-13T11:28:46Z",
        "report": "The three jobs' commands pass on Windows with the caches filled: the build in 10 seconds (111 tests of build-logic, 234 of test-harness), the API reference in 6 seconds when forced to run, and the nested-build sets in 1 minute 57 seconds (31 integration and 27 nonfunctional tests). The build prints one warning the repository already had, on how the JDK 21 toolchain was installed. Nothing has run on Linux or on a hosted runner.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 1,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "Test the number of Gradle commands and their options",
          "state": "done",
          "finished": "2026-12-13T11:38:28Z",
          "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
        },
        {
          "name": "Test the concurrency group",
          "state": "done",
          "finished": "2026-12-13T11:38:28Z",
          "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
        },
        {
          "name": "Show that each new test fails when its rule is broken",
          "state": "done",
          "finished": "2026-12-13T11:38:28Z",
          "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
        },
        {
          "name": "Update the as-built record",
          "state": "done",
          "finished": "2026-12-13T11:38:28Z",
          "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-13T12:43:32Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-13T09:34:22Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-13T09:34:22Z",
          "ended": "2026-12-13T09:51:20Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "sized",
            "at": "2026-12-13T09:34:22Z"
          },
          "detail": "The unit is checked against the code as it is now, with the repository's build and the test harness landed."
        }
      ],
      "research": [
        {
          "since": "2026-12-13T09:51:20Z",
          "ended": "2026-12-13T10:28:20Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-13T10:15:41Z"
          },
          "detail": "Research: verifying 2 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-13T09:51:20Z",
              "research": "2026-12-13T09:52:56Z",
              "verification": "2026-12-13T10:15:41Z",
              "complete": "2026-12-13T10:28:20Z"
            }
          },
          "questions": [
            {
              "question": "nested-build-job",
              "rows": [
                "plugin-tests-job",
                "runner-jdk"
              ],
              "findings": "research/nested-build-job.md",
              "state": "complete",
              "started": "2026-12-13T09:52:56Z",
              "returned": "2026-12-13T10:14:44Z"
            },
            {
              "question": "set-level-task-names",
              "rows": [
                "set-task-names"
              ],
              "findings": "research/set-level-task-names.md",
              "state": "complete",
              "started": "2026-12-13T09:52:56Z",
              "returned": "2026-12-13T10:14:45Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-13T10:28:20Z",
          "ended": "2026-12-13T11:21:58Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-13T11:19:18Z"
          },
          "detail": "The consequences are recorded: nothing published changes, every push and pull request to `main` starts the three jobs, the landed units' follow-ups on the workflow close, and the ruleset on `main` and a second measurement of the plugin-test job are left.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-13T10:28:20Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-13T10:28:20Z",
                "finished": "2026-12-13T10:53:03Z",
                "report": "The unit's scope holds against the code and the two landed units, and the research settles one plugin-test job with no cache of its downloads and a root task for each test set that starts nested builds."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-13T10:53:03Z",
                "finished": "2026-12-13T11:03:31Z",
                "report": "The plan is drafted with the whole change written out: the workflow of three jobs, the root tasks, the gating tests, the prose, the ruleset to apply and the split that replaces the plugin-test job if it is too slow."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-13T11:03:31Z",
                "finished": "2026-12-13T11:14:37Z",
                "report": "The plan holds: the check corrected the patch that splits the plugin-test job, why each job installs a JDK 21 and which later unit joins which job, and both patches apply to the branch as they are written.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-13T11:14:37Z",
                "finished": "2026-12-13T11:19:18Z",
                "report": "The consequences are recorded: nothing published changes, every push and pull request to `main` starts the three jobs, the landed units' follow-ups on the workflow close, and the ruleset on `main` and a second measurement of the plugin-test job are left."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-13T11:19:18Z",
                "finished": "2026-12-13T11:21:58Z",
                "report": "The plan is complete with no open question: three jobs, a root task for each set that starts nested builds, and a gating test that keeps the workflow and the build in agreement."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-13T11:21:58Z",
          "ended": "2026-12-13T11:23:09Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-13T11:21:58Z"
          },
          "detail": "The plan is complete with no open question: three jobs, a root task for each set that starts nested builds, and a gating test that keeps the workflow and the build in agreement.",
          "branch": "feat/issue-5-ci"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-13T11:23:09Z",
          "ended": "2026-12-13T11:29:14Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T11:28:46Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The three jobs' commands pass on Windows with the caches filled: the build in 10 seconds (111 tests of build-logic, 234 of test-harness), the API reference in 6 seconds when forced to run, and the nested-build sets in 1 minute 57 seconds (31 integration and 27 nonfunctional tests). The build prints one warning the repository already had, on how the JDK 21 toolchain was installed. Nothing has run on Linux or on a hosted runner.",
          "stages": [
            {
              "id": "set-tasks",
              "name": "Root set tasks",
              "state": "done",
              "rows": [
                "set-task-names"
              ],
              "brief": "The root project has a task for each test set that starts nested builds, and a test ties the names to the enum.",
              "kind": "work",
              "steps": [
                {
                  "id": "root-tasks",
                  "name": "Register the three root tasks",
                  "state": "done",
                  "finished": "2026-12-13T11:23:44Z"
                },
                {
                  "id": "root-test",
                  "name": "Add the root-script test",
                  "state": "done",
                  "finished": "2026-12-13T11:24:16Z"
                }
              ],
              "ref": "plan.md#stage-set-tasks",
              "started": "2026-12-13T11:23:09Z",
              "finished": "2026-12-13T11:24:17Z",
              "report": "The root project has the tasks integrationTest, e2eTest and nonfunctionalTest, and a gating test compares their names with TestSet.nestedBuildTaskNames. The 35 gating tests of build-logic pass, ./gradlew e2eTest passes and prints its line, and a dry run of the three names selects the five expected tasks."
            },
            {
              "id": "workflow",
              "name": "Workflow",
              "state": "done",
              "rows": [
                "build-job",
                "docs-job",
                "plugin-tests-job",
                "runner-jdk",
                "workflow-hardening",
                "job-names-agreement"
              ],
              "brief": "The three jobs and their agreement test exist, and a changed workflow runs the gating tasks again.",
              "kind": "work",
              "steps": [
                {
                  "id": "ci-yml",
                  "name": "Write ci.yml",
                  "state": "done",
                  "finished": "2026-12-13T11:24:28Z"
                },
                {
                  "id": "workflows-test",
                  "name": "Write WorkflowsGatingTest",
                  "state": "done",
                  "finished": "2026-12-13T11:24:34Z"
                },
                {
                  "id": "workflows-input",
                  "name": "Declare the workflow folder as an input",
                  "state": "done",
                  "finished": "2026-12-13T11:24:47Z"
                }
              ],
              "ref": "plan.md#stage-workflow",
              "started": "2026-12-13T11:24:17Z",
              "finished": "2026-12-13T11:24:48Z",
              "report": "The workflow ci.yml has its three jobs, WorkflowsGatingTest checks it with nine tests, and the workflow folder is an input of build-logic's gatingTest and test. The 44 gating tests of build-logic pass. The workflow has not run on GitHub yet."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, CONTRIBUTING and the CHANGELOG say what the unit adds.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-13T11:24:59Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-13T11:25:04Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-13T11:25:10Z"
                }
              ],
              "ref": "plan.md#stage-prose",
              "started": "2026-12-13T11:24:48Z",
              "finished": "2026-12-13T11:25:11Z",
              "report": "The README and CONTRIBUTING each have a Continuous integration section, CONTRIBUTING says how to filter a test that starts nested builds, and the CHANGELOG has its entry under Unreleased. The link from the README to CONTRIBUTING resolves."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "build-job",
                "docs-job",
                "plugin-tests-job"
              ],
              "brief": "The three jobs' commands have been run on the machine and their outcomes recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-13T11:25:31Z"
                },
                {
                  "id": "dokka",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml",
                  "state": "done",
                  "finished": "2026-12-13T11:25:44Z"
                },
                {
                  "id": "plugin-tests",
                  "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
                  "state": "done",
                  "finished": "2026-12-13T11:28:28Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes",
                  "state": "done",
                  "finished": "2026-12-13T11:28:45Z"
                }
              ],
              "started": "2026-12-13T11:25:11Z",
              "finished": "2026-12-13T11:28:46Z",
              "report": "The three jobs' commands pass on Windows with the caches filled: the build in 10 seconds (111 tests of build-logic, 234 of test-harness), the API reference in 6 seconds when forced to run, and the nested-build sets in 1 minute 57 seconds (31 integration and 27 nonfunctional tests). The build prints one warning the repository already had, on how the JDK 21 toolchain was installed. Nothing has run on Linux or on a hosted runner.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-13T11:29:14Z",
          "ended": "2026-12-13T11:36:35Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T11:29:14Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T11:36:35Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/ca070e8d/tests/index.html",
              "note": "Two minor findings, both in the workflow's gating test, `WorkflowsGatingTest`: a Gradle command added to the workflow would go unnoticed, which bears on the agreement of the job names, and the concurrency group is not checked, which bears on the workflow's hardening. The workflow itself has no finding. Both are to be fixed on the spot, with no further Quality Review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-13T11:36:35Z",
          "ended": "2026-12-13T11:38:53Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T11:38:28Z",
            "note": "workflow"
          },
          "detail": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass.",
          "remediation": {
            "pass": 1,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Test the number of Gradle commands and their options",
                "state": "done",
                "finished": "2026-12-13T11:38:28Z",
                "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
              },
              {
                "name": "Test the concurrency group",
                "state": "done",
                "finished": "2026-12-13T11:38:28Z",
                "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
              },
              {
                "name": "Show that each new test fails when its rule is broken",
                "state": "done",
                "finished": "2026-12-13T11:38:28Z",
                "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
              },
              {
                "name": "Update the as-built record",
                "state": "done",
                "finished": "2026-12-13T11:38:28Z",
                "report": "WorkflowsGatingTest has two more tests: one holds ci.yml to three Gradle commands whose only options are --stacktrace and --continue, the other to the concurrency group that lets only a newer push to a pull request cancel a run. Each fails when its rule is broken. The workflow is unchanged, and the 46 gating tests of build-logic pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T11:36:35Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/ca070e8d/tests/index.html",
              "note": "Two minor findings, both in the workflow's gating test, `WorkflowsGatingTest`: a Gradle command added to the workflow would go unnoticed, which bears on the agreement of the job names, and the concurrency group is not checked, which bears on the workflow's hardening. The workflow itself has no finding. Both are to be fixed on the spot, with no further Quality Review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-13T11:38:53Z",
          "ended": "2026-12-13T12:27:58Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-13T12:24:31Z",
            "note": "7 of 7 tasks done"
          },
          "detail": "Document: 7 of 7 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-13T11:38:53Z",
                "finished": "2026-12-13T11:51:35Z",
                "report": "The documentation check found gaps in comments alone; the API reference has none."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-13T11:51:35Z",
                "finished": "2026-12-13T12:02:15Z",
                "report": "The comments are reconciled and the API reference builds with no warning; the plan is reconciled next."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-13T12:02:15Z",
                "report": "The comments are reconciled and the API reference builds with no warning; the plan is reconciled next."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T12:02:15Z",
                "finished": "2026-12-13T12:15:33Z",
                "report": "The plan documents match the build; the README and the CHANGELOG already say what was built."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-13T12:15:33Z",
                "report": "The plan documents match the build; the README and the CHANGELOG already say what was built."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T12:15:33Z",
                "finished": "2026-12-13T12:21:06Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T12:21:06Z",
                "finished": "2026-12-13T12:24:31Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-13T12:27:58Z",
          "ended": "2026-12-13T12:28:40Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-13T12:27:58Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-13T12:28:40Z",
          "ended": "2026-12-13T12:43:32Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-13T12:35:35Z"
          },
          "detail": "Landed in PR #28."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-13",
        "at": "2026-12-13T11:36:35Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 2,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/5-ci/ca070e8d/tests/index.html",
        "note": "Two minor findings, both in the workflow's gating test, `WorkflowsGatingTest`: a Gradle command added to the workflow would go unnoticed, which bears on the agreement of the job names, and the concurrency group is not checked, which bears on the workflow's hardening. The workflow itself has no finding. Both are to be fixed on the spot, with no further Quality Review."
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
          "started": "2026-12-13T11:38:53Z",
          "finished": "2026-12-13T11:51:35Z",
          "report": "The documentation check found gaps in comments alone; the API reference has none."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-13T11:51:35Z",
          "finished": "2026-12-13T12:02:15Z",
          "report": "The comments are reconciled and the API reference builds with no warning; the plan is reconciled next."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-13T12:02:15Z",
          "report": "The comments are reconciled and the API reference builds with no warning; the plan is reconciled next."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-13T12:02:15Z",
          "finished": "2026-12-13T12:15:33Z",
          "report": "The plan documents match the build; the README and the CHANGELOG already say what was built."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-13T12:15:33Z",
          "report": "The plan documents match the build; the README and the CHANGELOG already say what was built."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-13T12:15:33Z",
          "finished": "2026-12-13T12:21:06Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-13T12:21:06Z",
          "finished": "2026-12-13T12:24:31Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-13",
      "ref": "../architecture.md#610-continuous-integration-githubworkflowsciyml",
      "note": "The parent's design of the CI system and its verified research on testing the plugins, checked against the code at the baseline: the build, the API documentation task and the five declared test sets exist, and the repository has no `.github/` folder. The two landed units hand this one the task names, the runner's JDK 21 and the cold TestKit home."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit third in the landing order, after the repository's own build and the test harness, with the three jobs of its section 6.10 and the two assumptions it settles, one job for every nested-build set and the API documentation job with no member module."
    },
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-13",
      "ref": "research/README.md#verification-results",
      "note": "This unit's own research, on how the nested-build sets run on a hosted runner and how a set's task name stands at the root before a module declares the set: one job with no cache of the TestKit home runs every nested-build set, estimated at 3.5 to 11 minutes from a comparable suite's hosted runs, and the root build script registers one task per nested-build set so every set's name is valid. Every claim the recommendations rest on was opened again at its source and held; the hosted image and `gradle/actions` had moved since the earlier finding. Every other point stands on the parent's research."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-13",
      "ref": "plan.md",
      "note": "A plan in four stages, the root tasks, the workflow, the prose and a verification, with no open question: three jobs whose commands name sets, a root task for each set that starts nested builds, a gating test that keeps the workflow in agreement with the build, and the ruleset's body to apply by hand after the merge. The pull request's first run settles the plugin-test job's time and the API documentation job with no member module."
    },
    {
      "column": "considered",
      "label": "The plan's own options",
      "date": "2026-12-13",
      "ref": "research/README.md#summary",
      "note": "The plan adds to the parent's options what its research ruled out: a path filter, a concurrency group per branch, a read-only dependency cache, a limit summed from the task limits, four other ways to name a set at the root, the image's own JDK 21, `setup-gradle` v6, a tool that moves the pins, and a matrix over three operating systems."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-13",
      "ref": "PR #28",
      "note": "merged as 0bc78d2"
    }
  ],
  "trail": [
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research started: `nested-build-job`, `set-level-task-names`"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `nested-build-job`",
      "ref": "research/nested-build-job.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `set-level-task-names`",
      "ref": "research/set-level-task-names.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Verification started: 2 findings"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's scope holds against the code and the two landed units, and the research settles one plugin-test job with no cache of its downloads and a root task for each test set that starts nested builds."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted with the whole change written out: the workflow of three jobs, the root tasks, the gating tests, the prose, the ruleset to apply and the split that replaces the plugin-test job if it is too slow."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds: the check corrected the patch that splits the plugin-test job, why each job installs a JDK 21 and which later unit joins which job, and both patches apply to the branch as they are written."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are recorded: nothing published changes, every push and pull request to `main` starts the three jobs, the landed units' follow-ups on the workflow close, and the ruleset on `main` and a second measurement of the plugin-test job are left."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Branch `feat/issue-5-ci` cut; implementation starts at set-tasks"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "set-tasks done; workflow current: Workflow"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "workflow done; prose current: Prose"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "prose done; verification current: Verification"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Implementation done (4 stages); Quality Review next"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 1: changes requested, 2 findings (2 minor; 2 test)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction: workflow"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Landed in PR #28, merge 0bc78d2",
      "ref": "PR #28"
    }
  ],
  "rows": [
    {
      "id": "build-job",
      "group": "Code",
      "name": "The build job",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml",
      "gap": {
        "kind": "missing",
        "summary": "Nothing builds the repository on a push or a pull request to `main`. `./gradlew build` builds every module, runs `test-harness`'s gating, component and deterministic sets and, through the root `check`, `build-logic`'s tests, but only when someone runs it by hand.",
        "evidence": [
          "`build.gradle.kts:27-28` — the root `check` runs `build-logic`'s `check`",
          "`CONTRIBUTING.md:22` — `./gradlew build` builds every module and runs its checks",
          "#1's `architecture.md:541` — the build job, `./gradlew build`, one of the three required checks of `main`",
          "#1's `consequences.md:139` — the three required jobs, which every later unit takes"
        ],
        "source": "../architecture.md §6.10",
        "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
      },
      "options": [
        {
          "id": "root-build",
          "name": "`./gradlew build` at the root",
          "summary": "One job runs the root build, whose `check` also runs `build-logic`'s tests; its name becomes a required check of `main`.",
          "verdict": "accepted",
          "why": "The root build already reaches every module and the included `build-logic`, so the job needs no list of modules.",
          "source": "../architecture.md §6.10",
          "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
        },
        {
          "id": "path-filter",
          "name": "A path filter that skips documentation-only changes",
          "summary": "The workflow runs only when a change touches code or build files.",
          "verdict": "declined",
          "why": "A workflow a filter leaves out keeps its required checks pending, so a change the filter skipped could never merge once the ruleset is on.",
          "source": "research/README.md, the workflow and the ruleset",
          "link": "research/README.md#the-workflow-its-required-checks-and-the-ruleset"
        },
        {
          "id": "branch-concurrency-group",
          "name": "A concurrency group named after the branch",
          "summary": "One group per branch, so a newer run replaces an older one on `main` as on a pull request.",
          "verdict": "declined",
          "why": "In one group a newly queued run replaces a pending one, so a push to `main` could be dropped without running; the run's id gives every run outside a pull request a group of its own.",
          "source": "research/README.md, the workflow and the ruleset",
          "link": "research/README.md#the-workflow-its-required-checks-and-the-ruleset"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The job `Build (gradlew build)` runs `./gradlew build` on every push and pull request to `main`, and on demand.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "No path filter and no condition can leave a job out, since a filtered workflow keeps its required checks pending and a skipped job reports success.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "A newer push to a pull request cancels the run before it.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "Every push to `main` runs to its end.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "A failed build job uploads its reports, by paths that name no module.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          }
        ],
        "defense": "One workflow file and no code. The root build already reaches every module and `build-logic`, so one command covers what lands on `main`. The triggers carry no filter and the jobs no condition, because either would let a required check stay pending, or report success for a build that did not run.",
        "steps": [
          {
            "id": "ci-yml",
            "what": "Write `ci.yml` with the build job, its triggers, its concurrency group and the upload of its reports on failure.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`./gradlew :build-logic:gatingTest`: the names, triggers, conditions and commands tests pass",
            "link": "plan.md#61-githubworkflowsciyml"
          },
          {
            "id": "build",
            "what": "Run the job's command on the machine the work is done on and record its outcome.",
            "check": "`./gradlew build --warning-mode all` passes with no warning",
            "link": "plan.md#13-sequencing-and-follow-ups"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, new: the job names in order, the triggers with no filter, no condition but the uploads' `failure()`, no `continue-on-error`, and the build command naming `build` alone"
        ],
        "risks": [
          "A documentation-only change also runs the three jobs and waits for them, since a path filter would leave the required checks pending.",
          "The first hosted run is the suite's first run on Linux (the harness's operating-system branch, case-sensitive paths, line endings); a failure is fixed on the branch before the merge.",
          "The image under `ubuntu-latest` can move again and change the operating system under the suite; the label `ubuntu-26.04` is the remedy, at the price of editing it when that image retires."
        ],
        "source": "plan.md §5.1, §6.1, §9, §10",
        "link": "plan.md#51-the-workflow"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`ci.yml`'s job `Build (gradlew build)` was written to run `./gradlew build --stacktrace` on a push and a pull request to `main` and on `workflow_dispatch`; the command passed on the machine the work was done on.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The triggers were written with no path filter, and the file's only `if:` lines are `failure()` on the two upload steps.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The concurrency group was set to `ci-${{ github.event.pull_request.number || github.run_id }}` with `cancel-in-progress: true`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "A run outside a pull request takes its run's id as its group, so each push to `main` has a group of its own and runs to its end.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "On failure the job uploads `build-reports` from `build/reports/` and `*/build/reports/`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          }
        ],
        "changes": [
          {
            "what": "`./gradlew build --warning-mode all` printed one warning, where the plan's command table expects none.",
            "why": "Gradle's deprecation of a toolchain installed by auto-provisioning without toolchain repositories, raised while `:test-harness` is configured: it comes from the machine's JDK 21, a known gap of the repository's build, not from this change. Nothing was changed for it.",
            "when": "stage verification",
            "link": "../3-repository-build/consequences.md#8-known-gaps"
          }
        ]
      }
    },
    {
      "id": "docs-job",
      "group": "Code",
      "name": "The API documentation job",
      "where": ".github/workflows/ci.yml",
      "system": "continuous-integration",
      "gap": {
        "kind": "missing",
        "summary": "Nothing runs the API documentation on a push or a pull request, although the organization's documentation rule requires a job for it. `dokkaGeneratePublicationHtml` is off `check`, so `./gradlew build` never runs it, and the aggregate has no member module yet.",
        "evidence": [
          "`build.gradle.kts:27` — `dokkaGeneratePublicationHtml` is not on `check`",
          "`CONTRIBUTING.md:24` — the API reference, aggregated at the root, not part of `check`",
          "#1's `architecture.md:202` — A10: the root Dokka aggregate runs with no member module, else this unit lands after the base plugin",
          "#3's `consequences.md` §7, U3 — the aggregate passes with no member module and writes no page, so this unit can land before the base plugin"
        ],
        "source": "../architecture.md §6.10, §3 A10",
        "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
      },
      "options": [
        {
          "id": "dokka-job",
          "name": "A job of its own running `./gradlew dokkaGeneratePublicationHtml`",
          "summary": "The root aggregate's task, named at the root, a required check of `main` beside the build.",
          "verdict": "accepted",
          "why": "The documentation rule requires the job, and the task is not on `check`, so the build job does not cover it.",
          "source": "../architecture.md §6.10",
          "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
        },
        {
          "id": "after-base-plugin",
          "name": "Land after the base plugin, once the aggregate has a member",
          "summary": "The fallback of assumption A10, if the aggregate cannot run with no member module.",
          "verdict": "declined",
          "why": "The repository's own build showed the aggregate passing with no member module (its assumption U3), so A10 holds as far as that run shows and this unit lands third.",
          "source": "../3-repository-build/consequences.md §7",
          "link": "../3-repository-build/consequences.md#7-the-plans-assumptions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The job `API docs (Dokka)` runs `./gradlew dokkaGeneratePublicationHtml`.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "Assumption A10 holds when this job passes in the pull request's first run.",
            "ref": "plan.md#54-the-first-hosted-run-and-the-split",
            "excerpt": {
              "ref": "plan.md#54-the-first-hosted-run-and-the-split",
              "heading": "5.4 The first hosted run and the split",
              "paragraph": "A hosted run exists only once the branch is pushed and its pull request is open, which is the landing. So the local runs show that the three commands pass, and the pull request's first run settles the assumptions before the merge:",
              "hash": "17df2824a8d3"
            }
          },
          {
            "text": "If A10 is false, the unit lands after the base plugin with its workflow unchanged.",
            "ref": "plan.md#3-assumptions",
            "excerpt": {
              "ref": "plan.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "The architecture's A9 and A10 are this unit's to settle. The labels below are this plan's own.",
              "hash": "b2224aeecac4"
            }
          }
        ],
        "defense": "One job and no code. The documentation rule asks for an API documentation job, and the aggregate's task is off `check`, so the build job does not run it. The task already passes with no member module on the machine the work was done on; the pull request's first run settles it on the runner.",
        "steps": [
          {
            "id": "ci-yml",
            "what": "Write the API documentation job in `ci.yml`, with no upload step.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`./gradlew :build-logic:gatingTest`: the commands test finds `RepositoryBuild.DOKKA_PUBLICATION_TASK` alone",
            "link": "plan.md#61-githubworkflowsciyml"
          },
          {
            "id": "dokka",
            "what": "Run the job's command with no member module in the aggregate and record its outcome.",
            "check": "`./gradlew dokkaGeneratePublicationHtml` passes",
            "link": "plan.md#9-test-plan"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, new: the second command names `RepositoryBuild.DOKKA_PUBLICATION_TASK` and no other task"
        ],
        "risks": [
          "From the base plugin on, the bare task name also runs each published module's own task of that name, so the job grows with each published module.",
          "If the aggregate fails with no member module on the runner, the unit waits for the base plugin, its workflow unchanged."
        ],
        "source": "plan.md §3, §5.1, §5.4",
        "link": "plan.md#54-the-first-hosted-run-and-the-split"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`ci.yml`'s job `API docs (Dokka)` was written to run `./gradlew dokkaGeneratePublicationHtml --stacktrace`; with no member module the command passed on the machine the work was done on, up to date and forced.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches and the TestKit home (1.1 GB) filled. Each run is of the code as it stands, some under other comments; the first is of the files as they are.",
              "hash": "9bb2418a9280"
            }
          },
          {
            "text": "The pull request's first hosted run settled A10: the job passed in 1 minute 39 seconds with no member module.",
            "state": "as-planned",
            "ref": "consequences.md#9-the-plans-assumptions",
            "excerpt": {
              "ref": "consequences.md#9-the-plans-assumptions",
              "heading": "9. The plan's assumptions",
              "paragraph": "The three assumptions of `plan.md` section 3 are a follow-up (section 7, first row): the pull request's first run, the first on a hosted runner, settles them before the merge. It is later than this file, so this file does not say how they came out: the run's link, the three jobs' times and the outcome of each assumption are in the resolution comment of [#5][i5]. `plan.md` section 5.4 says what is done where one fails; a split or a fix is made on the same branch and recorded in `final-implementation.md`.",
              "hash": "92f0b4105d21"
            }
          },
          {
            "text": "A10 held, so the unit stays third in the landing order, its workflow as written.",
            "state": "as-planned",
            "ref": "consequences.md#9-the-plans-assumptions",
            "excerpt": {
              "ref": "consequences.md#9-the-plans-assumptions",
              "heading": "9. The plan's assumptions",
              "paragraph": "The three assumptions of `plan.md` section 3 are a follow-up (section 7, first row): the pull request's first run, the first on a hosted runner, settles them before the merge. It is later than this file, so this file does not say how they came out: the run's link, the three jobs' times and the outcome of each assumption are in the resolution comment of [#5][i5]. `plan.md` section 5.4 says what is done where one fails; a split or a fix is made on the same branch and recorded in `final-implementation.md`.",
              "hash": "92f0b4105d21"
            }
          }
        ]
      }
    },
    {
      "id": "plugin-tests-job",
      "group": "Code",
      "name": "The plugin-test job",
      "where": ".github/workflows/ci.yml",
      "system": "continuous-integration",
      "gap": {
        "kind": "missing",
        "summary": "The tests that start nested builds run only by hand, and they are off `check`. On a fresh runner the TestKit home is empty, so a first run downloads about 1 GB and takes two to three minutes on a fast connection, and whether one hosted job runs every nested-build set in acceptable time has never been measured on a runner.",
        "evidence": [
          "`CONTRIBUTING.md:26` — `./gradlew integrationTest nonfunctionalTest`, not on `check`, about 1 GB into `build/testkit/home` on the first run",
          "#1's `research/README.md:898` — `setup-gradle` caches only `caches` and `notifications`, so the TestKit home is cold on every CI run",
          "#1's `architecture.md:201` — A9: one CI job runs every nested-build set in acceptable time on a hosted runner, else the job is split by test set",
          "#4's `final-implementation.md` — the nested-build run times: about 2 minutes 35 seconds for a first run, on one machine",
          "#4's `consequences.md:150` — whether the job splits the two sets or caches the TestKit home's downloads is left to this unit",
          "`research/nested-build-job.md:19` — a larger suite of the same shape runs in one hosted job from an empty TestKit home in 7 minutes 55 seconds to 12 minutes; this repository's is estimated at 3.5 to 11",
          "`research/nested-build-job.md:26` — a cache of the TestKit home would save about a minute and cost about as much to restore and save",
          "`research/nested-build-job.md:36` — a set's 30-minute task timeout has to fire before the job's own limit, or no failure step runs",
          "`research/nested-build-job.md:481` — this repository's suite has not yet run on a hosted runner or on Linux"
        ],
        "source": "../research/README.md, Testing the plugins",
        "link": "../research/README.md#testing-the-plugins"
      },
      "options": [
        {
          "id": "one-job",
          "name": "One job for every nested-build set",
          "summary": "A single job runs the sets that start nested builds, behind the build's one TestKit lock.",
          "verdict": "accepted",
          "why": "The design's assumption A9, first measured by this unit and again by the acceptance tests.",
          "source": "../architecture.md §3 A9, §6.10",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "split-by-test-set",
          "name": "The job split by test set",
          "summary": "One job per nested-build set, a matrix over the set names, with one job that needs them all carrying the required name.",
          "verdict": "deferred",
          "why": "Taken only if one job cannot run every nested-build set in acceptable time on a hosted runner (assumption A9); no other system changes.",
          "source": "../architecture.md §3 A9",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "cache-testkit-home",
          "name": "The TestKit home's downloads cached between runs",
          "summary": "Keep `build/testkit/home` from one run to the next, which `setup-gradle` does not cache.",
          "verdict": "deferred",
          "why": "Left to this unit by the test harness, to be weighed against its measured run times for a job that fits the runner's time and bandwidth.",
          "source": "../4-test-harness/consequences.md §7",
          "link": "../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves"
        },
        {
          "id": "read-only-dependency-cache",
          "name": "Gradle's read-only dependency cache for the nested builds",
          "summary": "Point the nested builds at the outer build's Gradle home as a read-only cache.",
          "verdict": "declined",
          "why": "An incubating feature that Gradle's documentation says not to point at a home another build is writing, which the outer build's is.",
          "source": "research/README.md, the plugin-test job",
          "link": "research/README.md#the-plugin-test-job"
        },
        {
          "id": "limit-sum",
          "name": "A 100-minute limit, the sum of three nested-build task limits",
          "summary": "The job's limit derived from three sets of 30 minutes each.",
          "verdict": "declined",
          "why": "Each module that declares a set adds a task limit, so no sum bounds the job for good; 60 minutes covers one hung set beside the whole suite.",
          "source": "research/README.md, the plugin-test job",
          "link": "research/README.md#the-plugin-test-job"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One job, `Plugin tests (TestKit)`, runs `./gradlew integrationTest e2eTest nonfunctionalTest --continue`.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "`--continue` lets every set report whatever another's outcome.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "The job's limit is 60 minutes, twice the limit of one nested-build task.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "The TestKit home is not cached between runs, because a cache saves about what it costs and lets a run pass that an empty home fails.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "Assumption A9 holds when the job passes in under 15 minutes in the pull request's first run.",
            "ref": "plan.md#54-the-first-hosted-run-and-the-split",
            "excerpt": {
              "ref": "plan.md#54-the-first-hosted-run-and-the-split",
              "heading": "5.4 The first hosted run and the split",
              "paragraph": "A hosted run exists only once the branch is pushed and its pull request is open, which is the landing. So the local runs show that the three commands pass, and the pull request's first run settles the assumptions before the merge:",
              "hash": "17df2824a8d3"
            }
          },
          {
            "text": "If A9 is false, the job is split by test set on the same branch before the merge.",
            "ref": "plan.md#64-the-split-applied-only-if-c1-is-false",
            "excerpt": {
              "ref": "plan.md#64-the-split-applied-only-if-c1-is-false",
              "heading": "6.4 The split, applied only if C1 is false",
              "paragraph": "If the plugin-test job takes 15 minutes or more, or its limit cancels it, this patch is applied. It is written against the files as they are built, whose comments are not word for word those of 6.1 and 6.2 (`final-implementation.md`, deviation 3). It changes the workflow, its gating test with that test's comments, and `CONTRIBUTING.md`; `README.md` and `CHANGELOG.md` read true either way, since they name the tests and not the shape of the job:",
              "hash": "5647ccd9be0f"
            }
          },
          {
            "text": "The split keeps the three required names, so the ruleset does not change.",
            "ref": "plan.md#54-the-first-hosted-run-and-the-split",
            "excerpt": {
              "ref": "plan.md#54-the-first-hosted-run-and-the-split",
              "heading": "5.4 The first hosted run and the split",
              "paragraph": "A hosted run exists only once the branch is pushed and its pull request is open, which is the landing. So the local runs show that the three commands pass, and the pull request's first run settles the assumptions before the merge:",
              "hash": "17df2824a8d3"
            }
          }
        ],
        "defense": "One job and no cache. A suite estimated at 3.5 to 11 minutes on a hosted runner does not pay for three checkouts, compilations and empty homes, and a restored TestKit home saves about what it costs while letting a run pass that an empty home fails. The split stays ready as a patch, for a job that turns out too slow.",
        "steps": [
          {
            "id": "ci-yml",
            "what": "Write the plugin-test job in `ci.yml`: the three set names with `--continue`, its 60-minute limit, and the upload of the reports and results on failure.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`./gradlew :build-logic:gatingTest`: the commands and limit tests pass",
            "link": "plan.md#61-githubworkflowsciyml"
          },
          {
            "id": "plugin-tests",
            "what": "Run the job's command on the machine the work is done on and record the sets' outcomes and times.",
            "check": "`./gradlew integrationTest e2eTest nonfunctionalTest --continue` passes",
            "link": "plan.md#13-sequencing-and-follow-ups"
          },
          {
            "id": "split",
            "what": "Only if the pull request's first run takes 15 minutes or more: split the job by test set, behind one job that keeps the required name.",
            "files": [
              ".github/workflows/ci.yml",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
              "CONTRIBUTING.md"
            ],
            "check": "the next hosted run passes, its gathering job under the required name",
            "link": "plan.md#64-the-split-applied-only-if-c1-is-false"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, new: the third command names exactly `TestSet.nestedBuildTaskNames`, and the job's limit is at least twice `RepositoryBuild.NESTED_BUILD_TIMEOUT`"
        ],
        "risks": [
          "Each unit that adds nested builds adds to the job's time, and nothing fails before its 60-minute limit; the time shows in each run.",
          "A job that overruns its own limit is cancelled, and no `failure()` step is promised to run then; each task's 30 minutes fire first, so the reports are uploaded.",
          "The first run starts from an empty Gradle cache and fills the TestKit home with about 1.1 GB, so the 15 minutes are judged on the slowest run."
        ],
        "source": "plan.md §3, §5.1, §5.4, §6.4",
        "link": "plan.md#51-the-workflow"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`ci.yml` has one job, `Plugin tests (TestKit)`, running `./gradlew integrationTest e2eTest nonfunctionalTest --continue --stacktrace`; the command passed on the machine the work was done on in 1 minute 57 seconds, its TestKit home filled.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches and the TestKit home (1.1 GB) filled. Each run is of the code as it stands, some under other comments; the first is of the files as they are.",
              "hash": "9bb2418a9280"
            }
          },
          {
            "text": "The command carries `--continue`, and the local run reported both nested-build sets of `test-harness`, 31 integration and 27 nonfunctional tests.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches and the TestKit home (1.1 GB) filled. Each run is of the code as it stands, some under other comments; the first is of the files as they are.",
              "hash": "9bb2418a9280"
            }
          },
          {
            "text": "The job's `timeout-minutes` was set to 60, with a comment saying why.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "No step caches the TestKit home; the job's only upload is `plugin-test-reports` on failure.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The pull request's first hosted run settled A9: the job passed in 5 minutes 44 seconds, under the 15 minutes that would split it.",
            "state": "as-planned",
            "ref": "consequences.md#9-the-plans-assumptions",
            "excerpt": {
              "ref": "consequences.md#9-the-plans-assumptions",
              "heading": "9. The plan's assumptions",
              "paragraph": "The three assumptions of `plan.md` section 3 are a follow-up (section 7, first row): the pull request's first run, the first on a hosted runner, settles them before the merge. It is later than this file, so this file does not say how they came out: the run's link, the three jobs' times and the outcome of each assumption are in the resolution comment of [#5][i5]. `plan.md` section 5.4 says what is done where one fails; a split or a fix is made on the same branch and recorded in `final-implementation.md`.",
              "hash": "92f0b4105d21"
            }
          },
          {
            "text": "The split by test set was not applied: A9 held.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The split stays a patch that keeps the three required names; the workflow carries none of it.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          }
        ],
        "changes": [
          {
            "what": "The TestKit home's downloads are not cached between runs: the job starts each run from an empty home.",
            "why": "A cache would save about what it costs, and a restored home lets a run pass that an empty one fails.",
            "when": "stage workflow",
            "settles": {
              "option": "cache-testkit-home",
              "verdict": "declined"
            },
            "link": "research/README.md#the-plugin-test-job"
          }
        ]
      }
    },
    {
      "id": "set-task-names",
      "group": "Code",
      "name": "The set-level task names",
      "where": ".github/workflows/ci.yml",
      "system": "continuous-integration",
      "gap": {
        "kind": "risk",
        "summary": "A set's task exists only in a module that declares the set, and the root registers no lifecycle task for one. Only `test-harness` declares sets today, so `integrationTest` and `nonfunctionalTest` resolve from the command line, while a set no module declares, `e2eTest` among them, has no task a job could name.",
        "evidence": [
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSet.kt:46-47` — the nested-build sets' tasks, `integrationTest`, `e2eTest` and `nonfunctionalTest`",
          "#3's `plan.md` §12, `ci` — no lifecycle task at the root; the `ci` unit adds them if its job must run before every set exists",
          "#3's `consequences.md:61-63` — a job that names a set before any module declares it needs a lifecycle task at the root",
          "#4's `consequences.md:91-94` — the declared sets' tasks exist and a job can name them with no lifecycle task; `e2eTest` still has none",
          "`research/set-level-task-names.md:106` — on Gradle 9.7.1, with no root task, a command naming all three sets fails with \"Task 'e2eTest' not found in root project\"",
          "`research/set-level-task-names.md:28` — a root task that reaches into the modules' tasks fails under isolated projects",
          "`research/README.md:153` — the root build script applies no convention of `build-logic`, so `TestSet` is not on its classpath"
        ],
        "source": "../3-repository-build/plan.md §12",
        "link": "../3-repository-build/plan.md#12-interfaces-with-sibling-units"
      },
      "options": [
        {
          "id": "set-level-names",
          "name": "Commands that name set-level tasks",
          "summary": "Each job names tasks by set, `build`, `integrationTest` and the like, which Gradle runs in every module that has them.",
          "verdict": "accepted",
          "why": "A unit that adds a module joins the jobs with no edit to the workflow.",
          "source": "../architecture.md §6.10",
          "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
        },
        {
          "id": "module-paths",
          "name": "Commands that name modules' tasks",
          "summary": "Each job lists the modules it runs, `:test-harness:integrationTest` and the like.",
          "verdict": "declined",
          "why": "Every unit that adds a module would have to edit the workflow.",
          "source": "../architecture.md §6.10",
          "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
        },
        {
          "id": "root-lifecycle-tasks",
          "name": "A lifecycle task at the root for a set's task name",
          "summary": "The root registers a task per set, so a job can name a set before any module declares it.",
          "verdict": "deferred",
          "why": "The repository's own build left it to this unit, needed only where a job names a set no module declares yet; the test harness's sets already have their tasks.",
          "source": "../3-repository-build/consequences.md §6",
          "link": "../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves"
        },
        {
          "id": "convention-at-root",
          "name": "A convention of `build-logic` applied at the root",
          "summary": "The root tasks registered by a sixth convention that reads the names from `TestSet`.",
          "verdict": "declined",
          "why": "A sixth convention, and `build-logic`'s whole plugin classpath on the root's, to spare a list of three names that a test guards.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-root-tasks"
        },
        {
          "id": "aggregating-root-task",
          "name": "One aggregating root task",
          "summary": "One root task that depends on every module's task of the set.",
          "verdict": "declined",
          "why": "It fails under isolated projects, or when a module lacks a set it names.",
          "source": "research/README.md, a set's task name at the root",
          "link": "research/README.md#a-sets-task-name-at-the-root"
        },
        {
          "id": "root-test-task",
          "name": "A root task of type `Test` with no classes",
          "summary": "A test task at the root, which would take `--tests`.",
          "verdict": "declined",
          "why": "A terminal's default console prints nothing of it, so a set no module declares looks tested.",
          "source": "research/README.md, a set's task name at the root",
          "link": "research/README.md#a-sets-task-name-at-the-root"
        },
        {
          "id": "declared-sets-only",
          "name": "Naming only the sets a module declares",
          "summary": "The third command lists the sets some module has today, `integrationTest` and `nonfunctionalTest`.",
          "verdict": "declined",
          "why": "The workflow would change with each set a module adds.",
          "source": "research/README.md, a set's task name at the root",
          "link": "research/README.md#a-sets-task-name-at-the-root"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The root project registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, so a command can name a set before any module declares it.",
            "ref": "plan.md#52-the-root-tasks",
            "excerpt": {
              "ref": "plan.md#52-the-root-tasks",
              "heading": "5.2 The root tasks",
              "paragraph": "The root build script registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, lazily, in the group `verification`, each with a description and one action that prints one line. They exist because the third job's command names `e2eTest`, which no module declares yet, and Gradle fails a name that no project has with \"Task 'e2eTest' not found in root project\". A task of the name at the root makes it valid.",
              "hash": "91f596f67e88"
            }
          },
          {
            "text": "Each root task prints one line that says where its set runs, and runs no test itself.",
            "ref": "plan.md#52-the-root-tasks",
            "excerpt": {
              "ref": "plan.md#52-the-root-tasks",
              "heading": "5.2 The root tasks",
              "paragraph": "The root build script registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, lazily, in the group `verification`, each with a description and one action that prints one line. They exist because the third job's command names `e2eTest`, which no module declares yet, and Gradle fails a name that no project has with \"Task 'e2eTest' not found in root project\". A task of the name at the root makes it valid.",
              "hash": "91f596f67e88"
            }
          },
          {
            "text": "A gating test compares the root's list of names with `TestSet.nestedBuildTaskNames`.",
            "ref": "plan.md#53-the-gating-tests",
            "excerpt": {
              "ref": "plan.md#53-the-gating-tests",
              "heading": "5.3 The gating tests",
              "paragraph": "`WorkflowsGatingTest` (6.2) is the agreement test. It is in the gating set, in `build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset on GitHub, which holds them too.",
              "hash": "df17f23d3806"
            }
          },
          {
            "text": "A test filter goes on a module's task path, since the bare name of these three sets takes none.",
            "ref": "plan.md#52-the-root-tasks",
            "excerpt": {
              "ref": "plan.md#52-the-root-tasks",
              "heading": "5.2 The root tasks",
              "paragraph": "The root build script registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, lazily, in the group `verification`, each with a description and one action that prints one line. They exist because the third job's command names `e2eTest`, which no module declares yet, and Gradle fails a name that no project has with \"Task 'e2eTest' not found in root project\". A task of the name at the root makes it valid.",
              "hash": "91f596f67e88"
            }
          }
        ],
        "defense": "Three tasks in the root script and one test. A root task of each name makes the third command valid before any module declares the set, and the modules' own tasks run as before, behind their lock. The root's task runs no test, so it is no `Test` task and stays off `check`.",
        "steps": [
          {
            "id": "root-tasks",
            "what": "Register the three root tasks, lazily, in the group `verification`, each printing where its set runs, and reword the script's header and the comment above `check`.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "`./gradlew e2eTest` prints its line; `./gradlew integrationTest e2eTest nonfunctionalTest --dry-run` lists the five tasks",
            "link": "plan.md#63-the-root-script-the-build-script-the-root-files-test-and-the-prose"
          },
          {
            "id": "root-test",
            "what": "Add the root-script test to `RootBuildFilesGatingTest` and name the tasks in its class KDoc.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest`",
            "link": "plan.md#63-the-root-script-the-build-script-the-root-files-test-and-the-prose"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`, one test added, 13 to 14: the names the root script registers are `TestSet.nestedBuildTaskNames`"
        ],
        "risks": [
          "At the root, `--tests` and `--fail-fast` fail on the bare name of these three sets with \"Unknown command-line option\"; a filtered run names the module's task, as `CONTRIBUTING.md` says.",
          "The gating test checks the names, not the run; every plugin-test job exercises the tasks, and the build fails on a missing name."
        ],
        "source": "plan.md §5.2, §6.3, §9",
        "link": "plan.md#52-the-root-tasks"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest` lazily in the group `verification`; `./gradlew e2eTest` passed with no module declaring the set.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "Each task's one action logs a lifecycle line saying the set runs in each module that declares it, and how to list them; none is a `Test` task, and none is on `check`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "`RootBuildFilesGatingTest` gained the test that compares the root script's names with `TestSet.nestedBuildTaskNames`, 13 tests to 14.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches and the TestKit home (1.1 GB) filled. Each run is of the code as it stands, some under other comments; the first is of the files as they are.",
              "hash": "9bb2418a9280"
            }
          },
          {
            "text": "`CONTRIBUTING.md` says a filtered run names the module's task, as `./gradlew :test-harness:integrationTest --tests` does.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          }
        ],
        "changes": [
          {
            "what": "The root project registers a task for each set that starts nested builds.",
            "why": "The third job's command names `e2eTest`, which no module declares yet, and a root task of the name makes it valid.",
            "when": "stage set-tasks",
            "settles": {
              "option": "root-lifecycle-tasks",
              "verdict": "accepted"
            },
            "link": "research/README.md#a-sets-task-name-at-the-root"
          }
        ]
      }
    },
    {
      "id": "runner-jdk",
      "group": "Code",
      "name": "The runner's JDK 21",
      "where": ".github/workflows/ci.yml",
      "system": "continuous-integration",
      "gap": {
        "kind": "risk",
        "summary": "The build downloads no toolchain, so a runner must already hold a JDK 21 where Gradle's detection finds it. GitHub's `ubuntu-latest` image sets `JAVA_HOME` to a JDK 25, with a JDK 21 installed beside it, and the one machine the build was verified on found its JDK 21 only through an earlier auto-provisioned download, a use Gradle 10 makes an error.",
        "evidence": [
          "`gradle.properties:22` — `org.gradle.java.installations.auto-download=false`",
          "#3's `plan.md` §12, `ci` — Gradle runs on a JDK 21 with no toolchain download, so the runner installs one",
          "#3's `consequences.md` §8 — a JDK 21 that only an earlier download provides; a CI runner installs one",
          "#4's `consequences.md:89-90` — a JDK 21 installed with `actions/setup-java` before the Gradle step, written when the hosted image's default was a JDK 17",
          "`research/nested-build-job.md:255` — on the Ubuntu 26.04 image `ubuntu-latest` names, the default JDK is 25 and a JDK 21 is installed as `JAVA_HOME_21_X64`",
          "`research/README.md:129` — `ubuntu-latest` has been Ubuntu 26.04 since November 2026; on the 24.04 image the default was a JDK 17"
        ],
        "source": "../3-repository-build/consequences.md §8",
        "link": "../3-repository-build/consequences.md#8-known-gaps"
      },
      "options": [
        {
          "id": "setup-java",
          "name": "A JDK 21 installed on the runner before the Gradle step",
          "summary": "`actions/setup-java` installs a JDK 21, which Gradle runs on and its toolchain detection finds.",
          "verdict": "accepted",
          "why": "The repository's own build forbids a toolchain download, and the test harness's nested builds run on the test JVM, which is the JDK 21 toolchain.",
          "source": "../4-test-harness/consequences.md §4",
          "link": "../4-test-harness/consequences.md#4-sibling-units"
        },
        {
          "id": "image-jdk",
          "name": "The image's own JDK 21, left to Gradle's detection",
          "summary": "No setup step: the toolchain found among the JDKs the hosted image has installed.",
          "verdict": "declined",
          "why": "The image's default JDK is 25 and the build downloads no toolchain, so the build would rest on Gradle finding the preinstalled 21, which nothing here establishes.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-workflow"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each job installs a Temurin 21 with `actions/setup-java` before the Gradle step.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "A gating test compares the JDK of each job with `RepositoryBuild.JDK_TOOLCHAIN`.",
            "ref": "plan.md#53-the-gating-tests",
            "excerpt": {
              "ref": "plan.md#53-the-gating-tests",
              "heading": "5.3 The gating tests",
              "paragraph": "`WorkflowsGatingTest` (6.2) is the agreement test. It is in the gating set, in `build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset on GitHub, which holds them too.",
              "hash": "df17f23d3806"
            }
          }
        ],
        "defense": "One step per job. With it Gradle runs on the JDK 21 and prefers it when it looks for the toolchain, so the build no longer rests on what the image happens to hold.",
        "steps": [
          {
            "id": "ci-yml",
            "what": "Add `actions/setup-java` with a Temurin 21 before the Gradle step of each job.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`./gradlew :build-logic:gatingTest`: the JDK test passes",
            "link": "plan.md#61-githubworkflowsciyml"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, new: each of the three jobs installs `RepositoryBuild.JDK_TOOLCHAIN`"
        ],
        "risks": [
          "A test that needs another JDK, the markers' consumer proof on Java 11 among them, adds it to the workflow and to the JDK test in the same change.",
          "A contributor's machine still needs a JDK 21 that Gradle finds: the step closes the gap for the runner only."
        ],
        "source": "plan.md §5.1, §12",
        "link": "plan.md#51-the-workflow"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Each of the three jobs installs a Temurin 21 with `actions/setup-java` v6.3.0 before `setup-gradle`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "`WorkflowsGatingTest`'s JDK test checks that each job installs `RepositoryBuild.JDK_TOOLCHAIN`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          }
        ]
      }
    },
    {
      "id": "workflow-hardening",
      "group": "Code",
      "name": "Pinned actions and the workflow's permissions",
      "where": ".github/workflows/ci.yml",
      "system": "continuous-integration",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no workflow, so no rule yet holds for one. The design gives it actions pinned by commit, `setup-gradle` on its v5 line and `contents: read` as its only permission, as KotlinBottools' workflow has them.",
        "evidence": [
          "the baseline tree holds no `.github/` folder",
          "#1's `architecture.md:543-545` — actions pinned by commit, `setup-gradle` on its v5 line, `contents: read` only",
          "#1's `research/README.md:980-984` — the precedents: KotlinBottools' `ci.yml`; `setup-gradle` on the v5 line, as in KotlinBottools and WebTools",
          "`research/README.md:132` — `gradle/actions` is at v6.5.0, and its v5 line has no release after v5.0.2"
        ],
        "source": "../architecture.md §6.10",
        "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
      },
      "options": [
        {
          "id": "pinned-read-only",
          "name": "Actions pinned by commit, `contents: read` only",
          "summary": "Every action pinned by its commit, `setup-gradle` kept on its v5 line, and a read-only token for the whole workflow.",
          "verdict": "accepted",
          "why": "The organization's existing workflows do the same, and the jobs only build and test.",
          "source": "../architecture.md §6.10",
          "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
        },
        {
          "id": "setup-gradle-v6",
          "name": "`setup-gradle` on its v6 line",
          "summary": "The newest release line of `gradle/actions`.",
          "verdict": "declined",
          "why": "From v6 on, its default caching is a separately licensed component.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-workflow"
        },
        {
          "id": "automatic-pin-moves",
          "name": "A tool that moves the action pins",
          "summary": "Dependabot opening a change each time an action releases.",
          "verdict": "declined",
          "why": "Out of this unit: the pins move by hand, as `CONTRIBUTING.md` says, and the later `.github/dependabot.yml` moves the framework's own pinned release alone.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every action is pinned to a commit, with its release in a comment on the same line.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "`setup-gradle` stays on its v5 line.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "`contents: read` is the workflow's only permission.",
            "ref": "plan.md#51-the-workflow",
            "excerpt": {
              "ref": "plan.md#51-the-workflow",
              "heading": "5.1 The workflow",
              "paragraph": "`ci.yml` is the whole workflow. Its shape:",
              "hash": "2a044c1981ed"
            }
          },
          {
            "text": "A gating test checks the form of every pin in every workflow file.",
            "ref": "plan.md#53-the-gating-tests",
            "excerpt": {
              "ref": "plan.md#53-the-gating-tests",
              "heading": "5.3 The gating tests",
              "paragraph": "`WorkflowsGatingTest` (6.2) is the agreement test. It is in the gating set, in `build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset on GitHub, which holds them too.",
              "hash": "df17f23d3806"
            }
          },
          {
            "text": "A gating test fails on any further permission in `ci.yml`.",
            "ref": "plan.md#53-the-gating-tests",
            "excerpt": {
              "ref": "plan.md#53-the-gating-tests",
              "heading": "5.3 The gating tests",
              "paragraph": "`WorkflowsGatingTest` (6.2) is the agreement test. It is in the gating set, in `build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset on GitHub, which holds them too.",
              "hash": "df17f23d3806"
            }
          }
        ],
        "defense": "The organization's existing workflows pin their actions and hold a read-only token, and these jobs only build and test. The release on the pin's own line is the form Dependabot rewrites and a test can read.",
        "steps": [
          {
            "id": "ci-yml",
            "what": "Pin the four actions to their commits with their releases on the same lines, set `contents: read` at the workflow's top, and keep no token in the checkout.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`./gradlew :build-logic:gatingTest`: the permission, pin and `setup-gradle` tests pass",
            "link": "plan.md#61-githubworkflowsciyml"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, new: `contents: read` the one permission and no job's block; every `uses:` of every workflow file at 40 hexadecimal digits with `# vX.Y.Z`; every `setup-gradle` release a v5 one"
        ],
        "risks": [
          "No tool moves or watches the pins: they stay at their releases until someone moves them by hand.",
          "The v5 line of `gradle/actions` has had no release after v5.0.2, while its v6 line moves on."
        ],
        "source": "plan.md §5.1, §5.3, §6.1",
        "link": "plan.md#51-the-workflow"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The four actions are pinned to their commits, each with its release in a comment on the pin's line.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "`setup-gradle` is at v5.0.2.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The workflow holds `contents: read` at its top and no job has a block; the checkout keeps no token.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The pin test reads every file of `.github/workflows/`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The permission test allows `contents: read` alone, and one `permissions:` block in `ci.yml`; a further test holds the concurrency block to the plan's, with no job's block of its own.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`./gradlew build --warning-mode all` prints one warning (`plan.md` section 9, whose command table expects none). It is Gradle's deprecation of a toolchain \"installed via auto-provisioning without toolchain repositories\", raised while `:test-harness` is configured. It comes from the machine's JDK 21, is a known gap of the repository's build (`../3-repository-build/consequences.md`, section 8), and is not from this change: the root tasks add no warning here, as they added none in the sample of `research/README.md`. Nothing was changed for it.",
              "hash": "31b86af70873"
            }
          }
        ],
        "changes": [
          {
            "what": "`WorkflowsGatingTest` has a test beyond the plan's nine: the concurrency block is the one of the plan's workflow, so only a newer push to a pull request cancels a run, and no job has a block of its own. It fails on a group named after the branch, on `cancel-in-progress: false` and on a job with a concurrency block of its own.",
            "why": "The plan has no test of the concurrency group, and a group named after the branch can drop a push to `main`.",
            "when": "Correction after Quality Review 1"
          }
        ]
      }
    },
    {
      "id": "job-names-agreement",
      "group": "Tests",
      "name": "The agreement test of the job names",
      "system": "continuous-integration",
      "gap": {
        "kind": "missing",
        "summary": "Nothing ties the jobs' names to the checks `main` will require. The design keeps such names in agreement with gating tests, and no test reads a workflow yet.",
        "evidence": [
          "#1's `architecture.md:672` — the gating sets check the agreement of names across scripts, catalog and workflows",
          "#1's `architecture.md:914` — unit 3's scope: the agreement test of the job names",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt` — the gating test of the root build files, which reads no workflow"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-where-each-plugin-gets-tested"
      },
      "options": [
        {
          "id": "gating-agreement",
          "name": "A gating test of the job names",
          "summary": "A test that reads the workflow and checks the three job names against the names the required checks use.",
          "verdict": "accepted",
          "why": "A renamed job would otherwise leave `main` requiring a check no job reports.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`WorkflowsGatingTest`, in `build-logic`'s gating set, fails when the jobs' names differ from the three the ruleset requires.",
            "ref": "plan.md#53-the-gating-tests",
            "excerpt": {
              "ref": "plan.md#53-the-gating-tests",
              "heading": "5.3 The gating tests",
              "paragraph": "`WorkflowsGatingTest` (6.2) is the agreement test. It is in the gating set, in `build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset on GitHub, which holds them too.",
              "hash": "df17f23d3806"
            }
          },
          {
            "text": "The same class compares the commands, the JDK and the plugin-test job's limit with the build's own constants.",
            "ref": "plan.md#53-the-gating-tests",
            "excerpt": {
              "ref": "plan.md#53-the-gating-tests",
              "heading": "5.3 The gating tests",
              "paragraph": "`WorkflowsGatingTest` (6.2) is the agreement test. It is in the gating set, in `build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset on GitHub, which holds them too.",
              "hash": "df17f23d3806"
            }
          },
          {
            "text": "The workflow folder is an input of `build-logic`'s gating tasks, so a changed workflow runs them again.",
            "ref": "plan.md#53-the-gating-tests",
            "excerpt": {
              "ref": "plan.md#53-the-gating-tests",
              "heading": "5.3 The gating tests",
              "paragraph": "`WorkflowsGatingTest` (6.2) is the agreement test. It is in the gating set, in `build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset on GitHub, which holds them too.",
              "hash": "df17f23d3806"
            }
          }
        ],
        "defense": "Tests only. The three names are a contract with a setting outside the tree, so a renamed job would leave `main` requiring a check that never reports. A gating test that reads the workflow as text catches it before the merge, together with what the build's own constants decide: the commands, the JDK and the limit.",
        "steps": [
          {
            "id": "workflows-test",
            "what": "Write `WorkflowsGatingTest`: nine tests that read `ci.yml` by its indentation, the pin test over every workflow file.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest`: 44 gating tests pass, 9 of them the workflow's",
            "link": "plan.md#62-workflowsgatingtestkt"
          },
          {
            "id": "workflows-input",
            "what": "Declare the workflow folder an input of `build-logic`'s gating and `test` tasks, and name the workflows in the description of `gatingTest`.",
            "files": [
              "build-logic/build.gradle.kts"
            ],
            "check": "a changed `ci.yml` runs `:build-logic:gatingTest` again",
            "link": "plan.md#63-the-root-script-the-build-script-the-root-files-test-and-the-prose"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, new, nine tests: names, triggers, conditions, commands, JDK, limit, permission, pins, `setup-gradle`"
        ],
        "risks": [
          "No test compares the ruleset with the tree: the test holds the names as text, so a name changed in the ruleset alone shows as a check that never reports.",
          "The test reads one layout: a reformatted but valid workflow fails it, on purpose.",
          "No YAML parser or schema is on the test classpath, so a mistake the tests do not look for shows only as a workflow-file error on the pull request."
        ],
        "source": "plan.md §5.3, §6.2, §9",
        "link": "plan.md#53-the-gating-tests"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`WorkflowsGatingTest`, in `build-logic`'s gating set, checks the three job names in order; its eleven tests are among the 46 gating tests that passed.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches and the TestKit home (1.1 GB) filled. Each run is of the code as it stands, some under other comments; the first is of the files as they are.",
              "hash": "9bb2418a9280"
            }
          },
          {
            "text": "The same class compares the commands with `build`, `RepositoryBuild.DOKKA_PUBLICATION_TASK` and `TestSet.nestedBuildTaskNames`, each job's JDK with `RepositoryBuild.JDK_TOOLCHAIN` and the plugin-test job's limit with twice `RepositoryBuild.NESTED_BUILD_TIMEOUT`; a further test holds `ci.yml` to three Gradle commands whose only options are `--stacktrace` and `--continue`.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`./gradlew build --warning-mode all` prints one warning (`plan.md` section 9, whose command table expects none). It is Gradle's deprecation of a toolchain \"installed via auto-provisioning without toolchain repositories\", raised while `:test-harness` is configured. It comes from the machine's JDK 21, is a known gap of the repository's build (`../3-repository-build/consequences.md`, section 8), and is not from this change: the root tasks add no warning here, as they added none in the sample of `research/README.md`. Nothing was changed for it.",
              "hash": "31b86af70873"
            }
          },
          {
            "text": "`readsRepositoryFiles()` takes `../.github/workflows` as an input of `gatingTest` and `test`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          }
        ],
        "changes": [
          {
            "what": "`WorkflowsGatingTest` has a test beyond the plan's nine: `./gradlew` occurs three times in `ci.yml`, and `--stacktrace` and `--continue` are the commands' only options. It fails on a command added in a named step or a `run: |` block, on `--dry-run` and on `--exclude-task=check`.",
            "why": "The plan's commands test read only a command on its step's first line and left its options out, so a command in a named step or a block, or an option that leaves work out, passed it.",
            "when": "Correction after Quality Review 1"
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "The README, CONTRIBUTING and CHANGELOG",
      "where": "README.md, CONTRIBUTING.md, CHANGELOG.md",
      "system": "continuous-integration",
      "gap": {
        "kind": "missing",
        "summary": "No document says the repository has continuous integration. The README and `CONTRIBUTING.md` give the commands to run by hand only, and the CHANGELOG's `Unreleased` section records the build and the harness alone.",
        "evidence": [
          "`CHANGELOG.md:9-20` — `## [Unreleased]` names the repository's own build and `test-harness`",
          "`CONTRIBUTING.md:20-27` — the build and test commands, each run by hand",
          "#1's `architecture.md:906-908` — each unit adds its part to the README and its entry under `## [Unreleased]`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-prose",
          "name": "The unit's part in the README and its CHANGELOG entry",
          "summary": "The README gains this unit's part, and the framework line's CHANGELOG an entry under `## [Unreleased]`.",
          "verdict": "accepted",
          "why": "Every unit of the design documents itself as it lands.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's Testing command names the three sets that start nested builds.",
            "ref": "plan.md#56-the-prose",
            "excerpt": {
              "ref": "plan.md#56-the-prose",
              "heading": "5.6 The prose",
              "paragraph": "README. The Testing section's command gains `e2eTest`, and a new section Continuous integration between Testing and Documentation says what the workflow runs and points at CONTRIBUTING. The Documentation section stays as it is: the board tooling maintains it. · CONTRIBUTING. The nested-build row of the command table names the three sets; a paragraph says the root has a task for each, runs nothing itself and takes no test filter, with the module-path form of a filtered run; a section Continuous integration has a table of the three jobs, and bullets on the names as a contract outside the tree, …",
              "hash": "fbb65f5f23a8"
            }
          },
          {
            "text": "A new README section says what the workflow runs.",
            "ref": "plan.md#56-the-prose",
            "excerpt": {
              "ref": "plan.md#56-the-prose",
              "heading": "5.6 The prose",
              "paragraph": "README. The Testing section's command gains `e2eTest`, and a new section Continuous integration between Testing and Documentation says what the workflow runs and points at CONTRIBUTING. The Documentation section stays as it is: the board tooling maintains it. · CONTRIBUTING. The nested-build row of the command table names the three sets; a paragraph says the root has a task for each, runs nothing itself and takes no test filter, with the module-path form of a filtered run; a section Continuous integration has a table of the three jobs, and bullets on the names as a contract outside the tree, …",
              "hash": "fbb65f5f23a8"
            }
          },
          {
            "text": "`CONTRIBUTING.md` says what a change to the workflow has to keep, with how a pin is moved.",
            "ref": "plan.md#56-the-prose",
            "excerpt": {
              "ref": "plan.md#56-the-prose",
              "heading": "5.6 The prose",
              "paragraph": "README. The Testing section's command gains `e2eTest`, and a new section Continuous integration between Testing and Documentation says what the workflow runs and points at CONTRIBUTING. The Documentation section stays as it is: the board tooling maintains it. · CONTRIBUTING. The nested-build row of the command table names the three sets; a paragraph says the root has a task for each, runs nothing itself and takes no test filter, with the module-path form of a filtered run; a section Continuous integration has a table of the three jobs, and bullets on the names as a contract outside the tree, …",
              "hash": "fbb65f5f23a8"
            }
          },
          {
            "text": "The root `CHANGELOG.md` gets one entry under `## [Unreleased]`.",
            "ref": "plan.md#56-the-prose",
            "excerpt": {
              "ref": "plan.md#56-the-prose",
              "heading": "5.6 The prose",
              "paragraph": "README. The Testing section's command gains `e2eTest`, and a new section Continuous integration between Testing and Documentation says what the workflow runs and points at CONTRIBUTING. The Documentation section stays as it is: the board tooling maintains it. · CONTRIBUTING. The nested-build row of the command table names the three sets; a paragraph says the root has a task for each, runs nothing itself and takes no test filter, with the module-path form of a filtered run; a section Continuous integration has a table of the three jobs, and bullets on the names as a contract outside the tree, …",
              "hash": "fbb65f5f23a8"
            }
          }
        ],
        "defense": "Documents only. A workflow, a build step and a command land on `main`, so the README says so; `CONTRIBUTING.md` carries what a change to the workflow has to keep.",
        "steps": [
          {
            "id": "readme",
            "what": "Add `e2eTest` to the Testing command and write the section Continuous integration.",
            "files": [
              "README.md"
            ],
            "check": "the links resolve",
            "link": "plan.md#56-the-prose"
          },
          {
            "id": "contributing",
            "what": "Name the three sets in the command table, write the root-tasks paragraph and the section Continuous integration, add the commit scope `ci` and name `ci:` in the versioning line.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the links resolve",
            "link": "plan.md#56-the-prose"
          },
          {
            "id": "changelog",
            "what": "Add the entry under `## [Unreleased]`, `### Added`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the entry sits under `## [Unreleased]`",
            "link": "plan.md#56-the-prose"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §5.6, §6.3, §8",
        "link": "plan.md#56-the-prose"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The README's Testing command names `integrationTest e2eTest nonfunctionalTest`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The README gained the section Continuous integration, pointing at `CONTRIBUTING.md`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gained the section Continuous integration, with the names as a contract, how a module joins, how a pin is moved and the uploaded reports, and the commit scope `ci`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          },
          {
            "text": "The root `CHANGELOG.md` has one entry under `## [Unreleased]`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The root tasks. `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing one line, as `plan.md` section 5.2 has them. `RootBuildFilesGatingTest` compares their names with `TestSet.nestedBuildTaskNames`. · The workflow. `.github/workflows/ci.yml` has the keys and values of `plan.md` section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`. · The agreement test. `WorkflowsGatingTest` has eleven tests: the nine of `plan.md` section 6.2 and two more (deviation 2). · The prose. `README.md`, …",
              "hash": "956dba00d593"
            }
          }
        ]
      }
    },
    {
      "id": "main-ruleset",
      "group": "Left for later",
      "name": "The required checks on `main`",
      "system": "continuous-integration",
      "gap": {
        "kind": "risk",
        "summary": "No check is required on `main`, and the workflow alone cannot require one. The ruleset that requires the three jobs is a repository setting outside the tree; until it is set, the jobs run but gate nothing.",
        "evidence": [
          "#1's `architecture.md:546-547` — the ruleset on `main` that requires the three jobs is a repository setting applied outside the tree",
          "#1's `architecture.md:961-962` — until the ruleset is set by hand, the workflows run but gate nothing",
          "#1's `consequences.md:61-63` — the ruleset, which unit 3 names, set by hand",
          "`research/README.md:121` — a required check has to have succeeded in the past seven days, so the ruleset is made after the three jobs have run on `main`"
        ],
        "source": "../architecture.md §6.10, §12",
        "link": "../architecture.md#12-risks-at-the-systems-level"
      },
      "options": [
        {
          "id": "named-setting",
          "name": "Named as a repository setting to apply",
          "summary": "The unit names the ruleset and the three checks it requires; the setting itself is applied by hand, outside the tree.",
          "verdict": "accepted",
          "why": "A ruleset is a repository setting, which no file in the tree can set.",
          "source": "../architecture.md §6.10",
          "link": "../architecture.md#610-continuous-integration-githubworkflowsciyml"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The ruleset on `main` is a repository setting, whose request body the plan holds.",
            "ref": "plan.md#65-outside-the-tree-the-ruleset-on-main",
            "excerpt": {
              "ref": "plan.md#65-outside-the-tree-the-ruleset-on-main",
              "heading": "6.5 Outside the tree: the ruleset on `main`",
              "paragraph": "The request body of the ruleset. 5.5 says how to apply it and how to read it back. No other file of the repository holds it:",
              "hash": "4c358b45046e"
            }
          },
          {
            "text": "It is applied by hand once the three jobs have succeeded in a run on `main`.",
            "ref": "plan.md#55-the-ruleset-on-main",
            "excerpt": {
              "ref": "plan.md#55-the-ruleset-on-main",
              "heading": "5.5 The ruleset on `main`",
              "paragraph": "A repository setting, applied by hand after the merge, once the three jobs have each succeeded in the run of the push to `main`. GitHub asks that a required check has succeeded in the past seven days, and does not say whether that binds a ruleset made through its API. Made after that run, the ruleset meets it in either case.",
              "hash": "0eb539c5ec23"
            }
          },
          {
            "text": "It requires the three jobs on a branch that is up to date with `main`.",
            "ref": "plan.md#55-the-ruleset-on-main",
            "excerpt": {
              "ref": "plan.md#55-the-ruleset-on-main",
              "heading": "5.5 The ruleset on `main`",
              "paragraph": "A repository setting, applied by hand after the merge, once the three jobs have each succeeded in the run of the push to `main`. GitHub asks that a required check has succeeded in the past seven days, and does not say whether that binds a ruleset made through its API. Made after that run, the ruleset meets it in either case.",
              "hash": "0eb539c5ec23"
            }
          },
          {
            "text": "It allows merge commits alone.",
            "ref": "plan.md#55-the-ruleset-on-main",
            "excerpt": {
              "ref": "plan.md#55-the-ruleset-on-main",
              "heading": "5.5 The ruleset on `main`",
              "paragraph": "A repository setting, applied by hand after the merge, once the three jobs have each succeeded in the run of the push to `main`. GitHub asks that a required check has succeeded in the past seven days, and does not say whether that binds a ruleset made through its API. Made after that run, the ruleset meets it in either case.",
              "hash": "0eb539c5ec23"
            }
          }
        ],
        "defense": "A repository setting that no file in the tree can set. Made after the three jobs have succeeded on `main`, it meets GitHub's demand that a required check has succeeded recently, however that binds a ruleset made through the API. Until then the jobs run and gate nothing.",
        "steps": [
          {
            "id": "ruleset",
            "what": "After the merge, once each job has succeeded on `main`, apply the ruleset with the body the plan holds, and read it back.",
            "check": "the read-back shows no bypass actor, four rules, exactly the three checks, strict, merge commits alone",
            "link": "plan.md#55-the-ruleset-on-main"
          }
        ],
        "tests": [],
        "risks": [
          "The ruleset is strict: a branch another merge has overtaken is updated, and its checks run again, before it merges.",
          "With no bypass actor, a change to the workflow that fails every job cannot merge until its own run passes."
        ],
        "source": "plan.md §5.5, §6.5",
        "link": "plan.md#55-the-ruleset-on-main"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`plan.md` section 6.5 holds the ruleset's request body, and section 5.5 how to apply it and read it back; no file of the tree holds it.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The acceptance criteria of [#5][i5], in their order.",
              "hash": "fd1193c303e1"
            }
          },
          {
            "text": "It was not applied at the merge: applying it once the three jobs have succeeded in the run of the push to `main`, then reading it back, is a follow-up this unit leaves.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The other two follow-ups of `plan.md` section 13 are `pages.yml`, which is [#13][i13]'s own work (section 4), and the action pins, which stay a known gap (section 8).",
              "hash": "7c6dfe33cc8c"
            }
          },
          {
            "text": "The body requires the three jobs, `Build (gradlew build)`, `API docs (Dokka)` and `Plugin tests (TestKit)`, on a branch up to date with `main`; the workflow's jobs carry those names.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build` and [#4][i4] `test-harness` have landed, and this unit's seams with them are pinned to their code as built. What each later unit takes from this one is the parent's section 6; the values this unit fixes at each seam are in `plan.md` section 12.",
              "hash": "09eeba23f7bb"
            }
          },
          {
            "text": "The body allows merge commits alone; until it is applied, `main` takes a direct push, a squash merge and a rebase merge.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The other two follow-ups of `plan.md` section 13 are `pages.yml`, which is [#13][i13]'s own work (section 4), and the action pins, which stay a known gap (section 8).",
              "hash": "7c6dfe33cc8c"
            }
          }
        ]
      }
    },
    {
      "id": "release-workflow",
      "group": "Left for later",
      "name": "A release workflow",
      "system": "continuous-integration",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no release workflow, and the design gives it none. A release goes through the organization's release process instead.",
        "evidence": [
          "#1's `architecture.md:233` — there is no release workflow; a release goes through the organization's release process",
          "#1's `architecture.md:546` — the CI system does not own releases"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "no-release-workflow",
          "name": "No release workflow",
          "summary": "The workflow builds and tests only; releases follow the organization's release process.",
          "verdict": "accepted",
          "why": "The design keeps releases out of the repository's workflows.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The repository gets no release workflow, because a release goes through the organization's release process.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A release workflow. A release goes through the organization's release process, as the architecture's section 4 says. · Automatic moves of the action pins. They move by hand, as CONTRIBUTING says. The `.github/dependabot.yml` of the architecture's F10 comes after the first release and moves the pinned release of the framework, nothing else. · A secret scan workflow, as KotlinBottools has. · Windows or macOS jobs. Every job runs on one Linux runner. · `pages.yml` and the Pages source: [#13][i13]. · Applying the ruleset as part of the tree's change. It is a repository setting, applied by hand …",
              "hash": "e95e6c0f7f0c"
            }
          }
        ],
        "defense": "Nothing to build: a release goes through the organization's release process, and the design gives the repository no release workflow.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No release workflow was added: `ci.yml` is the repository's one workflow, and it builds and tests only.",
            "state": "as-planned",
            "ref": "consequences.md#2-blast-radius-in-this-repository",
            "excerpt": {
              "ref": "consequences.md#2-blast-radius-in-this-repository",
              "heading": "2. Blast radius in this repository",
              "paragraph": "New: `.github/workflows/ci.yml`, the repository's first workflow, and `WorkflowsGatingTest` in `build-logic`. · Changed at the root: `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, which run nothing and print one line each (`plan.md` section 5.2). · Changed in `build-logic/`: the workflow folder is an input of `gatingTest` and `test`, so a changed workflow runs both again. `RootBuildFilesGatingTest` compares the root's three tasks with `TestSet`. No convention, helper or constant changes. `test-harness`'s `integrationTest` and `nonfunctionalTest` take …",
              "hash": "b51b6768ebee"
            }
          }
        ]
      }
    },
    {
      "id": "other-systems",
      "group": "Left for later",
      "name": "Jobs on Windows or macOS",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml",
      "gap": {
        "kind": "risk",
        "summary": "Every job runs on one Linux runner. The harness has one operating-system branch, a junction on Windows and a symbolic link elsewhere, so the hosted jobs reach only the second and the first is tested on a contributor's machine alone.",
        "evidence": [
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ProjectWorkspaceNonFunctionalTest.kt:33` — a junction on Windows, a symbolic link elsewhere",
          "`consequences.md` §8 — no job runs on Windows"
        ],
        "source": "plan.md §2, §4",
        "link": "plan.md#4-non-goals"
      },
      "options": [
        {
          "id": "linux-only",
          "name": "One Linux runner for every job",
          "summary": "The three jobs on `ubuntu-latest`, as KotlinBottools' workflow runs its own.",
          "verdict": "accepted",
          "why": "The plan gives no job another system.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "os-matrix",
          "name": "A matrix over Linux, Windows and macOS",
          "summary": "Each job run once on each hosted system.",
          "verdict": "declined",
          "why": "Left out of this unit's scope: every job runs on one Linux runner.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No job runs on Windows or macOS: every job runs on one Linux runner.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A release workflow. A release goes through the organization's release process, as the architecture's section 4 says. · Automatic moves of the action pins. They move by hand, as CONTRIBUTING says. The `.github/dependabot.yml` of the architecture's F10 comes after the first release and moves the pinned release of the framework, nothing else. · A secret scan workflow, as KotlinBottools has. · Windows or macOS jobs. Every job runs on one Linux runner. · `pages.yml` and the Pages source: [#13][i13]. · Applying the ruleset as part of the tree's change. It is a repository setting, applied by hand …",
              "hash": "e95e6c0f7f0c"
            }
          }
        ],
        "defense": "A scope the plan leaves alone. The Windows branch of the harness stays tested on a contributor's machine, as the known gaps record.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The three jobs run on `ubuntu-latest` and none on Windows or macOS; the junction the harness makes on Windows stays tested on a contributor's machine alone, a known gap.",
            "state": "as-planned",
            "ref": "consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "No test compares the ruleset with the tree. `WorkflowsGatingTest` holds the three names as text, because it cannot read GitHub's settings. A name changed in the ruleset alone shows as a check that never reports. · A workflow file that only GitHub finds invalid. The gating tests read `ci.yml` as text, and no YAML parser or schema is on their classpath. A mistake they do not look for shows as a workflow-file error on the pull request. · A command's second line is not read. `WorkflowsGatingTest` reads each Gradle command of `ci.yml` to the end of its line. YAML lets a `run:` value go on to a …",
              "hash": "8977e2c96e4e"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published. The repository gains its first workflow: every push and pull request to `main` runs the build, the API documentation and the sets that start nested builds, on a fresh Linux runner with a JDK 21. The root gains a task for each of those three sets, so a command can name a set before any module declares it, and a later module joins the jobs by declaring its sets. The ruleset that makes the three jobs required on `main` is applied by hand after the merge.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`: a `build:`, `ci:` or `docs:` change moves no version"
    },
    "downstream": [
      {
        "who": "Anyone pushing or opening a pull request to `main`",
        "kind": "operator",
        "system": "continuous-integration",
        "effect": "additive",
        "summary": "Each push and pull request runs the build, the API documentation and the nested-build sets, each job on a fresh Linux runner with a JDK 21; a change to documents or board files alone runs them too. Once the ruleset is on, a pull request waits for the three jobs on a branch up to date with `main`, and merges by a merge commit only.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "Anyone running the nested-build sets at the root",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "`./gradlew e2eTest`, which failed for want of the task, passes and says where the set runs. An option that only test tasks have, `--tests` and `--fail-fast` among them, now fails on the bare names `integrationTest`, `e2eTest` and `nonfunctionalTest`; a filtered run names the module's task.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-logic`",
        "kind": "system",
        "system": "repository-build",
        "effect": "additive",
        "summary": "Gains `WorkflowsGatingTest` and one test in `RootBuildFilesGatingTest`; the workflow folder becomes an input of its gating and `test` tasks, so a changed workflow runs them again. No convention, helper or constant changes. `test-harness` changes in nothing, but its two nested-build tasks take `build-logic`'s build script as an input, so they run again once.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The repository's Actions cache",
        "kind": "repository",
        "system": "continuous-integration",
        "effect": "additive",
        "summary": "Fills from runs on `main` with the jobs' Gradle homes. The TestKit home is not in it, so the plugin-test job downloads about 1 GB on every run.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#6 to #14, the later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Each module joins the jobs by declaring its test sets and, when it is published, by its own Dokka task, with no edit to the workflow. From the base plugin on, the API documentation job renders each published module's pages; the nested-build sets of the plugins add to the plugin-test job's time; the acceptance tests are the first to declare `e2e` and measure the job's time again; the project site's workflow comes under the pin test the day it exists.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A unit that adds a module",
        "system": "continuous-integration",
        "need": "none",
        "summary": "It declares its test sets, and its Dokka task when it is published; the workflow takes it with no edit.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A change that renames a job",
        "system": "continuous-integration",
        "need": "required",
        "summary": "It takes the ruleset on `main`, `WorkflowsGatingTest` and `CONTRIBUTING.md` with it: a job renamed alone leaves `main` requiring a check that never reports.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A test that needs a JDK other than 21",
        "system": "continuous-integration",
        "need": "required",
        "summary": "It adds that JDK to the workflow and to the test of the jobs' JDK in the same change; the markers' consumer proof on Java 11 may be the first.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A later workflow file",
        "system": "continuous-integration",
        "need": "required",
        "summary": "It pins every action to a commit with its release on the same line, or `WorkflowsGatingTest` fails, and states its own permissions, since the repository's default token may write.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Anyone running one test of a nested-build set",
        "system": "repository-build",
        "need": "required",
        "summary": "A filter goes on the module's task path, `./gradlew :test-harness:integrationTest --tests \"*NestedBuildSmokeIntegrationTest\"`, not on the bare set name.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "A change that adds a Gradle command to `ci.yml`, or an option to one",
        "system": "continuous-integration",
        "need": "required",
        "summary": "It changes `WorkflowsGatingTest` with it: the test holds `ci.yml` to three Gradle commands, each on its step's `run:` line, with `--stacktrace` and `--continue` as their only options.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [
      {
        "what": "A change that adds a Gradle command to `ci.yml`, or an option to one, changes `WorkflowsGatingTest` with it: `ci.yml` holds three Gradle commands, each on its step's `run:` line, with `--stacktrace` and `--continue` as their only options.",
        "why": "A test beyond the plan's nine holds the commands to that form, so a command in a named step or a block, or an option that leaves work out, fails the gating set.",
        "when": "Correction after Quality Review 1",
        "ref": "final-implementation.md#deviations",
        "entry": "adaptation.5",
        "system": "continuous-integration"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md",
    "dump": {
      "computed": {
        "base": "753b937",
        "merge": "0bc78d2",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "updated": "2026-12-13T11:38:28Z",
    "added": [
      {
        "class": "WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
        "tests": 11,
        "stage": "workflow",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        },
        "rows": [
          "job-names-agreement",
          "workflow-hardening"
        ]
      }
    ],
    "amended": [
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 14,
        "stage": "set-tasks",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "BrandingGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "TestEnvironmentGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "NestedBuildSmokeIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 19,
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "KotlinModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "NestedBuildNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "PluginSourceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "PomFileNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "ProjectWorkspaceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "ResolutionReportNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "SampleProjectNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "TestReportsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      },
      {
        "class": "ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-13T11:36:35Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-13",
    "items": [
      {
        "issue": 3,
        "title": "The repository's own build",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 4,
        "title": "The TestKit harness",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 5,
        "title": "Continuous integration",
        "state": "OPEN"
      },
      {
        "issue": 6,
        "title": "The base plugin",
        "state": "OPEN"
      },
      {
        "issue": 7,
        "title": "The JVM library plugin",
        "state": "OPEN"
      },
      {
        "issue": 8,
        "title": "The publishing plugin: publication and API documentation",
        "state": "OPEN"
      },
      {
        "issue": 9,
        "title": "The published-output checks",
        "state": "OPEN"
      },
      {
        "issue": 10,
        "title": "The published version catalog",
        "state": "OPEN"
      },
      {
        "issue": 11,
        "title": "The markers module",
        "state": "OPEN"
      },
      {
        "issue": 12,
        "title": "The acceptance tests",
        "state": "OPEN"
      },
      {
        "issue": 13,
        "title": "The project site",
        "state": "OPEN"
      },
      {
        "issue": 14,
        "title": "The first release",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The Gap of the Row on the runner's JDK 21 said GitHub's hosted images set `JAVA_HOME` to a JDK 17. This unit's research found that `ubuntu-latest` has been the Ubuntu 26.04 image since November 2026, whose default is a JDK 25, with a JDK 21 installed beside it; a JDK 17 was the default of the 24.04 image. The summary now names the JDK 25, and the evidence from the test harness's consequences says when it was written.",
        "when": "2026-12-13"
      },
      {
        "what": "The option of the plugin-test job's Row that splits the job by test set said KotlinBottools' workflow splits its nested-build job. It does not: its one job, `build-logic (TestKit)`, runs every nested-build set in one command (research/README.md, the plugin-test job; research/nested-build-job.md, F1). The option's summary now says what the split is, a matrix over the set names behind one job that carries the required name, as plan.md §5.4 has it; its name, verdict and why are unchanged.",
        "when": "2026-12-13"
      }
    ]
  },
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "continuous-integration": "../../../dashboards/continuous-integration/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html"
    }
  }
}
);
