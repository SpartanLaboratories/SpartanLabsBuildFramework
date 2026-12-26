/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 46,
  "slug": "46-nested-builds-maven-central-429",
  "folder": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429",
  "kind": "issue",
  "title": "Nested builds maven central 429",
  "issueTitle": "CI on main fails at a66ec8b: Plugin tests (TestKit) nested builds get HTTP 429 from Maven Central",
  "function": "Maven Central refuses the CI jobs' requests for rate, and the jobs have nowhere else to get their dependencies. The nested builds of the plugin tests start from an empty Gradle home and download everything they resolve in each run; on `main`, two runs failed at `Plugin tests (TestKit)` with HTTP 429, on 2026-12-20 and 2026-12-24. The `API docs (Dokka)` job, which starts no nested build, failed on the same answer once, on 2026-12-22. The fix the issue proposes: let the builds resolve from the machine, through a shared read-only dependency cache or a repository mirror, or, as a smaller step, retry once a set that failed only on a 429. A bug fix to continuous integration.",
  "status": "built",
  "sized": "2026-12-25T16:52:29Z",
  "parent": null,
  "fixOf": {
    "issue": 5,
    "title": "Continuous integration",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-46-testkit-maven-central-429",
  "baseline": {
    "ref": "main",
    "sha": "5ef76dd68df79b1b0e955bc1a527a2975a114a3c",
    "date": "2026-12-24"
  },
  "asBuilt": {
    "sha": "988ddeaff5c4b809a74939cb2aabf71f2b34bcc3",
    "merge": "988ddeaff5c4b809a74939cb2aabf71f2b34bcc3",
    "pr": 75,
    "date": "2026-12-25",
    "at": "2026-12-25T19:48:46Z",
    "footprint": {
      "computed": {
        "base": "f7a4726",
        "merge": "988ddea",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 55,
        "add": 24467,
        "del": 8152,
        "byKind": {
          "tests": {
            "files": 4,
            "add": 290,
            "del": 11
          },
          "build": {
            "files": 4,
            "add": 71,
            "del": 12
          },
          "documents": {
            "files": 7,
            "add": 453,
            "del": 8
          },
          "boards": {
            "files": 40,
            "add": 23653,
            "del": 8121
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 44,
          "add": 24085,
          "del": 8121,
          "kinds": {
            "documents": 432,
            "boards": 31774
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 22345,
              "del": 7335,
              "kinds": {
                "documents": 432,
                "boards": 29248
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 13,
                  "add": 19498,
                  "del": 5108,
                  "kinds": {
                    "documents": 432,
                    "boards": 24174
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/5-ci/",
                      "files": 7,
                      "add": 12769,
                      "del": 0,
                      "kinds": {
                        "documents": 432,
                        "boards": 12337
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/14-first-release/",
                      "files": 3,
                      "add": 6023,
                      "del": 1368,
                      "kinds": {
                        "boards": 7391
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/65-roadmap-after-1-0-0/",
                  "files": 3,
                  "add": 33,
                  "del": 10,
                  "kinds": {
                    "boards": 43
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 25,
              "add": 1740,
              "del": 786,
              "kinds": {
                "boards": 2526
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/continuous-integration/",
                  "files": 4,
                  "add": 350,
                  "del": 126,
                  "kinds": {
                    "boards": 476
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 4,
                  "add": 268,
                  "del": 72,
                  "kinds": {
                    "boards": 340
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/markers/",
                  "files": 4,
                  "add": 216,
                  "del": 86,
                  "kinds": {
                    "boards": 302
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/base-plugin/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/project-site/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/published-output-checks/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/publishing-plugin/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-harness/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/version-catalog/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 3,
          "add": 243,
          "del": 13,
          "kinds": {
            "tests": 235,
            "build": 21
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 2,
              "add": 231,
              "del": 4,
              "kinds": {
                "tests": 235
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 2,
                  "add": 231,
                  "del": 4,
                  "kinds": {
                    "tests": 235
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 2,
                      "add": 231,
                      "del": 4,
                      "kinds": {
                        "tests": 235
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
          "path": "markers-core/",
          "files": 2,
          "add": 59,
          "del": 7,
          "kinds": {
            "tests": 66
          },
          "system": "markers",
          "children": [
            {
              "path": "markers-core/src/",
              "files": 2,
              "add": 59,
              "del": 7,
              "kinds": {
                "tests": 66
              },
              "system": "markers",
              "children": [
                {
                  "path": "markers-core/src/jvmTest/",
                  "files": 2,
                  "add": 59,
                  "del": 7,
                  "kinds": {
                    "tests": 66
                  },
                  "system": "markers",
                  "children": [
                    {
                      "path": "markers-core/src/jvmTest/kotlin/",
                      "files": 2,
                      "add": 59,
                      "del": 7,
                      "kinds": {
                        "tests": 66
                      },
                      "system": "markers"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": ".github/",
          "files": 2,
          "add": 56,
          "del": 0,
          "kinds": {
            "build": 56
          },
          "system": "continuous-integration",
          "children": [
            {
              "path": ".github/gradle/",
              "files": 1,
              "add": 47,
              "del": 0,
              "kinds": {
                "build": 47
              },
              "system": "continuous-integration"
            },
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 9,
              "del": 0,
              "kinds": {
                "build": 9
              },
              "system": "continuous-integration"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dashboard.html",
          "add": 7916,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/14-first-release/dashboard.html",
          "add": 2045,
          "del": 486,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/14-first-release/plan.js",
          "add": 1989,
          "del": 441,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/14-first-release/plan.json",
          "add": 1989,
          "del": 441,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/plan.js",
          "add": 2212,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/plan.json",
          "add": 2209,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 938,
          "del": 739,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 938,
          "del": 739,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 938,
          "del": 739,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 272,
          "del": 1276,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 217,
          "del": 1232,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 217,
          "del": 1232,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 390,
          "del": 188,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 354,
          "del": 156,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/continuous-integration/index.html",
          "add": 184,
          "del": 72,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/continuous-integration/content.json",
          "add": 150,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/plan.md",
          "add": 191,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 143,
          "del": 45,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/markers/index.html",
          "add": 117,
          "del": 52,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/superseded/plan-2026-12-25.md",
          "add": 151,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt",
          "add": 142,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/repository-build/content.json",
          "add": 119,
          "del": 22,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/markers/content.json",
          "add": 90,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
          "add": 89,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/final-implementation.md",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": ".github/gradle/maven-central-mirror.init.gradle.kts",
          "add": 47,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "continuous-integration"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersConsumersGatingTest.kt",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/project-site/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/index.html",
          "add": 18,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 12,
          "del": 9,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/MarkersConsumers.kt",
          "add": 14,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/consequences.md",
          "add": 20,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/dashboard.html",
          "add": 15,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/continuous-integration/workspace.dsl",
          "add": 12,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 11,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 8,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/markers/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/plan.js",
          "add": 9,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/plan.json",
          "add": 9,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": ".github/workflows/ci.yml",
          "add": 9,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "continuous-integration"
        },
        {
          "path": "README.md",
          "add": 5,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/continuous-integration/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 5,
        "add": 16,
        "del": 7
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
      "slug": "markers",
      "name": "Markers",
      "status": "built",
      "board": "docs/dashboards/markers/index.html",
      "slot": 7,
      "top": "Markers"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-25T19:53:10Z",
    "updated": "2026-12-25T19:53:10Z",
    "detail": "Landed in PR #75.",
    "steps": [
      "sizing",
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
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-25T17:40:55Z"
    },
    "stages": [
      {
        "id": "fix",
        "name": "The mirror script, the workflow step and their tests, test-first",
        "state": "done",
        "rows": [
          "nested-build-downloads",
          "job-downloads",
          "workflow-test"
        ],
        "started": "2026-12-25T17:28:00Z",
        "finished": "2026-12-25T17:34:54Z",
        "report": "The regression tests failed before the fix and pass after it. The check on hosted runners comes with the pull request."
      }
    ],
    "remediation": {
      "pass": 4,
      "route": "on-the-spot"
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-25T19:53:10Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T16:52:29Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-25T16:52:29Z",
          "ended": "2026-12-25T17:12:00Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-25T16:52:29Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-25T16:52:29Z"
          },
          "held": true,
          "asked": [
            {
              "text": "Which source should the builds in continuous integration ask for dependencies first?",
              "options": [
                "Google's mirror of Maven Central, with Maven Central behind it",
                "Gradle's read-only dependency cache, filled by each job's own build",
                "A repository manager the organization hosts"
              ],
              "answer": "Google's mirror of Maven Central first, with Maven Central behind it.",
              "asked": "2026-12-25T17:12:00Z",
              "answered": "2026-12-25T17:22:39Z"
            }
          ]
        },
        {
          "since": "2026-12-25T17:22:39Z",
          "ended": "2026-12-25T17:23:43Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T17:22:39Z"
          },
          "detail": "Builds in continuous integration will ask Google's mirror of Maven Central first, with Maven Central behind it.",
          "plan": {
            "state": "writing",
            "since": "2026-12-25T16:52:29Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-25T17:23:43Z",
          "ended": "2026-12-25T17:28:00Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-25T17:23:43Z"
          },
          "detail": "The plan has every build of a continuous integration job ask Google's mirror of Maven Central first, through a Gradle init script.",
          "branch": "fix/issue-46-testkit-maven-central-429"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-25T17:28:00Z",
          "ended": "2026-12-25T17:35:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T17:34:54Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "The regression tests failed before the fix and pass after it. The check on hosted runners comes with the pull request.",
          "stages": [
            {
              "id": "fix",
              "name": "The mirror script, the workflow step and their tests, test-first",
              "state": "done",
              "rows": [
                "nested-build-downloads",
                "job-downloads",
                "workflow-test"
              ],
              "started": "2026-12-25T17:28:00Z",
              "finished": "2026-12-25T17:34:54Z",
              "report": "The regression tests failed before the fix and pass after it. The check on hosted runners comes with the pull request."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-25T17:35:30Z",
          "ended": "2026-12-25T17:40:55Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T17:35:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T17:40:55Z",
              "findings": {
                "test": 1,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/ca070e8d/tests/index.html",
              "note": "Changes requested on 2 findings, 1 on the code and 1 on the tests, 1 of them minor. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The nested build of the markers' end-to-end test names Maven Central in its build script, which the mirror script leaves alone as planned, so it still asks Maven Central for its dependencies. On the tests, only the integration test reads the mirror script, and that set does not run before a commit. The test check ran 32 test classes of `build-logic`: 238 tests passed (84 gating, 114 component, 2 integration, 26 deterministic, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The plan is re-passed to settle how that sample build asks the mirror, and the fixes are made beside it, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-25T17:54:30Z",
          "ended": "2026-12-25T18:26:22Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T17:54:30Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:26:22Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/949b5d33/tests/index.html",
              "note": "Changes requested on 2 findings, both on the tests, 1 of them minor; the code check passed. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The gating tests, which run before a commit, hold too little of what puts the mirror first. `WorkflowsGatingTest` reads only the mirror's address in the script, so the script could stop using the mirror and the test would still pass. `MarkersConsumersGatingTest` looks only for the place where the markers' sample reads that address, so the sample could stop taking the mirror and the test would still pass. The test check ran 18 test classes of `build-logic` and `markers-core`: 116 tests passed (95 gating, 9 component, 3 integration, 9 end-to-end), none failed, and 4 integration tests were skipped, as they run on Linux only. The fixes follow, then Quality Review 3, the last one the run allows."
            }
          ]
        },
        {
          "since": "2026-12-25T18:28:50Z",
          "ended": "2026-12-25T18:34:24Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T18:28:50Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:34:24Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dda89436/tests/index.html",
              "note": "Changes requested on 1 finding, on the tests; the code check passed. It touches one Row, the workflow's gating test. `WorkflowsGatingTest`, which runs before a commit, holds the mirror's address, the system property and the block that runs on the settings, but not the body of the function that puts the mirror first. That body could stop doing so and the test would still pass. The test check ran 38 test classes of `build-logic` and `markers-core`: 268 tests passed (95 gating, 123 component, 3 integration, 26 deterministic, 9 end-to-end, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The fix follows, then Quality Review 4: the user has allowed more than three review passes in this repository."
            }
          ]
        },
        {
          "since": "2026-12-25T18:36:20Z",
          "ended": "2026-12-25T18:42:41Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T18:36:20Z",
            "note": "Quality Review 4: running"
          },
          "detail": "Quality Review 4 running.",
          "qa": [
            {
              "pass": 4,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:42:41Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/f2745465/tests/index.html",
              "note": "Changes requested on 1 finding, a minor one on the tests; the code check passed. It touches one Row, the workflow's gating test. The mirror script is in the list of files whose changes rerun the tests that read them, but no test held that entry. Had it been dropped, a change to the script would not have rerun them. The test check ran 31 test classes of `build-logic` and `markers-core`: 235 tests passed (95 gating, 114 component, 26 deterministic), none failed and none were skipped. The integration, end-to-end and nonfunctional tests were not run again. The fix, one more test in `WorkflowsGatingTest`, is made on the spot with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-25T17:40:55Z",
          "ended": "2026-12-25T17:54:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T17:54:16Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The sample build takes the mirror's address, and a test that runs before a commit holds the script to it. The new tests failed before and pass after.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Settle how the sample build that names Maven Central asks the mirror",
                "state": "done",
                "started": "2026-12-25T17:40:55Z",
                "finished": "2026-12-25T17:51:44Z",
                "report": "The sample build reads the mirror's address from a system property that the mirror script sets, and asks it before Maven Central."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-25T17:40:55Z",
                "finished": "2026-12-25T17:54:16Z",
                "report": "The sample build takes the mirror's address, and a test that runs before a commit holds the script to it. The new tests failed before and pass after."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-25T17:54:16Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T17:40:55Z",
              "findings": {
                "test": 1,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/ca070e8d/tests/index.html",
              "note": "Changes requested on 2 findings, 1 on the code and 1 on the tests, 1 of them minor. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The nested build of the markers' end-to-end test names Maven Central in its build script, which the mirror script leaves alone as planned, so it still asks Maven Central for its dependencies. On the tests, only the integration test reads the mirror script, and that set does not run before a commit. The test check ran 32 test classes of `build-logic`: 238 tests passed (84 gating, 114 component, 2 integration, 26 deterministic, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The plan is re-passed to settle how that sample build asks the mirror, and the fixes are made beside it, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-25T18:26:22Z",
          "ended": "2026-12-25T18:28:50Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T18:28:39Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The tests that run before a commit now hold the mirror's wiring and the sample's use of it, and each fails when its fault is introduced.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-25T18:26:22Z",
                "finished": "2026-12-25T18:28:39Z",
                "report": "The tests that run before a commit now hold the mirror's wiring and the sample's use of it, and each fails when its fault is introduced."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-25T18:28:39Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:26:22Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/949b5d33/tests/index.html",
              "note": "Changes requested on 2 findings, both on the tests, 1 of them minor; the code check passed. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The gating tests, which run before a commit, hold too little of what puts the mirror first. `WorkflowsGatingTest` reads only the mirror's address in the script, so the script could stop using the mirror and the test would still pass. `MarkersConsumersGatingTest` looks only for the place where the markers' sample reads that address, so the sample could stop taking the mirror and the test would still pass. The test check ran 18 test classes of `build-logic` and `markers-core`: 116 tests passed (95 gating, 9 component, 3 integration, 9 end-to-end), none failed, and 4 integration tests were skipped, as they run on Linux only. The fixes follow, then Quality Review 3, the last one the run allows."
            }
          ]
        },
        {
          "since": "2026-12-25T18:34:24Z",
          "ended": "2026-12-25T18:36:20Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T18:36:10Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The test that runs before a commit now compares the whole mirror script with the expected statements, and fails for each fault tried.",
          "remediation": {
            "pass": 3,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "started": "2026-12-25T18:34:24Z",
                "finished": "2026-12-25T18:36:10Z",
                "report": "The test that runs before a commit now compares the whole mirror script with the expected statements, and fails for each fault tried."
              },
              {
                "id": "review",
                "name": "Quality Review 4",
                "state": "current",
                "started": "2026-12-25T18:36:10Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:34:24Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dda89436/tests/index.html",
              "note": "Changes requested on 1 finding, on the tests; the code check passed. It touches one Row, the workflow's gating test. `WorkflowsGatingTest`, which runs before a commit, holds the mirror's address, the system property and the block that runs on the settings, but not the body of the function that puts the mirror first. That body could stop doing so and the test would still pass. The test check ran 38 test classes of `build-logic` and `markers-core`: 268 tests passed (95 gating, 123 component, 3 integration, 26 deterministic, 9 end-to-end, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The fix follows, then Quality Review 4: the user has allowed more than three review passes in this repository."
            }
          ]
        },
        {
          "since": "2026-12-25T18:42:41Z",
          "ended": "2026-12-25T18:44:33Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T18:42:41Z",
            "note": "Quality Review 4: changes-requested"
          },
          "detail": "The code review passed. One minor gap, a test that holds the mirror script as a declared input of the tests, is fixed on the spot with no further pass.",
          "remediation": {
            "pass": 4,
            "route": "on-the-spot"
          },
          "qa": [
            {
              "pass": 4,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:42:41Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/f2745465/tests/index.html",
              "note": "Changes requested on 1 finding, a minor one on the tests; the code check passed. It touches one Row, the workflow's gating test. The mirror script is in the list of files whose changes rerun the tests that read them, but no test held that entry. Had it been dropped, a change to the script would not have rerun them. The test check ran 31 test classes of `build-logic` and `markers-core`: 235 tests passed (95 gating, 114 component, 26 deterministic), none failed and none were skipped. The integration, end-to-end and nonfunctional tests were not run again. The fix, one more test in `WorkflowsGatingTest`, is made on the spot with no further review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-25T18:44:33Z",
          "ended": "2026-12-25T19:36:53Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-25T19:35:32Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-25T18:44:33Z",
                "finished": "2026-12-25T19:02:45Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-25T19:02:45Z",
                "finished": "2026-12-25T19:18:30Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-25T19:18:30Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-25T19:18:30Z",
                "finished": "2026-12-25T19:28:00Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-25T19:28:00Z",
                "finished": "2026-12-25T19:26:45Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-25T19:27:24Z",
                "finished": "2026-12-25T19:32:58Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-25T19:32:58Z",
                "finished": "2026-12-25T19:35:32Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-25T19:36:53Z",
          "ended": "2026-12-25T19:37:40Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-25T19:36:53Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-25T19:37:40Z",
          "ended": "2026-12-25T19:53:10Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-25T19:49:52Z"
          },
          "detail": "Landed in PR #75."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T17:40:55Z",
        "findings": {
          "test": 1,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/ca070e8d/tests/index.html",
        "note": "Changes requested on 2 findings, 1 on the code and 1 on the tests, 1 of them minor. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The nested build of the markers' end-to-end test names Maven Central in its build script, which the mirror script leaves alone as planned, so it still asks Maven Central for its dependencies. On the tests, only the integration test reads the mirror script, and that set does not run before a commit. The test check ran 32 test classes of `build-logic`: 238 tests passed (84 gating, 114 component, 2 integration, 26 deterministic, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The plan is re-passed to settle how that sample build asks the mirror, and the fixes are made beside it, then Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T18:26:22Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 1
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/949b5d33/tests/index.html",
        "note": "Changes requested on 2 findings, both on the tests, 1 of them minor; the code check passed. They touch two Rows: where the nested builds get their dependencies, and the workflow's gating test. The gating tests, which run before a commit, hold too little of what puts the mirror first. `WorkflowsGatingTest` reads only the mirror's address in the script, so the script could stop using the mirror and the test would still pass. `MarkersConsumersGatingTest` looks only for the place where the markers' sample reads that address, so the sample could stop taking the mirror and the test would still pass. The test check ran 18 test classes of `build-logic` and `markers-core`: 116 tests passed (95 gating, 9 component, 3 integration, 9 end-to-end), none failed, and 4 integration tests were skipped, as they run on Linux only. The fixes follow, then Quality Review 3, the last one the run allows."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T18:34:24Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dda89436/tests/index.html",
        "note": "Changes requested on 1 finding, on the tests; the code check passed. It touches one Row, the workflow's gating test. `WorkflowsGatingTest`, which runs before a commit, holds the mirror's address, the system property and the block that runs on the settings, but not the body of the function that puts the mirror first. That body could stop doing so and the test would still pass. The test check ran 38 test classes of `build-logic` and `markers-core`: 268 tests passed (95 gating, 123 component, 3 integration, 26 deterministic, 9 end-to-end, 12 nonfunctional), none failed, and 4 integration tests were skipped, as they run on Linux only. The fix follows, then Quality Review 4: the user has allowed more than three review passes in this repository."
      },
      {
        "pass": 4,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T18:42:41Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/f2745465/tests/index.html",
        "note": "Changes requested on 1 finding, a minor one on the tests; the code check passed. It touches one Row, the workflow's gating test. The mirror script is in the list of files whose changes rerun the tests that read them, but no test held that entry. Had it been dropped, a change to the script would not have rerun them. The test check ran 31 test classes of `build-logic` and `markers-core`: 235 tests passed (95 gating, 114 component, 26 deterministic), none failed and none were skipped. The integration, end-to-end and nonfunctional tests were not run again. The fix, one more test in `WorkflowsGatingTest`, is made on the spot with no further review."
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
    "asked": [
      {
        "step": "plan",
        "text": "Which source should the builds in continuous integration ask for dependencies first?",
        "options": [
          "Google's mirror of Maven Central, with Maven Central behind it",
          "Gradle's read-only dependency cache, filled by each job's own build",
          "A repository manager the organization hosts"
        ],
        "answer": "Google's mirror of Maven Central first, with Maven Central behind it.",
        "asked": "2026-12-25T17:12:00Z",
        "answered": "2026-12-25T17:22:39Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-25T17:12:00Z",
        "ended": "2026-12-25T17:22:39Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-25T18:44:33Z",
          "finished": "2026-12-25T19:02:45Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-25T19:02:45Z",
          "finished": "2026-12-25T19:18:30Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-25T19:18:30Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-25T19:18:30Z",
          "finished": "2026-12-25T19:28:00Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-25T19:28:00Z",
          "finished": "2026-12-25T19:26:45Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-25T19:27:24Z",
          "finished": "2026-12-25T19:32:58Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-25T19:32:58Z",
          "finished": "2026-12-25T19:35:32Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-25",
      "ref": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46",
      "note": "no research step: the gaps from the issue, the failed runs' reports and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "no architecture step: the options from plan.md §3 and §4"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "every build of a CI job asks Google's mirror of Maven Central first, with Maven Central behind it"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-25",
      "ref": "PR #75",
      "note": "merged as 988ddea"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (which source the builds in continuous integration ask for dependencies first)"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Branch `fix/issue-46-testkit-maven-central-429` cut; implementation starts at fix"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Implementation done (1 stage); Quality Review next"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: changes requested, 2 findings (1 minor, 1 other; 1 test, 1 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Settle how the sample build that names Maven Central asks the mirror | Fixes for Quality Review 1's findings"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (1 minor, 1 other; 2 test)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 2: Fixes for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 3: Fixes for Quality Review 3's findings current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; Quality Review 4 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 4: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 4: changes requested, 1 finding (1 minor; 1 test)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landed in PR #75, merge 988ddea",
      "ref": "PR #75"
    }
  ],
  "rows": [
    {
      "id": "nested-build-downloads",
      "group": "Code",
      "name": "Where the nested builds get their dependencies",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml, nested-build-set",
      "gap": {
        "kind": "bug",
        "summary": "Every nested build depends on Maven Central answering it. The nested builds share one Gradle home, `build/testkit/home`, which is empty on a hosted runner and is not among the folders the Gradle action caches, so each of the three jobs downloads all its nested builds resolve, in every run. When Maven Central answers 429, the builds that need `kotlin-stdlib`, `detekt-cli`, the Kotlin Gradle plugin or Dokka fail, and `Plugin tests (TestKit)`, a required check, fails with them. The longer retries in `gradle.properties` are the repository's own build's: nothing hands them to a nested build.",
        "evidence": [
          "run 50680122840 (push to `main`, a66ec8b, 2026-12-20): 27 tests failed over five test tasks; its reports hold the answer 429 for `kotlin-stdlib` 2.5.0, `detekt-cli`, the Kotlin Gradle plugin's modules and Dokka 2.3.1",
          "run 51486812388 (push to `main`, 2026-12-24), after the sets were split into a job each: `Nested builds (integrationTest)` failed 49 tests over four test tasks, its reports holding the same answer for the same modules",
          "`.github/workflows/ci.yml:69-95`: the `nested-build-set` job, whose one cache is `setup-gradle`'s",
          "`TestKitHomeLock.kt:42`, `:49`: the nested builds' home, the root's `build/testkit/home`",
          "`PluginSource.kt:39`, `:76`: a sample build's repository is `mavenCentral()`",
          "`gradle.properties:41-42`: the retries, 5 tries from 2 s; no sample build sets them (`SampleProject.kt:126-131` is their `gradle.properties`)"
        ],
        "source": "issue #46; #5's plan §5.1, which chose no cache of this home",
        "link": "../plan.md#51-the-workflow"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every nested build of a CI job asks Google's mirror of Maven Central before Maven Central and the Plugin Portal.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          },
          {
            "text": "What the mirror does not hold comes from the repository behind it.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          },
          {
            "text": "A Gradle init script adds the mirror to the repositories a build's settings name, and leaves a build script's own alone.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          },
          {
            "text": "Each job that runs Gradle copies the script into `build/testkit/home/init.d`, the nested builds' home, before its Gradle command.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          }
        ],
        "defense": "A fix to the CI workflow's surroundings, not to the builds themselves. An init script in a Gradle user home's `init.d` folder applies to every build run with that home, so one script covers the nested builds of every module, and a module that joins later needs no change. The nested builds' home still starts empty, so a run still proves that a cold home resolves.",
        "steps": [
          {
            "id": "3.1",
            "what": "Add the init script that puts Google's mirror first wherever a build's settings name Maven Central or the Plugin Portal.",
            "files": [
              ".github/gradle/maven-central-mirror.init.gradle.kts"
            ],
            "check": "the integration test of §4",
            "link": "plan.md#3-fix"
          },
          {
            "id": "3.2",
            "what": "In `nested-build-set`, directly before the Gradle command, add the step that installs the script into the nested builds' home, with a comment saying why.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`WorkflowsGatingTest`",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "integration — `MavenCentralMirrorIntegrationTest`, new: the order of the repositories a nested build ends up with",
          "gating — `WorkflowsGatingTest`: the step stands before each Gradle command and names the nested builds' home",
          "the pull request's CI run with the script installed, every job green"
        ],
        "risks": [
          "The mirror is not an officially supported Google product, and Gradle goes on to the next repository only on \"not found\": a 429 or a server error from the mirror fails the build. Removing the step restores Maven Central",
          "The mirror's files are trusted as Maven Central's are, over HTTPS, with no dependency verification; CI publishes no artifact",
          "If a new Gradle no longer compiles the script, every job fails at its settings, not silently"
        ],
        "source": "plan.md §3 items 1 and 2, §5",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "mirror-by-init-script",
          "name": "A mirror of Maven Central added by an init script",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "summary": "Google's copy of Maven Central, synced 12 times a day, asked before Maven Central and the Plugin Portal; a version released hours ago, which the mirror does not hold yet, still comes from the repository behind it. Checked on Gradle 9.7.1, with the configuration cache and isolated projects.",
          "source": "plan.md §3"
        },
        {
          "id": "read-only-dependency-cache",
          "name": "Gradle's read-only dependency cache",
          "why": "Incubating, read from a seeded copy, and a cold job stays on Maven Central.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3; #5's research on the nested-build job"
        },
        {
          "id": "nested-home-in-actions-cache",
          "name": "The nested builds' home in the Actions cache",
          "why": "About 1.1 GB an entry, and a run could pass that an empty home fails.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "retry-after-429",
          "name": "A retry after a 429",
          "why": "It adds requests to a repository that is refusing them, and needs a second Gradle command or continue-on-error, which the workflow's tests forbid.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The nested builds' home got the init script in every CI job that runs Gradle, so their settings list Google's mirror before Maven Central and the Plugin Portal. The markers' sample build, whose build scripts name Maven Central, put the mirror first itself.",
            "state": "amended"
          },
          {
            "text": "Maven Central and the Plugin Portal stayed in the list, behind the mirror, for what it does not hold.",
            "state": "as-planned"
          },
          {
            "text": "The script, `maven-central-mirror.init.gradle.kts`, changed only the repositories the settings name, and gave the mirror's address in the system property `buildframework.central.mirror` to a build script that names Maven Central itself.",
            "state": "amended"
          },
          {
            "text": "In `build`, `docs` and `nested-build-set`, the step directly before the Gradle command copied the script into `build/testkit/home/init.d`.",
            "state": "as-planned"
          }
        ],
        "files": [
          ".github/gradle/maven-central-mirror.init.gradle.kts",
          ".github/workflows/ci.yml",
          "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/MarkersConsumers.kt"
        ],
        "summary": null,
        "changes": [
          {
            "what": "The script also sets the system property `buildframework.central.mirror` to the mirror's address, and the two build scripts of the markers' sample project read it and ask the mirror before Maven Central.",
            "why": "Quality Review 1 found that the sample names Maven Central in its build scripts, which the script leaves alone, so that nested build still asked Maven Central for its dependencies.",
            "when": "Quality Review 1 fixes",
            "link": "plan.md#3-fix"
          },
          {
            "what": "The comments and the KDoc of the change say more than the plan lists. The mirror script says when it runs, what a failing mirror does and that the mirror's host is trusted for what the builds run; `ci.yml` says that each job trusts the mirror's files. No statement of the code differs for it.",
            "why": "They were brought to the organization's documentation levels.",
            "when": "Document",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "job-downloads",
      "group": "Code",
      "name": "Where the jobs' own builds get their dependencies",
      "system": "continuous-integration",
      "where": ".github/workflows/ci.yml, build and docs",
      "gap": {
        "kind": "bug",
        "summary": "A job with no nested build fails on the same answer. What the restored Gradle home does not hold, a job's own build requests from Maven Central, its only repository for dependencies. In `API docs (Dokka)` one 429 for the Kotlin Gradle plugin's jar made Gradle disable the repository for the rest of the build, so the next module, `kotlin-stdlib` 2.3.0, failed too and is the one the error names first. The retries in `gradle.properties` apply to this build and did not prevent it, so a remedy for the nested builds alone does not cover it.",
        "evidence": [
          "run 51119651591, first attempt (pull request #50, 2026-12-22): `API docs (Dokka)` failed on `./gradlew dokkaGeneratePublicationHtml` with 429 for `org.jetbrains.kotlin.jvm.gradle.plugin-2.5.0.jar`; the second attempt passed",
          "`.github/workflows/ci.yml:42-43`, `:64-65`: the `build` and `docs` jobs, `setup-gradle` with its default caching",
          "`.github/workflows/pages.yml:41-42`: the site's build runs the same Dokka command the same way",
          "`settings.gradle.kts:7`, `:14`: `mavenCentral()` alone, for plugins and dependencies",
          "`gradle.properties:41-42`: the retries, 5 tries from 2 s"
        ],
        "source": "issue #46, its comment on run 51119651591",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each job that runs Gradle copies the same init script into `~/.gradle/init.d`, so its own build and `build-logic` ask the mirror first.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          },
          {
            "text": "The site's workflow keeps resolving from Maven Central; giving it the step is a follow-up.",
            "ref": "plan.md#5-risks",
            "excerpt": {
              "ref": "plan.md#5-risks",
              "heading": "5. Risks",
              "paragraph": "The mirror is not an officially supported Google product. Gradle goes on to the next repository only on \"not found\", so a 429 or a server error from the mirror fails the build. Removing the step restores Central. · Until the mirror syncs a new release, that file comes from Maven Central. · The mirror's files are trusted as Central's are, over HTTPS, with no dependency verification. CI publishes no artifact, so nothing released is built from them. · A sample written later whose build scripts name Maven Central asks Central alone unless it takes the mirror's address. `CONTRIBUTING.md` says so; …",
              "hash": "5152b8708bc9"
            }
          }
        ],
        "defense": "The same script in the job's own Gradle home covers the failure that starts no nested build, the `API docs (Dokka)` job's. The three required checks keep their names and commands, and builds outside this workflow are untouched.",
        "steps": [
          {
            "id": "3.2",
            "what": "In `build`, `docs` and `nested-build-set`, the same step installs the script into `~/.gradle/init.d`, which serves the job's own build and `build-logic`; `plugin-tests` runs no Gradle and takes no step.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`WorkflowsGatingTest`",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`: the step before each of the three Gradle commands",
          "the pull request's CI run with the script installed, every job green"
        ],
        "risks": [
          "The site's workflow, `pages.yml`, can still meet the same 429; it is no required check, and none of its runs has failed on one",
          "The cached Gradle home holds Maven Central's metadata: the first run after the change asks the mirror for it again"
        ],
        "source": "plan.md §3 item 2, §5",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "mirror-by-init-script",
          "name": "A mirror of Maven Central added by an init script",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "summary": "One step copies one script into both of a job's Gradle homes, so every build of the job is covered, the included `build-logic` too.",
          "source": "plan.md §3"
        },
        {
          "id": "read-only-dependency-cache",
          "name": "Gradle's read-only dependency cache",
          "why": "Incubating, read from a seeded copy, and a cold job stays on Maven Central.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3; #5's research on the nested-build job"
        },
        {
          "id": "repository-manager",
          "name": "A repository manager the organization hosts",
          "why": "A service to run and secure.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The same step copied the script into `~/.gradle/init.d`, the home of the job's own build and of `build-logic`.",
            "state": "as-planned"
          },
          {
            "text": "`pages.yml`, the site's workflow, was left as it was, on Maven Central alone.",
            "state": "as-planned"
          }
        ],
        "files": [
          ".github/workflows/ci.yml"
        ]
      }
    },
    {
      "id": "workflow-test",
      "group": "Tests",
      "name": "The workflow's gating test",
      "system": "continuous-integration",
      "where": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
      "gap": {
        "kind": "missing",
        "summary": "No test says where a CI job's builds get their dependencies. `WorkflowsGatingTest` holds the jobs' names, commands, conditions, permissions and pins, and nothing of a cache or a mirror. It also holds `ci.yml` to three Gradle commands, two conditions and no `continue-on-error`, so a step that fills a cache with Gradle, or retries a set, does not pass it as it stands.",
        "evidence": [
          "`WorkflowsGatingTest.kt:74-83`: the only conditions are `failure()` and `always()`, and nothing continues on an error",
          "`WorkflowsGatingTest.kt:105-117`: the three commands, each compared whole",
          "`WorkflowsGatingTest.kt:187-196`: exactly three `./gradlew` in the file, with two options"
        ],
        "source": "the code at the baseline"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`WorkflowsGatingTest` asserts that the line directly before each job's Gradle command is the step that installs the script into both homes.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Each fails without its part of the fix and passes with it.",
              "hash": "99c9d2b5a7e3"
            }
          },
          {
            "text": "The same test asserts that the nested builds' home the step names is the one `TestKitHomeLock.kt` sets.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Each fails without its part of the fix and passes with it.",
              "hash": "99c9d2b5a7e3"
            }
          },
          {
            "text": "A new integration test of `build-logic` runs a nested build with the script and asserts the order of its repositories.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Each fails without its part of the fix and passes with it.",
              "hash": "99c9d2b5a7e3"
            }
          }
        ],
        "defense": "Two tests, since each sees what the other cannot: the gating test holds the step in the workflow, and the integration test shows the order Gradle ends up with. Both fail before the fix and pass after it.",
        "steps": [
          {
            "id": "4.1",
            "what": "Add the test of the step to `WorkflowsGatingTest`, and name the step in the class comment.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "4.2",
            "what": "Add the integration test, which runs one offline nested build on each of two samples: settings that name their plugin repository, and settings that name none.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-logic:integrationTest`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "3.3",
            "what": "Declare the script as an input of the tests that read the repository's files, and name its test in the integration task's description.",
            "files": [
              "build-logic/build.gradle.kts"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, a new test",
          "integration — `MavenCentralMirrorIntegrationTest`, new"
        ],
        "risks": [],
        "source": "plan.md §3 items 3 and 5, §4",
        "link": "plan.md#4-regression-test"
      },
      "options": [
        {
          "id": "workflow-and-behaviour-tests",
          "name": "A gating test of the workflow and an integration test that runs the script",
          "verdict": "accepted",
          "link": "plan.md#4-regression-test",
          "summary": "The gating test compares the line before each Gradle command with the step; the integration test asserts the mirror first for plugins and dependencies, a build script's own repository alone, and no mirror where the settings name neither Maven Central nor the Plugin Portal for dependencies.",
          "source": "plan.md §4"
        },
        {
          "id": "text-check-alone",
          "name": "A text check of the script alone",
          "why": "It would not show the order Gradle ends up with.",
          "verdict": "declined",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "A new test in `WorkflowsGatingTest` compared the line before each of the three Gradle commands with the whole step, both homes in it.",
            "state": "as-planned"
          },
          {
            "text": "The same test checked that `TestKitHomeLock.kt` sets `build/testkit/home`, the home the step names.",
            "state": "as-planned"
          },
          {
            "text": "`MavenCentralMirrorIntegrationTest` asserted the order of the repositories in three tests, each with an offline nested build of its own sample.",
            "state": "amended"
          }
        ],
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt",
          "build-logic/build.gradle.kts",
          "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersConsumersGatingTest.kt"
        ],
        "changes": [
          {
            "what": "The mirror script's test starts three offline nested builds, one for each of its tests, where the plan as first accepted says one.",
            "why": "Each test has a sample project of its own, and the samples differ in their settings or their build script. The third, a build script that takes the mirror's address from the system property, came with the fixes after Quality Review 1.",
            "when": "The mirror script, the workflow step and their tests; Quality Review 1 fixes",
            "link": "superseded/plan-2026-12-25.md#3-fix"
          },
          {
            "what": "`WorkflowsGatingTest` has a second new test: the script names Google's mirror, its address compared whole.",
            "why": "Quality Review 1 found that only the integration test read the script, and that set does not run before a commit. A missing script or a mistyped address now fails there and not first in CI.",
            "when": "Quality Review 1 fixes",
            "link": "plan.md#4-regression-test"
          },
          {
            "what": "`MarkersConsumersGatingTest`, new in `markers-core`, checks that each build script of the markers' sample reads the mirror's address ahead of Maven Central.",
            "why": "The sample puts the mirror first itself, so the script's own tests do not cover it.",
            "when": "Quality Review 1 fixes",
            "link": "plan.md#4-regression-test"
          },
          {
            "what": "The two gating tests assert more than the plan lists. `WorkflowsGatingTest` compares the whole mirror script, statement for statement and in order, with a copy of its own, not the mirror's address alone. `MarkersConsumersGatingTest` holds the whole line that reads the address and adds the mirror.",
            "why": "Quality Review 2 found that the script could stop using the mirror, or the markers' sample stop taking it, with both tests still passing. Quality Review 3 found that the function that puts the mirror first was still not held. A statement of the script changed, dropped or commented out now fails before a commit, and a change to the script changes the test's copy too.",
            "when": "Quality Review 2 fixes; Quality Review 3 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`WorkflowsGatingTest` has a third new test: the mirror script is in the list of files whose changes rerun the tests that read them.",
            "why": "Quality Review 4 found that no test held that entry. Without it, Gradle would not rerun those tests after a change to the script, and their earlier pass would stand.",
            "when": "Quality Review 4 fixes",
            "link": "final-implementation.md#deviations"
          }
        ],
        "summary": null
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
        "summary": "The contributor guide does not say what a 429 from Maven Central means for a run. Its one entry on a failed request is about a plugin reported as not found; it names a 403 and a dropped connection as causes, and says to re-run the job once. It says nothing of a nested build refused for rate, or of where the jobs' dependencies come from.",
        "evidence": [
          "`CONTRIBUTING.md:77-80`: the entry on `Plugin [id: ...] was not found`",
          "`CONTRIBUTING.md:29`: the first run of the nested sets downloads about 1.5 GB into `build/testkit/home`"
        ],
        "source": "the code at the baseline"
      },
      "options": [
        {
          "id": "bullet-and-table-row",
          "name": "A bullet under Continuous integration, and the commands table's row corrected",
          "verdict": "accepted",
          "summary": "The bullet says that CI's builds ask Google's mirror first, that what it lacks comes from Maven Central, and what a new job that runs Gradle must do; the row of `:build-logic:integrationTest` follows the set's new test, which starts a nested build.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The contributor guide's Continuous integration section says that CI's builds ask the mirror first and that a new job that runs Gradle takes the same step.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          },
          {
            "text": "Its commands table no longer says that `build-logic`'s integration set starts no nested build and is Linux-only as a whole.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          }
        ],
        "defense": "Whoever adds a job learns of the step in the section that describes the jobs, and the commands table stays true once the integration set holds the script's test.",
        "steps": [
          {
            "id": "3.6",
            "what": "Add the bullet under Continuous integration and correct the commands table's row of `:build-logic:integrationTest`.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3 item 6",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The Continuous integration section gained a bullet: CI's builds ask the mirror first, a new job that runs Gradle takes the same step, and a sample whose build scripts name Maven Central takes the mirror's address from the system property.",
            "state": "amended"
          },
          {
            "text": "The table's row for `:build-logic:integrationTest` now says that only the assembly script's tests are limited to Linux, and that the init script's tests start offline nested builds on any system.",
            "state": "as-planned"
          }
        ],
        "files": [
          "CONTRIBUTING.md",
          "README.md",
          "build.gradle.kts"
        ],
        "summary": null,
        "changes": [
          {
            "what": "The bullet also says that the script leaves a build script's repositories alone, so a sample whose build scripts name Maven Central takes the mirror's address from `buildframework.central.mirror`, ahead of `mavenCentral()`.",
            "why": "No test finds a sample written later that does not, so whoever writes one has to learn it from the guide.",
            "when": "Quality Review 1 fixes",
            "link": "plan.md#3-fix"
          },
          {
            "what": "Three more texts were brought up to date, which the plan does not list: the guide's paragraph on `build-logic`'s test sets, the comment above the root `integrationTest` in `build.gradle.kts`, and the paragraph of the README's Testing section on `build-logic`'s own sets.",
            "why": "They described `build-logic`'s integration set as the Pages workflow's assembly script alone, or said that it starts no nested build. The init script's test made both untrue.",
            "when": "The mirror script, the workflow step and their tests; the README at Document",
            "link": "final-implementation.md#deviations"
          }
        ]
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
        "summary": "The changelog's `[Unreleased]` section is empty. The fix changes how CI resolves its dependencies, and nothing records it yet.",
        "evidence": [
          "`CHANGELOG.md:9-11`: `## [Unreleased]`, followed at once by `## [1.0.0]`"
        ],
        "source": "the code at the baseline"
      },
      "options": [
        {
          "id": "fixed-entry",
          "name": "A `### Fixed` entry under `[Unreleased]`",
          "verdict": "accepted",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A `### Fixed` entry under `[Unreleased]` says that CI's builds, the nested builds of the plugin tests among them, ask a mirror of Maven Central first, so its HTTP 429 no longer fails them.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced 12 times a day (its page). An init script in the `init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.",
              "hash": "6fe33e34e82e"
            }
          }
        ],
        "defense": "The changelog records what lands on the default branch; no version moves, so the entry stays under `[Unreleased]`.",
        "steps": [
          {
            "id": "3.7",
            "what": "Add the `### Fixed` heading and its entry under `[Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3 item 7",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "CHANGELOG.md"
        ],
        "statements": [
          {
            "text": "The heading `### Fixed` and one entry were added under `## [Unreleased]`: CI's builds, the nested builds of the plugin tests among them, ask a mirror of Maven Central first, so its HTTP 429 no longer fails them. The entry names #46.",
            "state": "as-planned"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "No published artifact changed and no version moved. Every build of the CI workflow, the jobs' own and the nested ones they start, asks Google's mirror of Maven Central first and Maven Central only for what the mirror lacks. The pull request's CI run, the first on hosted runners with the script installed, passed in every job. Builds on a developer's machine and in the site's workflow resolve as before.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "a `fix(ci)` change: nothing published changes and no version line moves"
    },
    "none": null,
    "downstream": [
      {
        "who": "The jobs of `ci.yml` that run Gradle: `Build (gradlew build)`, `API docs (Dokka)` and the three nested-build jobs",
        "kind": "system",
        "system": "continuous-integration",
        "effect": "behaviour",
        "summary": "Their builds and the nested builds they start ask the mirror first. A 429 from Maven Central no longer fails them for what the mirror holds. Where the mirror answers 404 or 403, Gradle goes on to Maven Central; a 429, a 503 or a refused connection from the mirror fails the build.",
        "link": "../consequences.md#8-known-gaps"
      },
      {
        "who": "`build-logic`'s integration set",
        "kind": "system",
        "system": "continuous-integration",
        "effect": "additive",
        "summary": "It gains the script's test, which starts offline nested builds and runs on every system; the set's other test is still skipped outside Linux.",
        "link": "plan.md#4-regression-test"
      },
      {
        "who": "`markers-core`'s consumer sample, which its end-to-end test builds",
        "kind": "system",
        "system": "markers",
        "effect": "behaviour",
        "summary": "In the CI workflow its two modules ask the mirror before Maven Central; anywhere else they resolve as before. The module's gating set gains a test that holds the sample to it.",
        "link": "plan.md#3-fix"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever adds a CI job that runs Gradle",
        "need": "required",
        "system": "continuous-integration",
        "summary": "The new job takes the same step directly before its Gradle command, as the contributor guide says.",
        "link": "plan.md#3-fix"
      },
      {
        "who": "Consumers and other contributors",
        "need": "none",
        "system": null,
        "summary": "Nothing to adopt: no artifact, plugin or command changes, and a module whose nested-build tests join later needs no change to the workflow.",
        "link": "plan.md#1-requirements"
      },
      {
        "who": "Whoever writes a sample whose build scripts name Maven Central",
        "need": "required",
        "system": "continuous-integration",
        "summary": "The sample's build scripts take the mirror's address from the system property `buildframework.central.mirror`, ahead of `mavenCentral()`; without it they ask Maven Central alone. The contributor guide says so, and no test finds such a sample.",
        "link": "plan.md#5-risks"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "final-implementation.md; #5's consequences.md §2, §4, §7, §8; plan.md §1, §3 to §6",
    "link": "final-implementation.md#as-built",
    "changes": [
      {
        "entry": "downstream.2",
        "system": "markers",
        "what": "The markers' sample build asks the mirror before Maven Central in the CI workflow, and `markers-core`'s gating set has a test of it. The plan as first accepted left `markers-core` as it was.",
        "why": "The sample names Maven Central in its build scripts, which the script leaves alone.",
        "when": "Quality Review 1 fixes",
        "ref": "plan.md#3-fix"
      },
      {
        "entry": "adaptation.2",
        "system": "continuous-integration",
        "what": "A sample whose build scripts name Maven Central has to take the mirror's address from the system property. The plan as first accepted asked nothing of a sample.",
        "why": "The script changes only the repositories a build's settings name.",
        "when": "Quality Review 1 fixes",
        "ref": "plan.md#5-risks"
      },
      {
        "entry": "downstream.0",
        "system": "continuous-integration",
        "what": "What a failing mirror does is recorded by its answer: Gradle goes on to Maven Central on a 404 or a 403, and fails on a 429, a 503 or a refused connection. The plan names \"not found\" alone for going on.",
        "why": "Checked with Gradle 9.7.1 against a local server.",
        "when": "Document",
        "ref": "../consequences.md#8-known-gaps"
      }
    ],
    "dump": {
      "computed": {
        "base": "f7a4726",
        "merge": "988ddea",
        "from": "git"
      },
      "dumps": [
        {
          "path": "build-base/api/build-base.api",
          "module": "build-base",
          "changed": false,
          "before": {
            "lines": 27,
            "classes": 5,
            "members": 12
          },
          "after": {
            "lines": 27,
            "classes": 5,
            "members": 12
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "build-jvm-library/api/build-jvm-library.api",
          "module": "build-jvm-library",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "build-publishing/api/build-publishing.api",
          "module": "build-publishing",
          "changed": false,
          "before": {
            "lines": 62,
            "classes": 10,
            "members": 32
          },
          "after": {
            "lines": 62,
            "classes": 10,
            "members": 32
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "markers-core/api/markers-core.api",
          "module": "markers-core",
          "changed": false,
          "before": {
            "lines": 3,
            "classes": 1,
            "members": 0
          },
          "after": {
            "lines": 3,
            "classes": 1,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "base": "6ad55579116c1645a3a08b4d923590d8ea284681",
    "updated": "2026-12-25T18:42:41Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.MavenCentralMirrorIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt",
        "tests": 3,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T18:34:24Z"
        },
        "rows": [
          "nested-build-downloads",
          "job-downloads",
          "workflow-test"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.annotation.MarkersConsumersGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersConsumersGatingTest.kt",
        "tests": 1,
        "rows": [
          "nested-build-downloads",
          "workflow-test"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      }
    ],
    "amended": [
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
        "tests": 16,
        "stage": "Quality Review 4 fixes",
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-25T18:43:58Z",
          "note": "Run after the fix for Quality Review 4's finding, with the new test in it. The review itself ran 15 tests, all passed."
        },
        "rows": [
          "nested-build-downloads",
          "job-downloads",
          "workflow-test"
        ]
      }
    ],
    "relevant": [
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.BrandingGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.PagesWorkflowGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ProjectSiteGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ReleaseDocumentsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 21,
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.TestEnvironmentGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.CommonCheckConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.GenerateBuildVersionsComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.KotlinJvmConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.MarkersLineConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.MultiplatformLibraryConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.NestedBuildTestsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 28,
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.TestEnvironmentComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.TestSetsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.TestSetsMultiplatformConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.VerifySharedSourcesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.PagesAssemblyIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "skipped",
          "passed": 0,
          "failed": 0,
          "skipped": 4,
          "pass": 3,
          "at": "2026-12-25T18:34:24Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.CatalogNotationsDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.ProjectSitePagesDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.SigningDecisionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.TestSetDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.TestSetSelectionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.buildlogic.ProjectSiteAccessibilityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T18:34:24Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.buildlogic.ProjectSiteSecurityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T18:34:24Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.annotation.MarkersPublicationGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.annotation.TestSetsGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-25T18:42:41Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.annotation.SupportedExtensionComponentTest",
        "module": "markers-core",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T18:34:24Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.annotation.MarkersConsumersEndToEndTest",
        "module": "markers-core",
        "testSet": "e2e",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T18:34:24Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.annotation.MarkersFilesEndToEndTest",
        "module": "markers-core",
        "testSet": "e2e",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-25T18:34:24Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "acceptance-tests": {
          "gating": {
            "classes": 2
          },
          "e2e": {
            "classes": 11
          },
          "nonfunctional": {
            "classes": 1
          }
        },
        "build-base": {
          "gating": {
            "classes": 5
          },
          "component": {
            "classes": 6
          },
          "integration": {
            "classes": 7
          },
          "deterministic": {
            "classes": 1
          }
        },
        "build-catalog": {
          "gating": {
            "classes": 5
          }
        },
        "build-jvm-library": {
          "gating": {
            "classes": 3
          },
          "component": {
            "classes": 4
          },
          "integration": {
            "classes": 5
          },
          "deterministic": {
            "classes": 2
          }
        },
        "build-publishing": {
          "gating": {
            "classes": 9
          },
          "component": {
            "classes": 16
          },
          "integration": {
            "classes": 16
          },
          "deterministic": {
            "classes": 11
          }
        },
        "markers-core": {
          "gating": {
            "classes": 2
          },
          "component": {
            "classes": 1
          },
          "e2e": {
            "classes": 2
          }
        },
        "test-harness": {
          "gating": {
            "classes": 3
          },
          "component": {
            "classes": 14
          },
          "integration": {
            "classes": 6
          },
          "deterministic": {
            "classes": 14
          },
          "nonfunctional": {
            "classes": 10
          }
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 74,
      "title": "The Pages workflow still resolves from Maven Central alone, so Central's HTTP 429 can fail a site deploy",
      "note": "`pages.yml` takes the step that installs the mirror's script. Until then it stays on Maven Central alone and can meet the same 429. It is no required check, and none of its runs has failed on one (plan.md §5)."
    }
  ],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The plan's revision after Quality Review 1 put a new item 4 into its section 3, so the items after it moved by one. The Verdicts of the workflow's gating test, the contributor guide and the changelog now cite items 5, 6 and 7, where they cited 4, 5 and 6. What each decided is unchanged.",
        "when": "2026-12-25"
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "5": "../dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "continuous-integration": "../../../../dashboards/continuous-integration/index.html",
      "markers": "../../../../dashboards/markers/index.html"
    }
  }
}
);
