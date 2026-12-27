/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 63,
  "slug": "63-umbrella-missing-module-folder",
  "folder": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder",
  "kind": "issue",
  "title": "Umbrella missing module folder",
  "issueTitle": "The umbrella-jar check does not notice a module folder that does not exist",
  "function": "An umbrella module folds other modules into one artifact, and two checks of the publishing plugin hold its sources jar and its javadoc jar to what those modules contain. The modules are named by folder in `checks.umbrellaJars.modules`. A name that matches no folder is read as a module with no Kotlin source, so neither check asks anything for it. When that module's sources are missing from the jar as well, which is the fault the checks are there to find, both pass. The fix the issue proposes: a finding for each named module whose folder does not exist, naming the setting and the folder, with a test and a line in the README. Whether a folder that exists and holds no Kotlin source is a finding too is decided apart. The roadmap after 1.0.0 (#65) plans it for the first fix release, with #73 and #37.",
  "status": "built",
  "sized": "2026-12-26T16:30:34Z",
  "parent": null,
  "fixOf": {
    "issue": 9,
    "title": "The published-output checks",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-63-umbrella-missing-module-folder",
  "baseline": {
    "ref": "main",
    "sha": "cb54f18e6139cb17a8c1e67da046069df6049493",
    "date": "2026-12-26"
  },
  "asBuilt": {
    "sha": "1972e019ceb0a37e3b582d6587bd07a8c3b44e57",
    "merge": "1972e019ceb0a37e3b582d6587bd07a8c3b44e57",
    "pr": 85,
    "date": "2026-12-26",
    "at": "2026-12-26T19:33:45Z",
    "commits": [
      {
        "sha": "a22b7c4",
        "at": "2026-12-26T16:46:36Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "cb54f18",
        "merge": "1972e01",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 54,
        "add": 16444,
        "del": 1204,
        "byKind": {
          "code": {
            "files": 3,
            "add": 42,
            "del": 17
          },
          "tests": {
            "files": 5,
            "add": 161,
            "del": 6
          },
          "build": {
            "files": 1,
            "add": 1,
            "del": 1
          },
          "documents": {
            "files": 7,
            "add": 239,
            "del": 3
          },
          "boards": {
            "files": 38,
            "add": 16001,
            "del": 1177
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 43,
          "add": 16232,
          "del": 1178,
          "kinds": {
            "documents": 232,
            "boards": 17178
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 14,
              "add": 15356,
              "del": 856,
              "kinds": {
                "documents": 232,
                "boards": 15980
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 9,
                  "add": 14576,
                  "del": 717,
                  "kinds": {
                    "documents": 225,
                    "boards": 15068
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/",
                      "files": 6,
                      "add": 11540,
                      "del": 0,
                      "kinds": {
                        "documents": 225,
                        "boards": 11315
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 3,
                      "add": 3036,
                      "del": 717,
                      "kinds": {
                        "boards": 3753
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/65-roadmap-after-1-0-0/",
                  "files": 1,
                  "add": 4,
                  "del": 0,
                  "kinds": {
                    "documents": 4
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/23-self-hosting/",
                  "files": 1,
                  "add": 2,
                  "del": 1,
                  "kinds": {
                    "documents": 3
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 29,
              "add": 876,
              "del": 322,
              "kinds": {
                "boards": 1198
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/publishing-plugin/",
                  "files": 4,
                  "add": 268,
                  "del": 76,
                  "kinds": {
                    "boards": 344
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/published-output-checks/",
                  "files": 4,
                  "add": 268,
                  "del": 54,
                  "kinds": {
                    "boards": 322
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/base-plugin/",
                  "files": 4,
                  "add": 62,
                  "del": 34,
                  "kinds": {
                    "boards": 96
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 4,
                  "add": 60,
                  "del": 32,
                  "kinds": {
                    "boards": 92
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/version-catalog/",
                  "files": 4,
                  "add": 60,
                  "del": 32,
                  "kinds": {
                    "boards": 92
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 4,
                  "add": 52,
                  "del": 26,
                  "kinds": {
                    "boards": 78
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 8,
          "add": 203,
          "del": 23,
          "kinds": {
            "code": 59,
            "tests": 167
          },
          "system": "published-output-checks",
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 8,
              "add": 203,
              "del": 23,
              "kinds": {
                "code": 59,
                "tests": 167
              },
              "system": "published-output-checks",
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 5,
                  "add": 161,
                  "del": 6,
                  "kinds": {
                    "tests": 167
                  },
                  "system": "published-output-checks",
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 5,
                      "add": 161,
                      "del": 6,
                      "kinds": {
                        "tests": 167
                      },
                      "system": "published-output-checks"
                    }
                  ]
                },
                {
                  "path": "build-publishing/src/main/",
                  "files": 3,
                  "add": 42,
                  "del": 17,
                  "kinds": {
                    "code": 59
                  },
                  "system": "published-output-checks",
                  "children": [
                    {
                      "path": "build-publishing/src/main/kotlin/",
                      "files": 3,
                      "add": 42,
                      "del": 17,
                      "kinds": {
                        "code": 59
                      },
                      "system": "published-output-checks"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/dashboard.html",
          "add": 7578,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/plan.js",
          "add": 1870,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/plan.json",
          "add": 1867,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/dashboard.html",
          "add": 1012,
          "del": 239,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/plan.js",
          "add": 1012,
          "del": 239,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/plan.json",
          "add": 1012,
          "del": 239,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 258,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 258,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 258,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/index.html",
          "add": 134,
          "del": 38,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/index.html",
          "add": 134,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/content.json",
          "add": 125,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/content.json",
          "add": 123,
          "del": 16,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/plan.md",
          "add": 135,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 53,
          "del": 34,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/final-implementation.md",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/UmbrellaModuleFolderGatingTest.kt",
          "add": 60,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt",
          "add": 58,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 37,
          "del": 19,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/index.html",
          "add": 31,
          "del": 17,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 30,
          "del": 16,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/index.html",
          "add": 30,
          "del": 16,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 26,
          "del": 13,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt",
          "add": 24,
          "del": 13,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/base-plugin/content.json",
          "add": 22,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/content.json",
          "add": 22,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/content.json",
          "add": 22,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/content.json",
          "add": 21,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt",
          "add": 22,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 9,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/state.json",
          "add": 8,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/state.json",
          "add": 8,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/state.json",
          "add": 8,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md",
          "add": 16,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt",
          "add": 14,
          "del": 1,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UmbrellaJarScanComponentTest.kt",
          "add": 14,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/state.json",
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
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/CheckSamples.kt",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/repository-build/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
          "add": 4,
          "del": 3,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/published-output-checks/workspace.dsl",
          "add": 3,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 5,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "README.md",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/architecture.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/consequences.md",
          "add": 2,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/workspace.dsl",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/workspace.dsl",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/workspace.dsl",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 4,
        "add": 4,
        "del": 4
      }
    }
  },
  "systems": [
    {
      "slug": "published-output-checks",
      "name": "Published-output checks",
      "slot": 6,
      "top": "Published-output checks",
      "status": "built",
      "board": "docs/dashboards/published-output-checks/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-26T19:37:39Z",
    "updated": "2026-12-26T19:37:39Z",
    "detail": "Landed in PR #85.",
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
    "plan": null,
    "stages": [
      {
        "id": "fix",
        "name": "The regression tests, then the fix",
        "state": "done",
        "rows": [
          "missing-folder",
          "removed-folder",
          "scan-tests",
          "readme",
          "landed-record"
        ],
        "started": "2026-12-26T16:47:39Z",
        "finished": "2026-12-26T18:43:57Z",
        "report": "Each listed module with no folder is a finding of both umbrella-jar checks, ahead of the others, and an input of their tasks. Without the fix three new tests fail as the root cause says, one of them because the check stays up to date once the folder is gone; with it they pass, and so do the module's whole check, the umbrella integration tests and the end-to-end tests of the library conventions and the README's scripts."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-26T19:37:39Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T16:30:34Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T16:30:34Z",
          "ended": "2026-12-26T16:46:38Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-26T16:30:34Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-26T16:30:34Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T16:46:38Z",
          "ended": "2026-12-26T16:47:39Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T16:46:38Z"
          },
          "detail": "A listed module with no folder becomes a finding of both umbrella-jar checks and an input of their tasks; the fix takes the framework line to 1.0.1.",
          "branch": "fix/issue-63-umbrella-missing-module-folder"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T16:47:39Z",
          "ended": "2026-12-26T18:43:58Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T18:43:57Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "Each listed module with no folder is a finding of both umbrella-jar checks, ahead of the others, and an input of their tasks. Without the fix three new tests fail as the root cause says, one of them because the check stays up to date once the folder is gone; with it they pass, and so do the module's whole check, the umbrella integration tests and the end-to-end tests of the library conventions and the README's scripts.",
          "stages": [
            {
              "id": "fix",
              "name": "The regression tests, then the fix",
              "state": "done",
              "rows": [
                "missing-folder",
                "removed-folder",
                "scan-tests",
                "readme",
                "landed-record"
              ],
              "started": "2026-12-26T16:47:39Z",
              "finished": "2026-12-26T18:43:57Z",
              "report": "Each listed module with no folder is a finding of both umbrella-jar checks, ahead of the others, and an input of their tasks. Without the fix three new tests fail as the root cause says, one of them because the check stays up to date once the folder is gone; with it they pass, and so do the module's whole check, the umbrella integration tests and the end-to-end tests of the library conventions and the README's scripts."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T18:43:58Z",
          "ended": "2026-12-26T18:49:51Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T18:43:58Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T18:49:51Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "note": "Changes requested on 2 findings, both on the tests, neither of them minor; none in the code. They touch two Rows: the finding for a module folder that does not exist, and the tests of a module name that matches no folder. Two tests are missing: a gating test that a listed module with no folder is refused, and a component test of the order in which two missing folders are reported. All 43 tests of the six test classes named for this review passed. The two tests are added, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-26T18:51:30Z",
          "ended": "2026-12-26T18:52:32Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T18:51:30Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-26",
              "at": "2026-12-26T18:52:32Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              }
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-26T18:49:51Z",
          "ended": "2026-12-26T18:51:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T18:51:29Z",
            "note": "fix"
          },
          "detail": "A gating test holds the refusal through the plugin's own wiring, and a component test holds that two missing folders are listed by name. Each fails once what it guards is taken out. The module's check passes with 236 tests.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-26T18:51:29Z",
                "report": "A gating test holds the refusal through the plugin's own wiring, and a component test holds that two missing folders are listed by name. Each fails once what it guards is taken out. The module's check passes with 236 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-26T18:51:29Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T18:49:51Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "note": "Changes requested on 2 findings, both on the tests, neither of them minor; none in the code. They touch two Rows: the finding for a module folder that does not exist, and the tests of a module name that matches no folder. Two tests are missing: a gating test that a listed module with no folder is refused, and a component test of the order in which two missing folders are reported. All 43 tests of the six test classes named for this review passed. The two tests are added, then comes Quality Review 2."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-26T18:52:32Z",
          "ended": "2026-12-26T19:22:46Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-26T19:21:07Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-26T18:52:33Z",
                "finished": "2026-12-26T18:57:20Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-26T18:57:20Z",
                "finished": "2026-12-26T19:02:20Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-26T19:02:20Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-26T19:02:20Z",
                "finished": "2026-12-26T19:09:00Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-26T19:09:00Z",
                "finished": "2026-12-26T19:10:50Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-26T19:10:50Z",
                "finished": "2026-12-26T19:17:49Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-26T19:17:49Z",
                "finished": "2026-12-26T19:21:07Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-26T19:22:46Z",
          "ended": "2026-12-26T19:23:30Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-26T19:22:46Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-26T19:23:30Z",
          "ended": "2026-12-26T19:37:39Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-26T19:23:30Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T18:49:51Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "remediation",
        "note": "Changes requested on 2 findings, both on the tests, neither of them minor; none in the code. They touch two Rows: the finding for a module folder that does not exist, and the tests of a module name that matches no folder. Two tests are missing: a gating test that a listed module with no folder is refused, and a component test of the order in which two missing folders are reported. All 43 tests of the six test classes named for this review passed. The two tests are added, then comes Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-26",
        "at": "2026-12-26T18:52:32Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        }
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
          "started": "2026-12-26T18:52:33Z",
          "finished": "2026-12-26T18:57:20Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-26T18:57:20Z",
          "finished": "2026-12-26T19:02:20Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-26T19:02:20Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-26T19:02:20Z",
          "finished": "2026-12-26T19:09:00Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-26T19:09:00Z",
          "finished": "2026-12-26T19:10:50Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T19:10:50Z",
          "finished": "2026-12-26T19:17:49Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T19:17:49Z",
          "finished": "2026-12-26T19:21:07Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-26",
      "ref": "#63",
      "note": "no research step: the gaps from the issue, the code at the baseline and the plan that built the checks (#9)"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "no architecture step: the options from plan.md §1 to §5"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "a listed module with no folder is a finding of both checks and an input of their tasks"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-26",
      "ref": "PR #85",
      "note": "merged as 1972e01"
    }
  ],
  "trail": [
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Branch `fix/issue-63-umbrella-missing-module-folder` cut; implementation starts at fix"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Implementation done (1 stage); Quality Review next"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: changes requested, 2 findings (2 other; 2 test)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction: fix"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landed in PR #85, merge 1972e01",
      "ref": "PR #85"
    }
  ],
  "rows": [
    {
      "id": "missing-folder",
      "group": "Code",
      "name": "The finding for a module folder that does not exist",
      "system": "published-output-checks",
      "where": "`build-publishing`, `UmbrellaJarScan` and the two umbrella-jar checks",
      "gap": {
        "kind": "bug",
        "summary": "Both umbrella checks pass over a module name that matches no folder. The scan gives such a name an empty list of sources, as it does a module that has none. The sources check then expects nothing of it and the javadoc check skips it, as long as another named module has sources. Only sources that did reach the jar are reported, as files that belong to no module.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt:58-66` — `moduleSources` walks `<module>/src/main/kotlin` and never asks whether the folder is there",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt:81-86` — the sources check: a finding when no module at all has a source, and one for a file of no module",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt:104-107` — the javadoc check looks only at the modules that have sources",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt:80` — the names go from the setting to the scan as they are written",
          "#63 — read from the code at 1.0.0, not reproduced in a build"
        ],
        "source": "#63",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63"
      },
      "options": [
        {
          "id": "finding-of-its-own",
          "name": "A finding of its own for each name with no folder",
          "verdict": "accepted",
          "summary": "A new function of the scan lists each listed module that is no folder under the settings directory. Both checks fail on those lines and on what they find already.",
          "link": "plan.md#umbrellajarscankt",
          "source": "plan.md §3",
          "signature": "fun missingFolders(root: File, modules: List<String>): List<String>"
        },
        {
          "id": "as-a-module-without-source",
          "name": "Go on reading the name as a module with no Kotlin source",
          "verdict": "declined",
          "summary": "Today's answer: such a name asks nothing of either jar.",
          "link": "plan.md#2-root-cause",
          "source": "plan.md §2",
          "why": "With the misspelled module's files and pages missing from the jars, both checks pass beside another listed module, which is the fault they are there to find."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Both checks fail on every name in `checks.umbrellaJars.modules` that is no folder under the settings directory, whatever the jar holds.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` each fail on a name in `spartanBuild.checks.umbrellaJars.modules` that is no folder under the settings directory, whatever the jar holds, with one finding for each such name, which names the setting and the folder. · A folder that holds no Kotlin source asks nothing of either jar and is no finding, as today. · A listed folder that goes between two builds runs the check again: a name that is no longer a folder never keeps a passing result, however the setting writes it. · The other findings and the two reports stay as they are.",
              "hash": "72b5e504c69f"
            }
          },
          {
            "text": "There is one finding for each such name, and it names the setting and says that the settings directory has no such folder.",
            "ref": "plan.md#umbrellajarscankt",
            "excerpt": {
              "ref": "plan.md#umbrellajarscankt",
              "heading": "`UmbrellaJarScan.kt`",
              "paragraph": "A new `fun missingFolders(root: File, modules: List<String>): List<String>` gives, for each module of `modules` that is no directory under `root`, in their order, the line `<module>: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder`. `moduleSources`, `sources` and `javadoc` do not change. The object's KDoc says that a module with no folder is a finding.",
              "hash": "d497e5fd0a76"
            }
          },
          {
            "text": "Those lines come first in the failure, where the limit of 20 lines cannot hide them, and what else the same name brings follows.",
            "ref": "plan.md#verifyumbrellajarskt",
            "excerpt": {
              "ref": "plan.md#verifyumbrellajarskt",
              "heading": "`VerifyUmbrellaJars.kt`",
              "paragraph": "`VerifyUmbrellaJar` gets one more input, computed when the task runs:",
              "hash": "d468d0997aff"
            }
          },
          {
            "text": "The scan's own reading of the sources, and what it asks of the sources jar and the javadoc jar, do not change.",
            "ref": "plan.md#umbrellajarscankt",
            "excerpt": {
              "ref": "plan.md#umbrellajarscankt",
              "heading": "`UmbrellaJarScan.kt`",
              "paragraph": "A new `fun missingFolders(root: File, modules: List<String>): List<String>` gives, for each module of `modules` that is no directory under `root`, in their order, the line `<module>: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder`. `moduleSources`, `sources` and `javadoc` do not change. The object's KDoc says that a module with no folder is a finding.",
              "hash": "d497e5fd0a76"
            }
          },
          {
            "text": "The other findings and the two reports stay as they are.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` each fail on a name in `spartanBuild.checks.umbrellaJars.modules` that is no folder under the settings directory, whatever the jar holds, with one finding for each such name, which names the setting and the folder. · A folder that holds no Kotlin source asks nothing of either jar and is no finding, as today. · A listed folder that goes between two builds runs the check again: a name that is no longer a folder never keeps a passing result, however the setting writes it. · The other findings and the two reports stay as they are.",
              "hash": "72b5e504c69f"
            }
          }
        ],
        "defense": "A bug fix in one check pair of the publishing plugin. The scan cannot tell a folder that is not there from one with no source, so the question is asked apart from it, before the jar's own findings are listed. The lines that follow for the same name, such as files that belong to no module, are each still true. The exception is the whole report; nothing is logged for it.",
        "steps": [
          {
            "id": "scan",
            "what": "Add `missingFolders` to the scan, and say in the object's KDoc that a module with no folder is a finding.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt"
            ],
            "check": "the new component test of the scan",
            "link": "plan.md#umbrellajarscankt"
          },
          {
            "id": "tasks",
            "what": "Fail on the folder lines and the scan's own together, and say so in the KDoc of the class, of `verifyJar` and of both `verify` functions.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt"
            ],
            "check": "the new component tests of the two tasks, which fail before the fix and pass after it",
            "link": "plan.md#verifyumbrellajarskt"
          }
        ],
        "tests": [
          "component — `VerifyUmbrellaJarsComponentTest`, two new tests: both checks fail on the name, and the order of the lines",
          "component — `UmbrellaJarScanComponentTest`, one new test: `missingFolders`"
        ],
        "risks": [
          "A library with a wrong name in the setting fails `check` where it passed.",
          "A name is tested as it is written. On a file system that ignores case, a name that differs from its folder's only in case finds the folder and gets no line."
        ],
        "source": "plan.md §1, §2, §3, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt"
        ],
        "commits": [
          "8093e66"
        ],
        "statements": [
          {
            "text": "Both checks fail on every listed name that is no folder under the settings directory, whatever the jar holds. The failure is in the code the two tasks share, so neither can pass on such a name.",
            "state": "as-planned"
          },
          {
            "text": "`missingFolders` gives one line for each such name. It names the setting and says that the settings directory has no such folder. A name that is a file is reported as well.",
            "state": "as-planned"
          },
          {
            "text": "The folder lines were put ahead of the scan's own in the one list that is cut at 20 lines. \"Nothing to fold\" and \"belongs to no module\" follow for the same name.",
            "state": "as-planned"
          },
          {
            "text": "`moduleSources` and the two comparisons with the jars were left as they were. The object's KDoc now says that a module with no folder is a finding of both checks.",
            "state": "as-planned"
          },
          {
            "text": "The other findings kept their words, and the line each check writes when it passes is the same.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "removed-folder",
      "group": "Code",
      "name": "A listed folder that goes between two builds",
      "system": "published-output-checks",
      "where": "`build-publishing`, the inputs of the two umbrella-jar tasks",
      "gap": {
        "kind": "bug",
        "summary": "A check can keep its pass after a listed folder has gone. The two tasks take the names and the modules' Kotlin files as inputs, and the settings directory itself is none. The files are found by a pattern made from each name, which a name such as `./core` never matches. So once a finding depends on the folder, its removal would leave such a task up to date.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt:45-56` — the inputs: the names and the source files; the root is `@get:Internal`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt:168-177` — the pattern, `<name>/src/main/kotlin/**/*.kt` for each name",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt:37` — the result is cacheable, so an old pass can be used again"
        ],
        "source": "plan.md §1, §3",
        "link": "plan.md#verifyumbrellajarskt"
      },
      "options": [
        {
          "id": "findings-as-an-input",
          "name": "The folder findings as an input of the task",
          "verdict": "accepted",
          "summary": "The lines are computed when the task runs and are part of what decides whether it runs again, however the setting writes the name.",
          "link": "plan.md#verifyumbrellajarskt",
          "source": "plan.md §3",
          "signature": "@get:Input val folderFindings: List<String>"
        },
        {
          "id": "the-source-tree-alone",
          "name": "The source files' tree alone",
          "verdict": "declined",
          "summary": "Gradle records the folders the tree enters, so removing the folder of an ordinary name runs the task again already.",
          "link": "plan.md#verifyumbrellajarskt",
          "source": "plan.md §3",
          "why": "A name the tree's pattern cannot match, such as `./core`, is in no other input, so removing its folder would leave the task up to date."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A listed folder that goes between two builds runs the check again, however the setting writes its name.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` each fail on a name in `spartanBuild.checks.umbrellaJars.modules` that is no folder under the settings directory, whatever the jar holds, with one finding for each such name, which names the setting and the folder. · A folder that holds no Kotlin source asks nothing of either jar and is no finding, as today. · A listed folder that goes between two builds runs the check again: a name that is no longer a folder never keeps a passing result, however the setting writes it. · The other findings and the two reports stay as they are.",
              "hash": "72b5e504c69f"
            }
          },
          {
            "text": "Both tasks take the folder findings as an input, computed when the task runs.",
            "ref": "plan.md#verifyumbrellajarskt",
            "excerpt": {
              "ref": "plan.md#verifyumbrellajarskt",
              "heading": "`VerifyUmbrellaJars.kt`",
              "paragraph": "`VerifyUmbrellaJar` gets one more input, computed when the task runs:",
              "hash": "d468d0997aff"
            }
          }
        ],
        "defense": "Whether a folder is there decides the result, so it has to be an input. The findings hold the names as the setting writes them and no path of the machine.",
        "steps": [
          {
            "id": "input",
            "what": "Give the tasks' shared base class the input, computed from the root and the sorted names.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt"
            ],
            "check": "the new integration test: the task fails once the folder is deleted, where today it is up to date",
            "link": "plan.md#verifyumbrellajarskt"
          }
        ],
        "tests": [
          "integration — `UmbrellaJarsIntegrationTest`, new case: a folder listed as `./gamma` is deleted between two builds"
        ],
        "risks": [],
        "source": "plan.md §1, §3, §4",
        "link": "plan.md#verifyumbrellajarskt"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt"
        ],
        "commits": [
          "8093e66",
          "e92942e",
          "f633583",
          "574a875"
        ],
        "statements": [
          {
            "text": "Removing a listed folder after a passing build runs the check again, and it fails. The nested build shows it with a folder listed as `./gamma`; without the fix the task stayed up to date.",
            "state": "as-planned"
          },
          {
            "text": "The class both tasks extend has a new input, `folderFindings`, computed from the settings directory and the sorted names when the task runs. A comment there, which the plan does not list, says why the folders are an input.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The finding (section 3). `UmbrellaJarScan.missingFolders` gives one line for each listed module that is no directory under the settings directory. `VerifyUmbrellaJar` holds the lines, sorted by module, in the computed input `folderFindings`, and `verifyJar` fails on them ahead of the scans' findings, so `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` both report them. `moduleSources`, `sources`, `javadoc` and the two reports are as they were, and the API dump is unchanged. · Why the lines are an input (section 3). Gradle records the folders that the tree of `sourceFiles` enters, so …",
              "hash": "4b94a7b078ac"
            }
          }
        ],
        "changes": [
          {
            "what": "A line comment at `folderFindings` says that the tree of the source files holds a folder only where its pattern matches the name as written. The KDoc of `VerifyUmbrellaJar` names the modules' folders among what must be unchanged for a result to be reused.",
            "why": "The plan's section 3 lists neither. A reader of the class would otherwise not see why the folders are an input beside the source files.",
            "when": "Document",
            "ref": "e92942e",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "folder-without-kotlin",
      "group": "Code",
      "name": "A module folder that holds no Kotlin source",
      "system": "published-output-checks",
      "where": "`build-publishing`, `UmbrellaJarScan`",
      "gap": {
        "kind": "risk",
        "summary": "A named module whose folder exists and holds no Kotlin source is no finding on its own. That is by design: such a module asks nothing of the jars, and only an umbrella with no source in any module is reported. The issue asks for a decision of its own on whether it becomes a finding too.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt:28-30` — a module with no such file asks for nothing",
          "`docs/plans/1-jvm-build-framework/9-published-output-checks/plan.md:447-449` — the same rule in the plan that built the checks"
        ],
        "source": "#63; #9, plan §5.5",
        "link": "../plan.md#55-the-umbrella-jar-checks"
      },
      "options": [
        {
          "id": "no-finding",
          "name": "No finding, as today",
          "verdict": "accepted",
          "summary": "A listed folder that holds no Kotlin source asks nothing of either jar.",
          "link": "plan.md#1-requirements",
          "source": "plan.md §1"
        },
        {
          "id": "a-finding-too",
          "name": "A finding too",
          "verdict": "declined",
          "summary": "The issue leaves this open: report a folder that is there and holds no Kotlin source as well.",
          "link": "plan.md#1-requirements",
          "source": "plan.md §1",
          "why": "The plan keeps the rule the checks were built with, that a module with no Kotlin source asks for nothing. The cost it names: a wrong name that happens to be such a folder still passes."
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "A folder that holds no Kotlin source asks nothing of either jar and is no finding, as today.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` each fail on a name in `spartanBuild.checks.umbrellaJars.modules` that is no folder under the settings directory, whatever the jar holds, with one finding for each such name, which names the setting and the folder. · A folder that holds no Kotlin source asks nothing of either jar and is no finding, as today. · A listed folder that goes between two builds runs the check again: a name that is no longer a folder never keeps a passing result, however the setting writes it. · The other findings and the two reports stay as they are.",
              "hash": "72b5e504c69f"
            }
          },
          {
            "text": "What that leaves open, a wrong name that happens to name such a folder, is recorded as a known gap of the checks once the fix is built.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          }
        ],
        "defense": "This answers the question the issue set apart. The fix tells a folder that is not there from one with no source, and only the first is a finding.",
        "steps": [],
        "tests": [
          "deterministic — `UmbrellaJarScanDeterministicTest`, unchanged: a module with no source asks for nothing",
          "component — `UmbrellaJarScanComponentTest`: `missingFolders` does not report a folder with no Kotlin file"
        ],
        "risks": [
          "A wrong name that happens to name a folder with no Kotlin source passes where the meant module's files are missing from the jars."
        ],
        "source": "plan.md §1, §3, §5",
        "link": "plan.md#1-requirements"
      },
      "asBuilt": {
        "state": "as-planned",
        "commits": [
          "8093e66"
        ],
        "statements": [
          {
            "text": "A listed folder with no Kotlin source is still no finding. `missingFolders` asks only whether the folder is there, and the scan still asks nothing of either jar for it.",
            "state": "as-planned"
          },
          {
            "text": "Section 8 of #9's record holds the known gap: beside a listed module that has sources, a wrong name that happens to name such a folder passes where the meant module's files are missing from the jars.",
            "state": "as-planned",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "What the build leaves open. What the design leaves out on purpose is in the plan's non-goals (`plan.md` section 4).",
              "hash": "6f555191c40a"
            }
          }
        ]
      }
    },
    {
      "id": "scan-tests",
      "group": "Tests",
      "name": "Tests of a module name that matches no folder",
      "system": "published-output-checks",
      "where": "`build-publishing`, the tests of the umbrella scan and its tasks",
      "gap": {
        "kind": "missing",
        "summary": "No test expects a finding for a module folder that does not exist. The one test that names such a folder holds the scan to today's answer, an empty list, the same as for a folder with no source. The tests of the two tasks and the nested build name only modules that exist.",
        "evidence": [
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UmbrellaJarScanDeterministicTest.kt:33-43` — the folder `absent` gives an empty list, beside `empty`",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UmbrellaJarScanComponentTest.kt:34` and `:51` — the scan's component tests, both on reading a jar",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt:70` and `:94` — the two tasks, each with a jar that passes and one that fails",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt:83-106` — the checks in a nested build"
        ],
        "source": "#63",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63"
      },
      "options": [
        {
          "id": "new-tests-beside",
          "name": "New tests, and the scan's present one kept",
          "verdict": "accepted",
          "summary": "Component tests of the two tasks and of the new function, and one nested build. The deterministic test that expects an empty list stays.",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        },
        {
          "id": "change-the-present-test",
          "name": "Change the deterministic test that expects an empty list",
          "verdict": "declined",
          "summary": "It names a folder `absent` and holds the scan to an empty list for it.",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4",
          "why": "The scan still gives an empty list for a folder that is not there, which is true of its Kotlin files."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A component test lists `core` and the misspelled `stast` beside jars that hold all that `core` asks for, and holds each check's failure to its whole message; both checks pass today.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-publishing`, `com.spartanlabs.testing.component.build.publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt`. · Test: `a listed module with no folder fails both checks, whatever the jar holds`. `core` has `a/Core.kt`, the modules are `core` and `stast`, and each task's jar holds everything `core` asks for. For the sources task:",
              "hash": "d82de1f2b6cd"
            }
          },
          {
            "text": "A second one holds the order of the lines: the folder's, then \"nothing to fold\", then \"belongs to no module\".",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-publishing`, `com.spartanlabs.testing.component.build.publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt`. · Test: `a listed module with no folder fails both checks, whatever the jar holds`. `core` has `a/Core.kt`, the modules are `core` and `stast`, and each task's jar holds everything `core` asks for. For the sources task:",
              "hash": "d82de1f2b6cd"
            }
          },
          {
            "text": "A component test of `missingFolders` covers a name that is absent, one that is a file, and a folder with no Kotlin file, which is not reported.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-publishing`, `com.spartanlabs.testing.component.build.publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt`. · Test: `a listed module with no folder fails both checks, whatever the jar holds`. `core` has `a/Core.kt`, the modules are `core` and `stast`, and each task's jar holds everything `core` asks for. For the sources task:",
              "hash": "d82de1f2b6cd"
            }
          },
          {
            "text": "In a nested build, the sources check passes with an empty folder listed as `./gamma`, and fails with the finding once the folder is deleted.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-publishing`, `com.spartanlabs.testing.component.build.publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt`. · Test: `a listed module with no folder fails both checks, whatever the jar holds`. `core` has `a/Core.kt`, the modules are `core` and `stast`, and each task's jar holds everything `core` asks for. For the sources task:",
              "hash": "d82de1f2b6cd"
            }
          },
          {
            "text": "`UmbrellaJarScanDeterministicTest` stays as it is.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-publishing`, `com.spartanlabs.testing.component.build.publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt`. · Test: `a listed module with no folder fails both checks, whatever the jar holds`. `core` has `a/Core.kt`, the modules are `core` and `stast`, and each task's jar holds everything `core` asks for. For the sources task:",
              "hash": "d82de1f2b6cd"
            }
          }
        ],
        "defense": "The regression test is on the two tasks, since the fault is a check that passes. The nested build is the only one that shows a task running again. The end-to-end tests that run the two tasks and build the README's scripts are run again as well.",
        "steps": [
          {
            "id": "component",
            "what": "Add the two tests of the tasks and the one of the scan.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UmbrellaJarScanComponentTest.kt"
            ],
            "check": "`./gradlew :build-publishing:check`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "nested",
            "what": "Let the umbrella sample list one more module, which the Gradle property `extraModule` names, and add the nested build's test.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/CheckSamples.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-publishing:integrationTest --tests \"*UmbrellaJarsIntegrationTest\"`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "acceptance",
            "what": "Run the acceptance tests that run the two tasks and build the README's scripts.",
            "check": "`./gradlew :acceptance-tests:e2eTest --tests \"*LibraryConventionsEndToEndTest\" --tests \"*ReadmeSnippetsEndToEndTest\"`",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "component — `VerifyUmbrellaJarsComponentTest`, two new tests",
          "component — `UmbrellaJarScanComponentTest`, one new test",
          "integration — `UmbrellaJarsIntegrationTest`, one new case",
          "deterministic — `UmbrellaJarScanDeterministicTest`, unchanged",
          "e2e — `LibraryConventionsEndToEndTest` and `ReadmeSnippetsEndToEndTest`, run again"
        ],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#4-regression-test"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UmbrellaJarScanComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/CheckSamples.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/UmbrellaModuleFolderGatingTest.kt"
        ],
        "commits": [
          "8093e66",
          "6e5fd75"
        ],
        "statements": [
          {
            "text": "The regression test lists `core` and `stast` beside jars that hold all that `core` asks for, and holds the failure of each check to its whole message. It failed before the fix and passes after it. A test the plan does not list was added, `UmbrellaModuleFolderGatingTest`: it holds the same refusal by the sources check, as the plugin registers it.",
            "state": "amended"
          },
          {
            "text": "A second test lists `stast` alone and holds the order of the three lines: the folder's, \"nothing to fold\", \"belongs to no module\". Another the plan does not list was added to the class: two names with no folder get one line each, sorted by name.",
            "state": "amended"
          },
          {
            "text": "The test of `missingFolders` has an absent name and a file reported, and a folder with no Kotlin file not.",
            "state": "as-planned"
          },
          {
            "text": "In the nested build, the sources check passes with the empty folder listed as `./gamma`, and fails with the finding once the folder is deleted. The umbrella sample takes the extra name from the Gradle property `extraModule`.",
            "state": "as-planned"
          },
          {
            "text": "`UmbrellaJarScanDeterministicTest` was left as it was.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`UmbrellaModuleFolderGatingTest` is a new class in `build-publishing`'s gating set, which the plan does not list. In an in-memory library with the plugin applied, the sources check refuses the listed `stast`, which has no folder, though the jar holds all that `core` asks for. The whole message is held.",
            "why": "The component tests make the tasks themselves. This one takes the task as the plugin registers and wires it, with no nested build. Quality Review 1 asked for a gating test of the refusal.",
            "when": "Quality Review 1 fixes",
            "ref": "6e5fd75",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`VerifyUmbrellaJarsComponentTest` has one more test, which the plan does not list. With `stast`, `core` and `alpah` listed, the failure has one line for `alpah` and then one for `stast`, and nothing else.",
            "why": "The tests before it list one missing folder at a time, so none held the order of two. Quality Review 1 asked for the test.",
            "when": "Quality Review 1 fixes",
            "ref": "6e5fd75",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "readme",
      "group": "Documents",
      "name": "The README's account of the umbrella checks",
      "system": "published-output-checks",
      "where": "`README.md`, the published-output checks",
      "gap": {
        "kind": "missing",
        "summary": "A library is not told what becomes of a module name that matches no folder. The README says what the two jars must hold for the modules named, and that the names are folders under the settings directory. The setting's own documentation says no more.",
        "evidence": [
          "`README.md:394-396` — the two checks and what each holds a jar to",
          "`README.md:348` — the setting's row",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt:135-139` — the KDoc of `modules`"
        ],
        "source": "#63",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63"
      },
      "options": [
        {
          "id": "say-it-in-both",
          "name": "Say it in the README's account and in the setting's KDoc",
          "verdict": "accepted",
          "summary": "The account of the two checks and the documentation of `modules` each gain what becomes of a name that is no folder.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's account of the two checks says that a name in the setting that is no folder under the settings directory fails both.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          },
          {
            "text": "The KDoc of `modules` says that each name is a folder there, and that one that is not fails both checks.",
            "ref": "plan.md#checkssettingskt",
            "excerpt": {
              "ref": "plan.md#checkssettingskt",
              "heading": "`ChecksSettings.kt`",
              "paragraph": "The KDoc of `UmbrellaJarsSettings.modules` adds that each name is a folder there, and that one that is not fails both checks. The API dump is unchanged.",
              "hash": "a4194082e3b7"
            }
          },
          {
            "text": "The API dump does not change.",
            "ref": "plan.md#checkssettingskt",
            "excerpt": {
              "ref": "plan.md#checkssettingskt",
              "heading": "`ChecksSettings.kt`",
              "paragraph": "The KDoc of `UmbrellaJarsSettings.modules` adds that each name is a folder there, and that one that is not fails both checks. The API dump is unchanged.",
              "hash": "a4194082e3b7"
            }
          }
        ],
        "defense": "A library that meets the finding has to be able to read what the setting asks of a name, where it sets it and where it reads about the check.",
        "steps": [
          {
            "id": "account",
            "what": "Extend the README's account of the two checks.",
            "files": [
              "README.md"
            ],
            "link": "plan.md#documents-and-the-version"
          },
          {
            "id": "kdoc",
            "what": "Extend the KDoc of `UmbrellaJarsSettings.modules`.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt"
            ],
            "link": "plan.md#checkssettingskt"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#documents-and-the-version"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "README.md",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt"
        ],
        "commits": [
          "8093e66",
          "f633583",
          "2c29a98"
        ],
        "statements": [
          {
            "text": "The README's account of the two checks says that a name in `umbrellaJars.modules` that is no folder under the settings directory fails both.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The finding (section 3). `UmbrellaJarScan.missingFolders` gives one line for each listed module that is no directory under the settings directory. `VerifyUmbrellaJar` holds the lines, sorted by module, in the computed input `folderFindings`, and `verifyJar` fails on them ahead of the scans' findings, so `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` both report them. `moduleSources`, `sources`, `javadoc` and the two reports are as they were, and the API dump is unchanged. · Why the lines are an input (section 3). Gradle records the folders that the tree of `sourceFiles` enters, so …",
              "hash": "4b94a7b078ac"
            }
          },
          {
            "text": "The KDoc of `modules` says that each name is a folder there, and that one that is not fails both checks. The KDoc of its class, which the plan does not list, names both ways the checks fail.",
            "state": "amended"
          },
          {
            "text": "The API dump did not change.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The finding (section 3). `UmbrellaJarScan.missingFolders` gives one line for each listed module that is no directory under the settings directory. `VerifyUmbrellaJar` holds the lines, sorted by module, in the computed input `folderFindings`, and `verifyJar` fails on them ahead of the scans' findings, so `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` both report them. `moduleSources`, `sources`, `javadoc` and the two reports are as they were, and the API dump is unchanged. · Why the lines are an input (section 3). Gradle records the folders that the tree of `sourceFiles` enters, so …",
              "hash": "4b94a7b078ac"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of the class `UmbrellaJarsSettings` says that the checks fail when a jar lacks what the modules hold, or when a listed module has no folder.",
            "why": "The plan's section 3 lists the KDoc of `modules` alone. The class's own account named one of the two ways the checks fail.",
            "when": "Document",
            "ref": "f633583",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the fix",
      "system": "published-output-checks",
      "where": "`CHANGELOG.md`, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog does not yet warn that a build can fail where it passed. A library with a misspelled module name meets the new finding when it takes the release that carries it. The `### Fixed` section of `## [Unreleased]` holds two entries, neither on a published check.",
        "evidence": [
          "`CHANGELOG.md:17-22` — `### Fixed` and its two entries (#46, #57)",
          "#63 — for a library with such a misspelling the check then fails where it passed"
        ],
        "source": "#63",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63"
      },
      "options": [
        {
          "id": "release-section",
          "name": "A section for `1.0.1`",
          "verdict": "accepted",
          "summary": "The entry stands under `### Fixed` of a dated section for `1.0.1`, which also takes the entries under `[Unreleased]`.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3"
        },
        {
          "id": "under-unreleased",
          "name": "An entry under `[Unreleased]`",
          "verdict": "declined",
          "summary": "The entry joins the two that stand there, and a later change makes the section.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3",
          "why": "The version moves with this fix, and `ReleaseDocumentsGatingTest` fails until the newest section is for that version."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` gets a dated section for `1.0.1`, which takes the entries that stand under `[Unreleased]`.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          },
          {
            "text": "Under `### Fixed` it says that the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          }
        ],
        "defense": "The entry carries the warning a library needs before it takes the release: its build can fail where it passed.",
        "steps": [
          {
            "id": "section",
            "what": "Write the section and its entry, in the same change as the version and the README's coordinate.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "`./gradlew :build-logic:gatingTest --tests \"*ReleaseDocumentsGatingTest\"`",
            "link": "plan.md#documents-and-the-version"
          }
        ],
        "tests": [
          "gating — `ReleaseDocumentsGatingTest`, run again"
        ],
        "risks": [],
        "source": "plan.md §3, §4",
        "link": "plan.md#documents-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "commits": [
          "2c29a98"
        ],
        "statements": [
          {
            "text": "`CHANGELOG.md` has the section `## [1.0.1] - 2026-12-26`, which took the entries that stood under `[Unreleased]`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The finding (section 3). `UmbrellaJarScan.missingFolders` gives one line for each listed module that is no directory under the settings directory. `VerifyUmbrellaJar` holds the lines, sorted by module, in the computed input `folderFindings`, and `verifyJar` fails on them ahead of the scans' findings, so `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` both report them. `moduleSources`, `sources`, `javadoc` and the two reports are as they were, and the API dump is unchanged. · Why the lines are an input (section 3). Gradle records the folders that the tree of `sourceFiles` enters, so …",
              "hash": "4b94a7b078ac"
            }
          },
          {
            "text": "Its entry under `### Fixed` says that both checks report a listed module with no folder, so a library with such a name now fails `check` where it passed.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "landed-record",
      "group": "Documents",
      "name": "The record of the unit that built the checks",
      "system": "published-output-checks",
      "where": "`consequences.md` of #9",
      "gap": {
        "kind": "debt",
        "summary": "The checks' own record will be out of date once the fix is built. It names neither the wrong name that still passes nor the name whose files the task does not watch. The plan it rests on says that a module name that is not well formed is taken as written, which no longer holds for one that is no folder.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md:200-222` — the known gaps, none on the umbrella checks",
          "`docs/plans/1-jvm-build-framework/9-published-output-checks/plan.md:214-215` — the non-goal"
        ],
        "source": "#9, consequences §8; plan §4",
        "link": "../consequences.md#8-known-gaps"
      },
      "options": [
        {
          "id": "add-to-the-record",
          "name": "Add to #9's record once the fix is built",
          "verdict": "accepted",
          "summary": "A known gap, a follow-up and a note on the non-goal, each naming this fix.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Once the fix is built, #9's record takes as a known gap that a wrong name which happens to name a folder with no Kotlin source passes.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          },
          {
            "text": "It takes as a follow-up that a name the files' pattern cannot match leaves that module's sources out of the task's inputs.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          },
          {
            "text": "It says that the plan's non-goal, a module name that is not well formed is taken as written, no longer holds for a name that is no folder.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          }
        ],
        "defense": "The record of the checks is where a later change to them looks. Each entry names this fix.",
        "steps": [
          {
            "id": "entries",
            "what": "Write the three entries once the fix is built.",
            "files": [
              "docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md"
            ],
            "link": "plan.md#documents-and-the-version"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#documents-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md"
        ],
        "commits": [
          "8093e66",
          "2c29a98"
        ],
        "statements": [
          {
            "text": "Section 8 of #9's record gained the known gap: a wrong name that names a folder with no Kotlin source passes both umbrella checks. It also says that `\"\"`, `\".\"` and `\"..\"` get no finding, since each is a directory that exists.",
            "state": "as-planned",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "What the build leaves open. What the design leaves out on purpose is in the plan's non-goals (`plan.md` section 4).",
              "hash": "6f555191c40a"
            }
          },
          {
            "text": "Section 7 gained the follow-up, #84: a name the files' pattern cannot match, such as `./core`, leaves its module's sources out of the checks' inputs.",
            "state": "as-planned",
            "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, but the open issues #32 to #39, which section 5 takes up. Its measured time in the README and CONTRIBUTING is the last row: the build measured this module's set on a warm TestKit home, and not the first run that those two files state.",
              "hash": "11e4e34ed008"
            }
          },
          {
            "text": "A correction that names this fix, under section 8, says that the plan's non-goal, a name that is not well formed is taken as written, no longer holds for a name that is no folder.",
            "state": "as-planned",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "What the build leaves open. What the design leaves out on purpose is in the plan's non-goals (`plan.md` section 4).",
              "hash": "6f555191c40a"
            }
          }
        ]
      }
    },
    {
      "id": "version",
      "group": "Release",
      "name": "The framework line's version",
      "system": "published-output-checks",
      "where": "`gradle.properties` and the catalog's coordinate in `README.md`",
      "gap": {
        "kind": "missing",
        "summary": "The fix needs a version of its own to reach a library. The framework line stands at `1.0.0`, which is released, and the README shows the catalog at that version.",
        "evidence": [
          "`gradle.properties:6` — `version=1.0.0`",
          "`README.md:29` — `build-catalog:1.0.0`",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ReleaseDocumentsGatingTest.kt:47-68` — the version, the README's coordinates and the newest section of the changelog have to agree"
        ],
        "source": "plan.md §3, §6",
        "link": "plan.md#documents-and-the-version"
      },
      "options": [
        {
          "id": "framework-line-to-1-0-1",
          "name": "The framework line to `1.0.1`",
          "verdict": "accepted",
          "summary": "The version, the README's catalog coordinate and the changelog's section move in this fix, together.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3, §6"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The framework line moves to `1.0.1`.",
            "ref": "plan.md#6-version-control",
            "excerpt": {
              "ref": "plan.md#6-version-control",
              "heading": "6. Version control",
              "paragraph": "Branch: `fix/issue-63-umbrella-missing-module-folder`, base `main`. · One `fix:` change, scoped `build-publishing`: the sources, the tests, the documents of section 3 and this plan. It moves the framework line to `1.0.1`; the markers line stays.",
              "hash": "a75844f53ec8"
            }
          },
          {
            "text": "The README's catalog coordinate and the changelog's section move in the same change, since a gating test fails until the three agree.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          },
          {
            "text": "The markers line stays at `1.0.0`.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          },
          {
            "text": "`settings.gradle.kts` keeps naming the release that Maven Central serves.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          }
        ],
        "defense": "A bug fix in a published module, so the last number moves. What a check reports is no part of the framework's surface, so a check that now fails a library does not make it a larger release.",
        "steps": [
          {
            "id": "version",
            "what": "Set the version, and the README's coordinate with it.",
            "files": [
              "gradle.properties",
              "README.md"
            ],
            "check": "`./gradlew :build-logic:gatingTest --tests \"*ReleaseDocumentsGatingTest\"`",
            "link": "plan.md#documents-and-the-version"
          }
        ],
        "tests": [
          "gating — `ReleaseDocumentsGatingTest`, run again"
        ],
        "risks": [],
        "source": "plan.md §3, §5, §6",
        "link": "plan.md#documents-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "gradle.properties",
          "README.md",
          "CHANGELOG.md"
        ],
        "commits": [
          "99fd868",
          "2c29a98"
        ],
        "statements": [
          {
            "text": "`gradle.properties` has the framework line at `1.0.1`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The finding (section 3). `UmbrellaJarScan.missingFolders` gives one line for each listed module that is no directory under the settings directory. `VerifyUmbrellaJar` holds the lines, sorted by module, in the computed input `folderFindings`, and `verifyJar` fails on them ahead of the scans' findings, so `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` both report them. `moduleSources`, `sources`, `javadoc` and the two reports are as they were, and the API dump is unchanged. · Why the lines are an input (section 3). Gradle records the folders that the tree of `sourceFiles` enters, so …",
              "hash": "4b94a7b078ac"
            }
          },
          {
            "text": "The README's catalog coordinate reads `build-catalog:1.0.1`, and the changelog's newest section is `1.0.1`. `ReleaseDocumentsGatingTest`, which holds the three together, passes.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-26.",
              "hash": "259585826f1b"
            }
          },
          {
            "text": "The markers line stays at `1.0.0`.",
            "state": "as-planned"
          },
          {
            "text": "`settings.gradle.kts` still names the release `1.0.0`, the one Maven Central serves.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The finding (section 3). `UmbrellaJarScan.missingFolders` gives one line for each listed module that is no directory under the settings directory. `VerifyUmbrellaJar` holds the lines, sorted by module, in the computed input `folderFindings`, and `verifyJar` fails on them ahead of the scans' findings, so `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` both report them. `moduleSources`, `sources`, `javadoc` and the two reports are as they were, and the API dump is unchanged. · Why the lines are an input (section 3). Gradle records the folders that the tree of `sourceFiles` enters, so …",
              "hash": "4b94a7b078ac"
            }
          }
        ]
      }
    },
    {
      "id": "unmatched-name",
      "group": "Left for later",
      "name": "A module name the files' pattern cannot match",
      "system": "published-output-checks",
      "where": "`build-publishing`, the source files of the two umbrella-jar tasks",
      "gap": {
        "kind": "risk",
        "summary": "A name written as `./core` leaves its module's sources out of what the tasks watch. The folder is there and the scan reads it, but the pattern that finds the task's source files does not match it. A file added to that module and missing from the jar then keeps the last passing result.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt:168-177` — the pattern made from each name as it is written"
        ],
        "source": "plan.md §5",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      "options": [
        {
          "id": "leave-it",
          "name": "Leave it, and record it as a follow-up",
          "verdict": "accepted",
          "summary": "The fix covers the folder's presence alone; the module's files stay as they are watched today.",
          "link": "plan.md#5-risks-and-edge-cases",
          "source": "plan.md §3, §5"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "This fix does not change which source files the tasks watch.",
            "ref": "plan.md#5-risks-and-edge-cases",
            "excerpt": {
              "ref": "plan.md#5-risks-and-edge-cases",
              "heading": "5. Risks and edge cases",
              "paragraph": "A folder with no Kotlin source still asks nothing, so a wrong name that happens to name one passes where the meant module's files are missing from the jars. · A library with a wrong name in the setting fails `check` where it passed. What a check reports is no part of the framework's surface (`README.md`, \"How releases are versioned\"). · A name is tested as written. A nested path and a trailing slash are folders, as before. On a file system that ignores case, a name that differs from its folder's only in case finds that folder, and gets no folder line. · A name that the include pattern cannot …",
              "hash": "40dfdb7536e1"
            }
          },
          {
            "text": "It is recorded as a follow-up in #9's record once the fix is built.",
            "ref": "plan.md#documents-and-the-version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`. · `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`. · `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now fails `check` where it passed (#63). · These three change together: `ReleaseDocumentsGatingTest` fails until they …",
              "hash": "cf7b3aacb30d"
            }
          }
        ],
        "defense": "It is a fault of the tasks' inputs, apart from the missing finding this issue is about, and it stands today.",
        "steps": [],
        "tests": [],
        "risks": [
          "With such a name, a file added to the module and missing from the jar passes unseen until another input changes."
        ],
        "source": "plan.md §3, §5",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      "asBuilt": {
        "state": "as-planned",
        "commits": [
          "8093e66"
        ],
        "statements": [
          {
            "text": "The pattern that finds the tasks' source files was left as it was.",
            "state": "as-planned"
          },
          {
            "text": "Section 7 of #9's record holds the follow-up, which is #84.",
            "state": "as-planned",
            "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, but the open issues #32 to #39, which section 5 takes up. Its measured time in the README and CONTRIBUTING is the last row: the build measured this module's set on a warm TestKit home, and not the first run that those two files state.",
              "hash": "11e4e34ed008"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "From `1.0.1` on, a library whose umbrella setting names a folder that is not there fails `check`, where both umbrella checks passed. Every other library sees no difference. No setting, task name or API changes.",
    "release": {
      "bump": "fix",
      "version": "1.0.1",
      "note": "the framework line alone; the markers line stays at `1.0.0`"
    },
    "none": null,
    "downstream": [
      {
        "who": "Libraries with a name in `checks.umbrellaJars.modules` that is no folder",
        "kind": "consumer",
        "system": null,
        "effect": "behaviour",
        "summary": "`check` fails where it passed. The failure names the setting and each such name, ahead of what else is missing from the jar.",
        "link": "final-implementation.md#as-built"
      },
      {
        "who": "Every other library built with the framework",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "A library with no umbrella module skips both checks as before. A folder that holds no Kotlin source is still no finding, so a wrong name that happens to name one can still pass.",
        "link": "../consequences.md#8-known-gaps"
      }
    ],
    "adaptation": [
      {
        "who": "Libraries with a name in the setting that is no folder",
        "need": "required",
        "system": null,
        "summary": "Correct the name to the module's folder under the settings directory, or take it out.",
        "link": "plan.md#checkssettingskt"
      },
      {
        "who": "Every other library built with the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to adopt.",
        "link": "plan.md#1-requirements"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "final-implementation.md; #9's consequences.md §7, §8; plan.md §1, §3, §5, §6",
    "link": "final-implementation.md#as-built",
    "changes": [
      {
        "entry": "downstream.1",
        "what": "Two limits of the checks are recorded as known gaps: a wrong name that names a folder with no Kotlin source passes, and the names `\"\"`, `\".\"` and `\"..\"` get no finding for a missing folder.",
        "why": "The plan named the first among its risks and edge cases, and not the second: each of those names is a directory that exists. The record of the published-output checks (#9) now holds both.",
        "when": "Document",
        "ref": "2c29a98",
        "link": "../consequences.md#8-known-gaps"
      }
    ],
    "dump": {
      "computed": {
        "base": "cb54f18",
        "merge": "1972e01",
        "from": "git"
      },
      "dumps": [
        {
          "path": "acceptance-tests/api/acceptance-tests.api",
          "module": "acceptance-tests",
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
    "updated": "2026-12-26T18:52:32Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.gating.build.publishing.UmbrellaModuleFolderGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/UmbrellaModuleFolderGatingTest.kt",
        "tests": 1,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T18:52:32Z"
        },
        "rows": [
          "missing-folder",
          "scan-tests"
        ]
      }
    ],
    "amended": [
      {
        "class": "com.spartanlabs.testing.component.build.publishing.VerifyUmbrellaJarsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt",
        "tests": 7,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "missing-folder",
          "scan-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T18:52:32Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.publishing.UmbrellaJarScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UmbrellaJarScanComponentTest.kt",
        "tests": 3,
        "stage": "fix",
        "rows": [
          "missing-folder",
          "folder-without-kotlin",
          "scan-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T18:52:32Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.build.publishing.UmbrellaJarsIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt",
        "tests": 5,
        "stage": "fix",
        "rows": [
          "removed-folder",
          "folder-without-kotlin",
          "scan-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T18:52:32Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "com.spartanlabs.testing.deterministic.build.publishing.UmbrellaJarScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T18:49:51Z"
        }
      },
      {
        "class": "LibraryConventionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T18:49:51Z"
        }
      },
      {
        "class": "ReadmeSnippetsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T18:49:51Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-publishing": {
          "gating": 9,
          "component": 14,
          "integration": 15,
          "deterministic": 10
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 84,
      "title": "The umbrella-jar checks do not run again when a source of a module listed as ./x changes",
      "note": "The sources of a module listed by a name such as `./core` become an input of the checks. Until then a file added to it and missing from the jar leaves the last passing result standing (consequences.md §7)."
    }
  ],
  "documents": [
    {
      "label": "As built",
      "path": "final-implementation.md",
      "note": "the record of this fix: what was built, two deviations, the acceptance and what ran"
    },
    {
      "label": "The consequences: the umbrella checks' follow-up and known gaps",
      "path": "../consequences.md#7-follow-ups-this-unit-leaves",
      "note": "#9's record holds them for this fix: section 7 the follow-up (#84), section 8 the gaps"
    },
    {
      "label": "The roadmap's units, in order",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is in unit 5, `first-fixes`, with #73 and #37"
    },
    {
      "label": "The releases the order implies",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies",
      "note": "the unit is a fix release: what a check reports is no part of the surface"
    },
    {
      "label": "The plan that built the umbrella checks",
      "path": "../plan.md#55-the-umbrella-jar-checks",
      "note": "#9, whose work this fixes"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The sizing was recorded at 2026-12-26 16:34:35 UTC: The clock read 16:30:34 when the issue was sized. The event was sent again with the worktree's path once that was known, and took the time of that second arrival. It is recorded at 16:30:34 UTC; the run's start and the visits it bounds (plan, sizing) move with it.",
        "when": "2026-12-26",
        "retime": {
          "event": "sized",
          "from": "2026-12-26T16:34:35Z",
          "to": "2026-12-26T16:30:34Z"
        }
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "9": "../dashboard.html",
    "46": "../../5-ci/46-nested-builds-maven-central-429/dashboard.html",
    "57": "../../3-repository-build/57-own-release-guard/dashboard.html",
    "65": "../../../65-roadmap-after-1-0-0/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "published-output-checks": "../../../../dashboards/published-output-checks/index.html"
    }
  }
}
);
