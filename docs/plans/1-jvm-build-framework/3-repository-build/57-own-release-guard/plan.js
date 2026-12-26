/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 57,
  "slug": "57-own-release-guard",
  "folder": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard",
  "kind": "issue",
  "title": "Own release guard",
  "issueTitle": "The framework's own build does not refuse a release of one module beside an upload of another",
  "function": "The convention `buildframework.publication` in `build-logic` sets up the publication of the five modules this repository publishes. The Maven publish plugin sends what one build uploads to Maven Central as one deployment, and releases all of it if the build releases any module of it. A build that releases one module with `publishAndReleaseToMavenCentral` and only uploads another with `publishToMavenCentral` therefore releases both, and a release cannot be undone. The publishing plugin refuses such a build for a library; the convention does not. The fix the issue proposes: the same refusal in the convention, with a test. The roadmap after 1.0.0 (#65) puts it before the next release, because the framework and the markers are released apart from then on.",
  "status": "built",
  "sized": "2026-12-26T12:58:23Z",
  "parent": null,
  "fixOf": {
    "issue": 3,
    "title": "The repository's own build",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-57-own-release-guard",
  "baseline": {
    "ref": "main",
    "sha": "c9b3b6aebef5d44871065e3739eae297e5d45912",
    "date": "2026-12-25"
  },
  "asBuilt": {
    "sha": "cb54f18e6139cb17a8c1e67da046069df6049493",
    "merge": "cb54f18e6139cb17a8c1e67da046069df6049493",
    "pr": 83,
    "date": "2026-12-26",
    "at": "2026-12-26T14:47:27Z",
    "commits": [
      {
        "sha": "485c282",
        "at": "2026-12-26T13:18:28Z",
        "step": "plan"
      },
      {
        "sha": "80ddf51",
        "at": "2026-12-26T13:22:42Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "c9b3b6a",
        "merge": "cb54f18",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 32,
        "add": 13346,
        "del": 244,
        "byKind": {
          "tests": {
            "files": 4,
            "add": 293,
            "del": 1
          },
          "build": {
            "files": 3,
            "add": 105,
            "del": 2
          },
          "documents": {
            "files": 6,
            "add": 304,
            "del": 6
          },
          "boards": {
            "files": 19,
            "add": 12644,
            "del": 235
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 23,
          "add": 12942,
          "del": 237,
          "kinds": {
            "documents": 300,
            "boards": 12879
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 10,
              "add": 12540,
              "del": 83,
              "kinds": {
                "documents": 300,
                "boards": 12323
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 7,
                  "add": 11994,
                  "del": 2,
                  "kinds": {
                    "documents": 300,
                    "boards": 11696
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 6,
                      "add": 11992,
                      "del": 0,
                      "kinds": {
                        "documents": 296,
                        "boards": 11696
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/14-first-release/",
                      "files": 1,
                      "add": 2,
                      "del": 2,
                      "kinds": {
                        "documents": 4
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 13,
              "add": 402,
              "del": 154,
              "kinds": {
                "boards": 556
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 4,
                  "add": 246,
                  "del": 70,
                  "kinds": {
                    "boards": 316
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-harness/",
                  "files": 4,
                  "add": 60,
                  "del": 32,
                  "kinds": {
                    "boards": 92
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 6,
          "add": 236,
          "del": 3,
          "kinds": {
            "tests": 132,
            "build": 107
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 5,
              "add": 234,
              "del": 1,
              "kinds": {
                "tests": 132,
                "build": 103
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 3,
                  "add": 131,
                  "del": 1,
                  "kinds": {
                    "tests": 132
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 3,
                      "add": 131,
                      "del": 1,
                      "kinds": {
                        "tests": 132
                      },
                      "system": "repository-build"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 2,
                  "add": 103,
                  "del": 0,
                  "kinds": {
                    "build": 103
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 2,
                      "add": 103,
                      "del": 0,
                      "kinds": {
                        "build": 103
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
          "path": "test-harness/",
          "files": 1,
          "add": 162,
          "del": 0,
          "kinds": {
            "tests": 162
          },
          "system": "test-harness",
          "children": [
            {
              "path": "test-harness/src/",
              "files": 1,
              "add": 162,
              "del": 0,
              "kinds": {
                "tests": 162
              },
              "system": "test-harness",
              "children": [
                {
                  "path": "test-harness/src/test/",
                  "files": 1,
                  "add": 162,
                  "del": 0,
                  "kinds": {
                    "tests": 162
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/test/kotlin/",
                      "files": 1,
                      "add": 162,
                      "del": 0,
                      "kinds": {
                        "tests": 162
                      },
                      "system": "test-harness"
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
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/dashboard.html",
          "add": 7705,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/plan.js",
          "add": 1997,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/plan.json",
          "add": 1994,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 182,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 182,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 182,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/plan.md",
          "add": 204,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt",
          "add": 162,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 123,
          "del": 35,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/content.json",
          "add": 116,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
          "add": 100,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/UploadWithoutReleaseDeterministicTest.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/57-own-release-guard/final-implementation.md",
          "add": 80,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 48,
          "del": 26,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 37,
          "del": 15,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/index.html",
          "add": 30,
          "del": 16,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/content.json",
          "add": 23,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/UploadWithoutReleaseGatingTest.kt",
          "add": 28,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
          "add": 12,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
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
          "path": "docs/dashboards/test-harness/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "add": 12,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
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
          "path": "docs/dashboards/systems.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/workspace.dsl",
          "add": 3,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/14-first-release/consequences.md",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
          "add": 3,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "CHANGELOG.md",
          "add": 2,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/workspace.dsl",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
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
    "since": "2026-12-26T14:51:20Z",
    "updated": "2026-12-26T14:51:20Z",
    "detail": "Landed in PR #83.",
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
        "id": "refusal",
        "name": "The refusal and its tests",
        "state": "done",
        "rows": [
          "upload-refusal",
          "refusal-tests",
          "contributing",
          "changelog"
        ],
        "started": "2026-12-26T13:19:49Z",
        "finished": "2026-12-26T13:37:05Z",
        "report": "The regression test failed on the code as it was and passes with the refusal. A dry run that releases build-base and only uploads markers-core is now refused before any task runs, and names both. The checks of build-logic (243 tests) and the convention tests of test-harness (49) pass."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-26T14:51:20Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T12:58:23Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T12:58:23Z",
          "ended": "2026-12-26T13:18:30Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-26T12:58:23Z"
          },
          "detail": "This repository's publication convention gets the refusal the publishing plugin already has: no upload of one module beside a release of another.",
          "plan": {
            "state": "writing",
            "since": "2026-12-26T12:58:23Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T13:18:30Z",
          "ended": "2026-12-26T13:19:49Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T13:18:30Z"
          },
          "detail": "The publication convention will refuse, before any task runs, a build that releases one module and only uploads another, in the publishing plugin's own words.",
          "branch": "fix/issue-57-own-release-guard"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T13:19:49Z",
          "ended": "2026-12-26T13:37:17Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T13:37:05Z",
            "note": "refusal reported done; Quality Review next"
          },
          "detail": "The regression test failed on the code as it was and passes with the refusal. A dry run that releases build-base and only uploads markers-core is now refused before any task runs, and names both. The checks of build-logic (243 tests) and the convention tests of test-harness (49) pass.",
          "stages": [
            {
              "id": "refusal",
              "name": "The refusal and its tests",
              "state": "done",
              "rows": [
                "upload-refusal",
                "refusal-tests",
                "contributing",
                "changelog"
              ],
              "started": "2026-12-26T13:19:49Z",
              "finished": "2026-12-26T13:37:05Z",
              "report": "The regression test failed on the code as it was and passes with the refusal. A dry run that releases build-base and only uploads markers-core is now refused before any task runs, and names both. The checks of build-logic (243 tests) and the convention tests of test-harness (49) pass."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T13:37:17Z",
          "ended": "2026-12-26T13:48:48Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T13:37:17Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T13:48:48Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on 2 findings, both on the tests; the code has no finding. They touch one Row, the tests of the convention's refusal. The check finds the Maven publish plugin's upload and release tasks by name and reads the upload's version input, and a component test is asked for that holds those names and that input. A gating test, which runs before a commit, is asked for of the upload decision. The pass ran 41 test classes of `build-logic` and `test-harness`: all 311 tests passed (91 gating, 114 component, 45 integration, 38 deterministic, 23 nonfunctional)."
            }
          ]
        },
        {
          "since": "2026-12-26T13:50:06Z",
          "ended": "2026-12-26T13:56:22Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T13:50:06Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-26",
              "at": "2026-12-26T13:56:22Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-26T13:48:48Z",
          "ended": "2026-12-26T13:50:06Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T13:50:05Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "A component test holds the plugin's two task names and the version input that the check reads, and a gating test holds the upload decision. The checks of build-logic pass, 245 tests.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-26T13:50:05Z",
                "report": "A component test holds the plugin's two task names and the version input that the check reads, and a gating test holds the upload decision. The checks of build-logic pass, 245 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-26T13:50:05Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T13:48:48Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on 2 findings, both on the tests; the code has no finding. They touch one Row, the tests of the convention's refusal. The check finds the Maven publish plugin's upload and release tasks by name and reads the upload's version input, and a component test is asked for that holds those names and that input. A gating test, which runs before a commit, is asked for of the upload decision. The pass ran 41 test classes of `build-logic` and `test-harness`: all 311 tests passed (91 gating, 114 component, 45 integration, 38 deterministic, 23 nonfunctional)."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-26T13:56:22Z",
          "ended": "2026-12-26T14:35:43Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-26T14:34:16Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-26T13:56:30Z",
                "finished": "2026-12-26T14:04:30Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-26T14:04:30Z",
                "finished": "2026-12-26T14:12:30Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-26T14:12:30Z",
                "finished": "2026-12-26T14:14:00Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-26T14:14:00Z",
                "finished": "2026-12-26T14:21:33Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-26T14:21:33Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-26T14:21:33Z",
                "finished": "2026-12-26T14:29:32Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-26T14:29:32Z",
                "finished": "2026-12-26T14:34:16Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-26T14:35:43Z",
          "ended": "2026-12-26T14:36:23Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-26T14:35:43Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-26T14:36:23Z",
          "ended": "2026-12-26T14:51:20Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-26T14:36:23Z",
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
        "at": "2026-12-26T13:48:48Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "note": "Changes requested on 2 findings, both on the tests; the code has no finding. They touch one Row, the tests of the convention's refusal. The check finds the Maven publish plugin's upload and release tasks by name and reads the upload's version input, and a component test is asked for that holds those names and that input. A gating test, which runs before a commit, is asked for of the upload decision. The pass ran 41 test classes of `build-logic` and `test-harness`: all 311 tests passed (91 gating, 114 component, 45 integration, 38 deterministic, 23 nonfunctional)."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-26",
        "at": "2026-12-26T13:56:22Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html"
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
          "started": "2026-12-26T13:56:30Z",
          "finished": "2026-12-26T14:04:30Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-26T14:04:30Z",
          "finished": "2026-12-26T14:12:30Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-26T14:12:30Z",
          "finished": "2026-12-26T14:14:00Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-26T14:14:00Z",
          "finished": "2026-12-26T14:21:33Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-26T14:21:33Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T14:21:33Z",
          "finished": "2026-12-26T14:29:32Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T14:29:32Z",
          "finished": "2026-12-26T14:34:16Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-26",
      "ref": "#57",
      "note": "no research step: the gaps from the issue, the code at the baseline and the landed records that name the issue"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "no architecture step: the options from plan.md §3 and §4"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "the convention refuses, before any task runs, a build that releases one module and only uploads another"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-26",
      "ref": "PR #83",
      "note": "merged as cb54f18"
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
      "label": "Branch `fix/issue-57-own-release-guard` cut; implementation starts at refusal"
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
      "label": "Correction: 1 stage done; Quality Review 2 current"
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
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile plan current"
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
      "label": "Landed in PR #83, merge cb54f18",
      "ref": "PR #83"
    }
  ],
  "rows": [
    {
      "id": "upload-refusal",
      "group": "Code",
      "name": "The refusal of an upload beside another module's release",
      "system": "repository-build",
      "where": "`build-logic`, the convention `buildframework.publication`",
      "gap": {
        "kind": "bug",
        "summary": "A build can release a module of the framework that it was only asked to upload. The convention switches automatic release off for each module, but nothing in it looks at what the build's other modules do. When one of them is released, the whole upload is released with it. The publishing plugin has this check for a library: it runs once the task graph is ready and fails the build before any task runs.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:43` — `publishToMavenCentral(automaticRelease = false, …)`, the convention's one statement on releasing",
          "`build-base/build.gradle.kts:15`, `build-catalog/build.gradle.kts:20`, `build-jvm-library/build.gradle.kts:14`, `build-publishing/build.gradle.kts:14` and `markers-core/build.gradle.kts:17` — the five modules that apply the convention",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:58` — the publishing plugin's check, hooked to the task graph",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:118-184` — the check itself, `refuseReleasingUpload` and `checkUploadWithoutRelease`, which are not public"
        ],
        "source": "#57",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57"
      },
      "options": [
        {
          "id": "copied-decision",
          "name": "The library's decision, copied into `build-logic`",
          "summary": "The convention gets a check of its own, which decides as the publishing plugin does for a library and fails with the same messages.",
          "verdict": "accepted",
          "signature": "Project.refuseReleasingUpload()",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "depend-on-the-plugin",
          "name": "`build-logic` calls the publishing plugin's own check",
          "summary": "One source for the decision, taken from `build-publishing`.",
          "why": "`build-logic` is built before every module, so it cannot depend on `build-publishing`, whose functions are not public besides.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "one-file-in-both-builds",
          "name": "One file compiled into both builds",
          "summary": "The decision stands in a source file that `build-logic` and `build-publishing` both compile.",
          "why": "It would rearrange a published module's sources, and the samples of `test-harness`, which copy `build-logic/` and the two catalog files alone, would have to copy it too.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A build that uploads a module at a release version without its own release, beside another module's release, fails before any of its tasks runs.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module on `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "1eebba3631e0"
            }
          },
          {
            "text": "The failure names the module and the release, in the words the publishing plugin uses.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module on `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "1eebba3631e0"
            }
          },
          {
            "text": "A build that releases every module it uploads passes as today, and so do an upload at a `-SNAPSHOT` version, publishing to the `test` repository or to Maven local, and, with isolated projects off, a build that only uploads.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module on `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "1eebba3631e0"
            }
          },
          {
            "text": "With Gradle's isolated projects on, an upload at a release version without the module's own release fails, since a module cannot read another's tasks there.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module on `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "1eebba3631e0"
            }
          },
          {
            "text": "The decision is a copy of the publishing plugin's in `build-logic`, not a source the two share.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "The library's question whether its repository is a directory on this machine is left out, since it has no case here.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          }
        ],
        "defense": "A bug fix in the build of this repository alone. The Maven publish plugin sends one deployment for a whole build, and the release of any module releases all of it, so the check belongs to the module that is only uploaded. It runs once the task graph is ready and finds a release by its task's name, whichever plugin set that module up. An upload whose version cannot be read counts as one at a release version.",
        "steps": [
          {
            "id": "check",
            "what": "Add `refuseReleasingUpload()` and the decision behind it, `checkUploadWithoutRelease`, in a region of their own after the signing region.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
            ],
            "check": "the new deterministic test, every case of the decision",
            "link": "plan.md#3-fix"
          },
          {
            "id": "convention",
            "what": "Call it in the convention after the `mavenPublishing { }` block, and say in the header comment that such a build fails before any task runs.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "the new integration test, which fails before the fix and passes after it",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "integration — `MultiModulePublicationReleaseIntegrationTest`, new: the refused build and the builds that pass",
          "deterministic — `UploadWithoutReleaseDeterministicTest`, new: the decision, case by case"
        ],
        "risks": [
          "With isolated projects on, an upload that nothing releases is refused too, as the publishing plugin refuses it for a library of more than one project. Nothing in this repository turns them on.",
          "A release of several modules that leaves one's release task out with `-x` is refused for that module.",
          "Only an upload from a computer meets the check: the shared release workflow uploads the files itself, and CI uploads nothing to Maven Central.",
          "In a later Maven publish plugin, a renamed task fails every build at once, and a renamed version input makes the check stricter, never looser.",
          "Until #79 every release of the framework goes through this convention, and `markers-core` stays on it until #80. It stays covered in between, since a release is found by its task's name."
        ],
        "source": "plan.md §1, §2, §3, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
          "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
        ],
        "statements": [
          {
            "text": "The convention calls `refuseReleasingUpload()` after its `mavenPublishing { }` block. A build that releases one module and only uploads another at a release version now fails before any task runs.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "89e41dd76e06"
            }
          },
          {
            "text": "The failure names the module and the release, in the publishing plugin's words. A dry run that releases `build-base` and only uploads `markers-core` was refused and named both.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "89e41dd76e06"
            }
          },
          {
            "text": "The builds that passed before still pass: every uploaded module released, a `-SNAPSHOT` upload beside a release, publishing to the `test` repository or to Maven local, and, with isolated projects off, an upload alone. On this repository's own build, dry runs of `publishToMavenCentral` and of `publishAndReleaseToMavenCentral` pass.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "89e41dd76e06"
            }
          },
          {
            "text": "With isolated projects on, an upload at a release version without the module's own release fails, with the publishing plugin's message for that case. That holds even where nothing would release it, which is recorded as a known gap. A release of every uploaded module passes, with no configuration-cache problem.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "89e41dd76e06"
            }
          },
          {
            "text": "The decision is a copy in `build-logic`: `checkUploadWithoutRelease`, beside `refuseReleasingUpload()` in `PublicationDefaults.kt`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The check (section 3). `PublicationDefaults.kt` has a region \"the upload to Maven Central and its release\": `Project.refuseReleasingUpload()`, which `buildframework.publication` calls after its `mavenPublishing { }` block; `checkUploadWithoutRelease`, which decides; and `InjectedBuildFeatures`, through which a precompiled script plugin reads Gradle's `BuildFeatures`. When the task graph is ready, before any task runs, it passes a module that the build does not upload or that it also releases, and an upload at a `-SNAPSHOT` version. Any other upload fails beside another module's release and, …",
              "hash": "77ce61557ea5"
            }
          },
          {
            "text": "The copy leaves out the question whether the repository is a directory on this machine.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`InjectedBuildFeatures` carries KDoc, and the plan's line comment stands where an instance is made, in `refuseReleasingUpload()`. The plan has the comment above the interface.",
            "why": "The interface and its property `buildFeatures` are `internal`, and the documentation standard asks for KDoc on every `internal` declaration. The comment gives the reason for the interface: a precompiled script plugin has no constructor to inject into, so it reads the service through an instance that `ObjectFactory` makes.",
            "when": "The refusal and its tests; the comment moved at Document",
            "ref": "9d51043",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "refusal-tests",
      "group": "Tests",
      "name": "Tests of the convention's refusal",
      "system": "repository-build",
      "where": "`build-logic`'s own tests, and the nested builds in `test-harness`",
      "gap": {
        "kind": "missing",
        "summary": "No test runs a release of one framework module beside an upload of another. The convention's release test looks at one module alone, and its one nested build of two published modules is about signing. The publishing plugin's refusal is tested both ways: its decision on its own, and in nested builds of several modules.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:190-206` — the release test, on one catalog module",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationSigningIntegrationTest.kt` — two modules on the convention in one build, for the signing rule",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UploadWithoutReleaseDeterministicTest.kt:33` — the publishing plugin's decision, case by case",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt:159` — a release of one library beside an upload of the other, refused"
        ],
        "source": "#57",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57"
      },
      "options": [
        {
          "id": "dry-runs-and-decision",
          "name": "Nested dry runs of two modules, and the decision on its own",
          "summary": "The builds run with `--dry-run`: no task runs, nothing is uploaded, and no signing key or Maven Central account is needed. The decision is tested case by case beside them.",
          "verdict": "accepted",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An integration test releases module `:a` beside an upload of `:b` in a nested build, and asserts that no task is listed and that the failure names `:b`.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, in `test-harness`, `com.spartanlabs.testing.integration.buildlogic`. · Path: `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt` (new). · Sample: `ConventionSamples.publishingModules()`, the modules `:a` and `:b`, beside a copy of `build-logic`, as in `MultiModulePublicationSigningIntegrationTest`. Every build is a `--dry-run` with the configuration cache on: no task runs, nothing is uploaded, and no signing key or Central account is needed. · Test: `a release of a beside an upload of b …",
              "hash": "edbc0c9813db"
            }
          },
          {
            "text": "The same class runs the builds that must pass, and the upload and the release with isolated projects on.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, in `test-harness`, `com.spartanlabs.testing.integration.buildlogic`. · Path: `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt` (new). · Sample: `ConventionSamples.publishingModules()`, the modules `:a` and `:b`, beside a copy of `build-logic`, as in `MultiModulePublicationSigningIntegrationTest`. Every build is a `--dry-run` with the configuration cache on: no task runs, nothing is uploaded, and no signing key or Central account is needed. · Test: `a release of a beside an upload of b …",
              "hash": "edbc0c9813db"
            }
          },
          {
            "text": "A deterministic test holds the decision to every case, an unknown version among them, and to each failure's whole message.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, in `test-harness`, `com.spartanlabs.testing.integration.buildlogic`. · Path: `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt` (new). · Sample: `ConventionSamples.publishingModules()`, the modules `:a` and `:b`, beside a copy of `build-logic`, as in `MultiModulePublicationSigningIntegrationTest`. Every build is a `--dry-run` with the configuration cache on: no task runs, nothing is uploaded, and no signing key or Central account is needed. · Test: `a release of a beside an upload of b …",
              "hash": "edbc0c9813db"
            }
          },
          {
            "text": "No other module's tests are run for the change, since no published file changes.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, in `test-harness`, `com.spartanlabs.testing.integration.buildlogic`. · Path: `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt` (new). · Sample: `ConventionSamples.publishingModules()`, the modules `:a` and `:b`, beside a copy of `build-logic`, as in `MultiModulePublicationSigningIntegrationTest`. Every build is a `--dry-run` with the configuration cache on: no task runs, nothing is uploaded, and no signing key or Central account is needed. · Test: `a release of a beside an upload of b …",
              "hash": "edbc0c9813db"
            }
          }
        ],
        "defense": "The regression test fails today, because the build succeeds and lists both modules' tasks. The nested builds are dry runs with the configuration cache on, so they also show that the check adds no configuration-cache problem. The deterministic test runs on `check`.",
        "steps": [
          {
            "id": "integration",
            "what": "Add the integration test on the sample of two published modules, beside a copy of `build-logic`.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt"
            ],
            "check": "`./gradlew :test-harness:integrationTest --tests \"*MultiModulePublicationReleaseIntegrationTest\"`, failing before the fix and passing after it",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "deterministic",
            "what": "Add the deterministic test of the decision, and name the upload decision in the description of `deterministicTest`.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/UploadWithoutReleaseDeterministicTest.kt",
              "build-logic/build.gradle.kts"
            ],
            "check": "`./gradlew :build-logic:check`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "conventions",
            "what": "Run the harness's other tests of the conventions, which build with the check.",
            "check": "the `buildlogic` classes of `:test-harness:integrationTest` and `:test-harness:nonfunctionalTest`",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "integration — `MultiModulePublicationReleaseIntegrationTest`, new",
          "deterministic — `UploadWithoutReleaseDeterministicTest`, new",
          "integration and nonfunctional — the harness's tests of the conventions, run again"
        ],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#4-regression-test"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/UploadWithoutReleaseDeterministicTest.kt",
          "build-logic/build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/UploadWithoutReleaseGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
        ],
        "statements": [
          {
            "text": "The regression test releases `:a` beside an upload of `:b` in a nested dry run, and asserts that no task is listed and that the failure names `:b`. It failed before the fix and passes after it.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The check (section 3). `PublicationDefaults.kt` has a region \"the upload to Maven Central and its release\": `Project.refuseReleasingUpload()`, which `buildframework.publication` calls after its `mavenPublishing { }` block; `checkUploadWithoutRelease`, which decides; and `InjectedBuildFeatures`, through which a precompiled script plugin reads Gradle's `BuildFeatures`. When the task graph is ready, before any task runs, it passes a module that the build does not upload or that it also releases, and an upload at a `-SNAPSHOT` version. Any other upload fails beside another module's release and, …",
              "hash": "77ce61557ea5"
            }
          },
          {
            "text": "The same class, `MultiModulePublicationReleaseIntegrationTest`, holds six more tests: the builds that must pass, and the upload and the release with isolated projects on.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The check (section 3). `PublicationDefaults.kt` has a region \"the upload to Maven Central and its release\": `Project.refuseReleasingUpload()`, which `buildframework.publication` calls after its `mavenPublishing { }` block; `checkUploadWithoutRelease`, which decides; and `InjectedBuildFeatures`, through which a precompiled script plugin reads Gradle's `BuildFeatures`. When the task graph is ready, before any task runs, it passes a module that the build does not upload or that it also releases, and an upload at a `-SNAPSHOT` version. Any other upload fails beside another module's release and, …",
              "hash": "77ce61557ea5"
            }
          },
          {
            "text": "`UploadWithoutReleaseDeterministicTest` holds the decision to every case in three parameterized tests, 12 cases in all, an unknown version among them, and each failure to its whole message. Two tests the plan does not list were added: `UploadWithoutReleaseGatingTest` holds the decision before a commit, and a test in `PublicationConventionComponentTest` holds the two task names and the version input that the check reads.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The check (section 3). `PublicationDefaults.kt` has a region \"the upload to Maven Central and its release\": `Project.refuseReleasingUpload()`, which `buildframework.publication` calls after its `mavenPublishing { }` block; `checkUploadWithoutRelease`, which decides; and `InjectedBuildFeatures`, through which a precompiled script plugin reads Gradle's `BuildFeatures`. When the task graph is ready, before any task runs, it passes a module that the build does not upload or that it also releases, and an upload at a `-SNAPSHOT` version. Any other upload fails beside another module's release and, …",
              "hash": "77ce61557ea5"
            }
          },
          {
            "text": "No other module's tests were run. `build-logic`'s passed: 245 on `check`, 7 integration and 12 nonfunctional. So did the harness's tests of the conventions: 38 integration, the new class's seven among them, and 11 nonfunctional.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-26, on Linux, with the mirror of Maven Central (deviation 2).",
              "hash": "3b445b5ca1c6"
            }
          }
        ],
        "changes": [
          {
            "what": "The test commands took the repository's mirror of Maven Central: each ran with `-I .github/gradle/maven-central-mirror.init.gradle.kts`, and the nested builds had the same script in `build/testkit/home/init.d`, as CI's have.",
            "why": "Maven Central answered HTTP 429 (\"too many requests\"). The tasks and the test filters are the plan's.",
            "when": "The refusal and its tests",
            "ref": "49884e5",
            "link": "../../5-ci/46-nested-builds-maven-central-429/final-implementation.md#as-built"
          },
          {
            "what": "`PublicationConventionComponentTest` has one more test, which the plan does not list. On a version-catalog module at `1.0.0`, `prepareMavenCentralPublishing` and `enableAutomaticMavenCentralPublishing` are registered, and the first's input `version` is `1.0.0`.",
            "why": "The check finds all three by name, so `check` notices when a later Maven publish plugin renames one. `build-publishing` has a component test of the two tasks too. Quality Review 1 asked for the test.",
            "when": "Quality Review 1 fixes",
            "ref": "49884e5",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`UploadWithoutReleaseGatingTest` is a further new class, which the plan does not list, in `build-logic`'s gating set, whose task description names it. Beside another module's release, `checkUploadWithoutRelease` passes an upload at `1.0-SNAPSHOT` and fails one at `1.0`.",
            "why": "The decision stands between a build and a release, which cannot be undone, so the pre-commit set covers it, as `build-publishing`'s does for its own. Quality Review 1 asked for the test.",
            "when": "Quality Review 1 fixes",
            "ref": "49884e5",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "The contributors' guide on a release from a computer",
      "system": "repository-build",
      "where": "`CONTRIBUTING.md`, Releases and the row of `buildframework.publication`",
      "gap": {
        "kind": "debt",
        "summary": "The guide asks a person to do what the build does not check. It says to name the release task of every module whose version moved in one invocation, because a release takes every upload of its build, and links this issue as the reason. Its row on the convention says that an upload releases nothing, which does not hold beside another module's release.",
        "evidence": [
          "`CONTRIBUTING.md:374-377` — the one invocation, with the link to #57",
          "`CONTRIBUTING.md:151` — the convention's row, \"an upload to Maven Central releases nothing, whatever Gradle property is set\"",
          "`docs/plans/1-jvm-build-framework/14-first-release/consequences.md:135-137` — the guard replaces the guide's sentence when it lands"
        ],
        "source": "#14, consequences §5",
        "link": "../../14-first-release/consequences.md#5-neighbouring-issues"
      },
      "options": [
        {
          "id": "say-the-build-refuses",
          "name": "Say in both places that such a build fails",
          "summary": "The paragraph on a release from a computer and the convention's row each say what the build does.",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "readme-too",
          "name": "Change the README as well",
          "summary": "The README is the account of what a library applies.",
          "why": "What a library applies is as it was, and the README already describes a library's refusal.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The guide keeps the rule of one invocation and adds that a build that releases one module and only uploads another fails before any of its tasks runs; the link to #57 goes.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "The row of `buildframework.publication` says that a build that releases another module and only uploads this one fails before any task runs.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "The README stays as it is.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          }
        ],
        "defense": "The guide linked this issue as the reason for its rule. With the check in place the rule still holds, and the guide says what happens to a build that breaks it.",
        "steps": [
          {
            "id": "guide",
            "what": "Reword the sentence on a release from a computer, and extend the convention's row.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CONTRIBUTING.md"
        ],
        "statements": [
          {
            "text": "The Releases paragraph keeps the rule of one invocation and says that a build that releases one module and only uploads another fails before any of its tasks runs. Its link to #57 is gone.",
            "state": "as-planned"
          },
          {
            "text": "The row of `buildframework.publication` says that a build that releases another module and only uploads this one fails before any task runs, and names #57.",
            "state": "as-planned"
          },
          {
            "text": "The README was left as it was.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the refusal",
      "system": "repository-build",
      "where": "`CHANGELOG.md`, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog says nothing of a release that takes another module's upload with it. The `### Fixed` section of `## [Unreleased]` holds one entry, on the mirror of Maven Central that CI's builds ask first.",
        "evidence": [
          "`CHANGELOG.md:17-20` — `### Fixed` and its one entry (#46)"
        ],
        "source": "#57",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57"
      },
      "options": [
        {
          "id": "repository-changelog",
          "name": "An entry in the repository's changelog",
          "summary": "It stands under `### Fixed` of `## [Unreleased]`.",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "markers-changelog-too",
          "name": "An entry in the markers' changelog as well",
          "summary": "`markers-core` is on the convention too, and has a changelog of its own.",
          "why": "The module's published files stay as they are.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` says under `### Fixed` that the repository's own build fails, before any task runs, where the release of one module would release another that the build only uploads.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "The entry says that no published file changes.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "`markers-core/CHANGELOG.md` takes no entry.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          }
        ],
        "defense": "`build-logic` is never published, and the check writes nothing into a publication. So neither version line moves, and the entry stays under `[Unreleased]`.",
        "steps": [
          {
            "id": "entry",
            "what": "Add the entry under `### Fixed` of `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3, §6",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "statements": [
          {
            "text": "One entry was added under `### Fixed` of `## [Unreleased]`: the repository's own build fails, before any task runs, where the release of one module would release another that the build only uploads.",
            "state": "as-planned"
          },
          {
            "text": "The entry says that no published file changes.",
            "state": "as-planned"
          },
          {
            "text": "`markers-core/CHANGELOG.md` was left as it was.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "landed-records",
      "group": "Documents",
      "name": "The landed records that carry this gap",
      "system": "repository-build",
      "where": "`consequences.md` of #3 and #14",
      "gap": {
        "kind": "debt",
        "summary": "Two landed records will be out of date once the build refuses. The repository build's own record (#3) lists as a known gap that a release takes every upload of its build. The first release's record (#14) lists the guard as an open neighbour, a gap that stays and a follow-up.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/3-repository-build/consequences.md:177-182` — the known gap, which names #57",
          "`docs/plans/1-jvm-build-framework/14-first-release/consequences.md:135`, `:179` and `:204` — the open neighbour, the gap that stays and the follow-up"
        ],
        "source": "#3, consequences §8",
        "link": "../consequences.md#8-known-gaps"
      },
      "options": [
        {
          "id": "mark-gaps-and-follow-up",
          "name": "Mark each known gap and follow-up that the refusal closes",
          "summary": "Three places take a **Closed** mark: the known gap in #3's record, and in #14's the row of that same gap and the follow-up on a guard.",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "mark-neighbours-too",
          "name": "Mark the entries among the neighbouring issues too",
          "summary": "The records of #14 and #23 each list #57 as open in their section 5.",
          "why": "Those entries say what was open when each change landed, and the entries for #23 were left so when it landed.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Once the refusal is built, the known gap in #3's record, that a release takes every upload of its build, is marked closed.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "In #14's record, the row of that same gap, which says that it stays, and the follow-up on a guard are marked closed.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "Each mark links this issue's plan.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          },
          {
            "text": "The entries for #57 among the neighbouring issues of #14 and #23 stay as they are.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "",
              "hash": "be468f396c0a"
            }
          }
        ],
        "defense": "The marks go where a record carries the gap as one that stays, or the guard as work still to do. An entry among the neighbouring issues says what was open when its change landed, and that stays true.",
        "steps": [
          {
            "id": "marks",
            "what": "Once the refusal is built, write the mark in section 8 of #3's record and in sections 6 and 7 of #14's.",
            "files": [
              "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
              "docs/plans/1-jvm-build-framework/14-first-release/consequences.md"
            ],
            "check": "each mark links this folder's `plan.md`",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "docs/plans/1-jvm-build-framework/14-first-release/consequences.md"
        ],
        "statements": [
          {
            "text": "Section 8 of #3's record marks the known gap **Closed** by #57: the convention refuses such a build before any of its tasks runs. The section also gained the two limits that the check keeps, as known gaps.",
            "state": "as-planned",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "A JDK 21 that only an earlier download provides. The build downloads no toolchain, and on the machine it was verified on, Gradle's toolchain detection finds a JDK 21 only in the Gradle user home, where an earlier build auto-provisioned it. Gradle 9.7.1 reports that use as deprecated, to fail with an error in Gradle 10 (`final-implementation.md`). A build there passes today and fails once the wrapper moves to Gradle 10, unless a JDK 21 is installed where detection finds it, as `CONTRIBUTING.md` asks; a CI runner installs one ([#5][i5]). · `componentTest`'s description leaves out the …",
              "hash": "ea4ca949c28b"
            }
          },
          {
            "text": "In #14's record, the row of that same gap in section 6 and the follow-up on a guard in section 7 are marked **Closed** by #57.",
            "state": "as-planned",
            "ref": "../../14-first-release/consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../../14-first-release/consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "",
              "hash": "c2d5fb9fe952"
            }
          },
          {
            "text": "Each of the three marks links this issue's `plan.md`.",
            "state": "as-planned"
          },
          {
            "text": "The entries for #57 in section 5 of #14's record and of #23's were left as they were.",
            "state": "as-planned"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "No published file changes and no version moves. In this repository, a build that releases one module and only uploads another at a release version now fails before any task runs, where it used to release both. Every other build passes as before while isolated projects are off, as they are here.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "a `build:` change: `build-logic` is never published, and neither version line moves"
    },
    "none": null,
    "downstream": [
      {
        "who": "Whoever uploads or releases the framework's modules from a computer",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "A build that would release a module it only uploads is refused, and the failure names the module and the release. The shared release workflow and CI run no upload task, so they never meet the check. With isolated projects on, which nothing in the repository turns on, an upload at a release version without its release is refused even where nothing would release it. On a hit of the configuration cache the check does not run again: the stored build is one it let through.",
        "link": "../consequences.md#8-known-gaps"
      },
      {
        "who": "Libraries built with the framework",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "No published file changes; the publishing plugin already refuses such a build for a library.",
        "link": "plan.md#6-version-control"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever releases the framework's modules from a computer",
        "need": "required",
        "system": "repository-build",
        "summary": "A build that releases any module names `publishAndReleaseToMavenCentral` for each module it uploads at a release version. The contributors' guide asks for that already; the build now holds to it.",
        "link": "plan.md#3-fix"
      },
      {
        "who": "Libraries built with the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to adopt.",
        "link": "plan.md#6-version-control"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "final-implementation.md; #3's consequences.md §8; plan.md §1, §3, §5, §6",
    "link": "final-implementation.md#as-built",
    "changes": [
      {
        "entry": "downstream.0",
        "system": "repository-build",
        "what": "Two limits of the check are recorded as known gaps: with isolated projects it refuses an upload that nothing would release, and it does not run again on a hit of the configuration cache.",
        "why": "The plan named both among its risks and edge cases. The record of the repository's own build (#3) now holds them, as the publishing plugin's record does for a library.",
        "when": "Document",
        "ref": "9d51043",
        "link": "../consequences.md#8-known-gaps"
      }
    ],
    "dump": {
      "computed": {
        "base": "c9b3b6a",
        "merge": "cb54f18",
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
    "updated": "2026-12-26T13:56:22Z",
    "added": [
      {
        "class": "MultiModulePublicationReleaseIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt",
        "tests": 7,
        "stage": "refusal",
        "rows": [
          "upload-refusal",
          "refusal-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T13:56:22Z"
        }
      },
      {
        "class": "UploadWithoutReleaseDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/UploadWithoutReleaseDeterministicTest.kt",
        "tests": 12,
        "stage": "refusal",
        "rows": [
          "upload-refusal",
          "refusal-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T13:56:22Z"
        }
      },
      {
        "class": "UploadWithoutReleaseGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/UploadWithoutReleaseGatingTest.kt",
        "tests": 1,
        "rows": [
          "refusal-tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T13:56:22Z"
        }
      }
    ],
    "amended": [
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 29,
        "result": {
          "state": "passed",
          "passed": 29,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T13:56:22Z"
        },
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "rows": [
          "refusal-tests"
        ],
        "stage": "Quality Review 1 fixes"
      }
    ],
    "relevant": [
      {
        "class": "BrandingGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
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
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "PagesWorkflowGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "ProjectSiteGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "ReleaseDocumentsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 26,
        "result": {
          "state": "passed",
          "passed": 26,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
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
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "CommonCheckConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "GenerateBuildVersionsComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "KotlinJvmConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "MarkersLineConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "MultiplatformLibraryConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "NestedBuildTestsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "TestEnvironmentComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "TestSetsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "TestSetsMultiplatformConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "VerifySharedSourcesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "MavenCentralMirrorIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "PagesAssemblyIntegrationTest",
        "module": "build-logic",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "CatalogNotationsDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "ProjectSitePagesDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "SigningDecisionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "TestSetDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "TestSetSelectionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "ProjectSiteAccessibilityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "ProjectSiteSecurityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "CommonCheckConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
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
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "MultiModulePublicationSigningIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "MultiplatformLibraryConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      },
      {
        "class": "IsolatedProjectsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T13:48:48Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "acceptance-tests": {
          "gating": 3,
          "e2e": 11,
          "nonfunctional": 1
        },
        "build-base": {
          "gating": 5,
          "component": 6,
          "integration": 7,
          "deterministic": 1
        },
        "build-catalog": {
          "gating": 5
        },
        "build-jvm-library": {
          "gating": 3,
          "component": 4,
          "integration": 5,
          "deterministic": 2
        },
        "build-publishing": {
          "gating": 9,
          "component": 16,
          "integration": 16,
          "deterministic": 11
        },
        "markers-core": {
          "gating": 3,
          "component": 1,
          "e2e": 2
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [],
  "documents": [
    {
      "label": "The roadmap's units, in order",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is unit 3, `own-release-guard`; it waits for no other unit"
    },
    {
      "label": "The roadmap on the guard before the next release",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#6-interactions",
      "note": "why it comes first: the next releases move one version line alone"
    },
    {
      "label": "The known gap this issue closes",
      "path": "../consequences.md#8-known-gaps",
      "note": "the record of the repository's own build (#3), whose convention this corrects"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The sizing was recorded at 2026-12-26 13:00:45 UTC: The issue was sized at 12:58:23 by the run's clock; the event was sent once the worktree's path was known, more than two minutes later. It is recorded at 12:58:23 UTC; the run's start and the visits it bounds (plan, sizing) move with it.",
        "when": "2026-12-26",
        "retime": {
          "event": "sized",
          "from": "2026-12-26T13:00:45Z",
          "to": "2026-12-26T12:58:23Z"
        }
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "3": "../dashboard.html",
    "14": "../../14-first-release/dashboard.html",
    "23": "../../../23-self-hosting/dashboard.html",
    "46": "../../5-ci/46-nested-builds-maven-central-429/dashboard.html",
    "65": "../../../65-roadmap-after-1-0-0/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "repository-build": "../../../../dashboards/repository-build/index.html"
    }
  }
}
);
