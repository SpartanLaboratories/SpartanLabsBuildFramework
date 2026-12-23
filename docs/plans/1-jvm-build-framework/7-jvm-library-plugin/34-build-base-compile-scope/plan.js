/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 34,
  "slug": "34-build-base-compile-scope",
  "folder": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope",
  "kind": "issue",
  "title": "Build base compile scope",
  "issueTitle": "A library's own convention plugin cannot compile spartanBuild with the JVM library plugin alone",
  "function": "The JVM library plugin takes `build-base` as `implementation`, so its published POM names it in runtime scope. A library that keeps its conventions in a build logic of its own compiles them against what the plugin's marker hands on in compile scope, and the settings `spartanBuild` are types of `build-base`: a convention with this plugin's marker alone fails on `spartanBuild { javaFloor = 17 }` with \"Unresolved reference 'javaFloor'\". Nothing is published yet, and the scopes freeze with the first release (#14). The fix the issue proposes: `api(project(\":build-base\"))` in `build-jvm-library`, as the publishing plugin has it, with the gating test that names the scope amended to match.",
  "status": "built",
  "sized": "2026-12-23T18:23:03Z",
  "parent": null,
  "fixOf": {
    "issue": 7,
    "title": "The JVM library plugin",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-34-build-base-compile-scope",
  "baseline": {
    "ref": "main",
    "sha": "f2e141085277e855d212492a627995d07359c678",
    "date": "2026-12-23"
  },
  "asBuilt": {
    "sha": "9f108577f487159b7a8ff0530017f2c6815b8614",
    "merge": "9f108577f487159b7a8ff0530017f2c6815b8614",
    "pr": 55,
    "date": "2026-12-23",
    "at": "2026-12-23T19:51:22Z",
    "footprint": {
      "computed": {
        "base": "f2e1410",
        "merge": "9f10857",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 34,
        "add": 13626,
        "del": 745,
        "byKind": {
          "tests": {
            "files": 5,
            "add": 167,
            "del": 37
          },
          "build": {
            "files": 1,
            "add": 2,
            "del": 1
          },
          "documents": {
            "files": 7,
            "add": 218,
            "del": 3
          },
          "boards": {
            "files": 21,
            "add": 13239,
            "del": 704
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 26,
          "add": 13451,
          "del": 707,
          "kinds": {
            "documents": 215,
            "boards": 13943
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 14,
              "add": 13343,
              "del": 606,
              "kinds": {
                "documents": 215,
                "boards": 13734
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 11,
                  "add": 12863,
                  "del": 531,
                  "kinds": {
                    "documents": 215,
                    "boards": 13179
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 6,
                      "add": 10279,
                      "del": 0,
                      "kinds": {
                        "documents": 208,
                        "boards": 10071
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 3,
                      "add": 2580,
                      "del": 528,
                      "kinds": {
                        "boards": 3108
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/",
                      "files": 1,
                      "add": 3,
                      "del": 2,
                      "kinds": {
                        "documents": 5
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/",
                      "files": 1,
                      "add": 1,
                      "del": 1,
                      "kinds": {
                        "documents": 2
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 12,
              "add": 108,
              "del": 101,
              "kinds": {
                "boards": 209
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 3,
                  "add": 35,
                  "del": 32,
                  "kinds": {
                    "boards": 67
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 3,
                  "add": 25,
                  "del": 24,
                  "kinds": {
                    "boards": 49
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/project-site/",
                  "files": 1,
                  "add": 3,
                  "del": 3,
                  "kinds": {
                    "boards": 6
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 1,
                  "add": 2,
                  "del": 3,
                  "kinds": {
                    "boards": 5
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "acceptance-tests/",
          "files": 4,
          "add": 164,
          "del": 35,
          "kinds": {
            "tests": 199
          },
          "system": "acceptance-tests",
          "children": [
            {
              "path": "acceptance-tests/src/",
              "files": 4,
              "add": 164,
              "del": 35,
              "kinds": {
                "tests": 199
              },
              "system": "acceptance-tests",
              "children": [
                {
                  "path": "acceptance-tests/src/test/",
                  "files": 4,
                  "add": 164,
                  "del": 35,
                  "kinds": {
                    "tests": 199
                  },
                  "system": "acceptance-tests",
                  "children": [
                    {
                      "path": "acceptance-tests/src/test/kotlin/",
                      "files": 4,
                      "add": 164,
                      "del": 35,
                      "kinds": {
                        "tests": 199
                      },
                      "system": "acceptance-tests"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "build-jvm-library/",
          "files": 2,
          "add": 5,
          "del": 3,
          "kinds": {
            "tests": 5,
            "build": 3
          },
          "system": "jvm-library-plugin",
          "children": [
            {
              "path": "build-jvm-library/src/",
              "files": 1,
              "add": 3,
              "del": 2,
              "kinds": {
                "tests": 5
              },
              "system": "jvm-library-plugin",
              "children": [
                {
                  "path": "build-jvm-library/src/test/",
                  "files": 1,
                  "add": 3,
                  "del": 2,
                  "kinds": {
                    "tests": 5
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/test/kotlin/",
                      "files": 1,
                      "add": 3,
                      "del": 2,
                      "kinds": {
                        "tests": 5
                      },
                      "system": "jvm-library-plugin"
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
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/dashboard.html",
          "add": 7126,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/plan.js",
          "add": 1474,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/plan.json",
          "add": 1471,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/dashboard.html",
          "add": 860,
          "del": 176,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/plan.js",
          "add": 860,
          "del": 176,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/plan.json",
          "add": 860,
          "del": 176,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 160,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 160,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 160,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/plan.md",
          "add": 145,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/JvmLibraryConventionEndToEndTest.kt",
          "add": 95,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/final-implementation.md",
          "add": 59,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 29,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/BuildLogic.kt",
          "add": 55,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 26,
          "del": 24,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt",
          "add": 6,
          "del": 27,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 17,
          "del": 16,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt",
          "add": 8,
          "del": 8,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/dashboards/acceptance-tests/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/state.json",
          "add": 6,
          "del": 6,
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
          "path": "docs/dashboards/systems.json",
          "add": 6,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/project-site/index.html",
          "add": 3,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/acceptance-tests/workspace.dsl",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 2,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "README.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-jvm-library/build.gradle.kts",
          "add": 2,
          "del": 1,
          "bin": false,
          "kind": "build",
          "system": "jvm-library-plugin"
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
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md",
          "add": 1,
          "del": 1,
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
      "slug": "jvm-library-plugin",
      "name": "JVM library plugin",
      "slot": 4,
      "top": "JVM library plugin",
      "status": "built",
      "board": "docs/dashboards/jvm-library-plugin/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-23T19:52:06Z",
    "updated": "2026-12-23T19:52:06Z",
    "detail": "Landed in PR #55.",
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
        "id": "tests",
        "name": "Write the tests and see them fail",
        "state": "done",
        "rows": [
          "pom-scope-test",
          "convention-case",
          "acceptance-scope"
        ],
        "started": "2026-12-23T18:36:25Z",
        "finished": "2026-12-23T18:38:30Z",
        "report": "The new test and the three changed assertions fail before the fix, for the expected reason: the convention stops at \"Unresolved reference 'javaFloor'\", the POM names build-base in runtime scope, and the module metadata's API variant leaves it out."
      },
      {
        "id": "fix",
        "name": "Publish build-base in compile scope",
        "state": "done",
        "rows": [
          "base-scope"
        ],
        "started": "2026-12-23T18:38:30Z",
        "finished": "2026-12-23T18:44:07Z",
        "report": "build-jvm-library takes build-base as api, so its POM names it in compile scope and its module metadata on both variants. The new test and the changed assertions pass, as do the module's check and the gating and end-to-end sets of the acceptance tests."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-23T19:52:06Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-23T18:23:03Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-23T18:23:03Z",
          "ended": "2026-12-23T18:36:25Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-23T18:23:03Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-23T18:23:03Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-23T18:36:25Z",
          "ended": "2026-12-23T18:36:25Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-23T18:36:25Z"
          },
          "detail": "The JVM library plugin is to publish build-base in compile scope, with tests that fail before the change.",
          "branch": "fix/issue-34-build-base-compile-scope"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-23T18:36:25Z",
          "ended": "2026-12-23T18:44:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T18:44:07Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "build-jvm-library takes build-base as api, so its POM names it in compile scope and its module metadata on both variants. The new test and the changed assertions pass, as do the module's check and the gating and end-to-end sets of the acceptance tests.",
          "stages": [
            {
              "id": "tests",
              "name": "Write the tests and see them fail",
              "state": "done",
              "rows": [
                "pom-scope-test",
                "convention-case",
                "acceptance-scope"
              ],
              "started": "2026-12-23T18:36:25Z",
              "finished": "2026-12-23T18:38:30Z",
              "report": "The new test and the three changed assertions fail before the fix, for the expected reason: the convention stops at \"Unresolved reference 'javaFloor'\", the POM names build-base in runtime scope, and the module metadata's API variant leaves it out."
            },
            {
              "id": "fix",
              "name": "Publish build-base in compile scope",
              "state": "done",
              "rows": [
                "base-scope"
              ],
              "started": "2026-12-23T18:38:30Z",
              "finished": "2026-12-23T18:44:07Z",
              "report": "build-jvm-library takes build-base as api, so its POM names it in compile scope and its module metadata on both variants. The new test and the changed assertions pass, as do the module's check and the gating and end-to-end sets of the acceptance tests."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-23T18:44:30Z",
          "ended": "2026-12-23T18:47:00Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T18:44:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-23",
              "at": "2026-12-23T18:47:00Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/ca070e8d/tests/index.html"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-23T18:47:00Z",
          "ended": "2026-12-23T19:19:12Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-23T19:17:40Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-23T18:47:00Z",
                "finished": "2026-12-23T18:52:00Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-23T18:52:00Z",
                "finished": "2026-12-23T19:04:05Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-23T19:04:05Z",
                "finished": "2026-12-23T19:05:00Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan",
                "state": "done",
                "started": "2026-12-23T19:05:00Z",
                "finished": "2026-12-23T19:10:00Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-23T19:10:00Z",
                "finished": "2026-12-23T19:09:15Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-23T19:09:15Z",
                "finished": "2026-12-23T19:14:16Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-23T19:14:16Z",
                "finished": "2026-12-23T19:17:40Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-23T19:19:12Z",
          "ended": "2026-12-23T19:19:51Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-23T19:19:12Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-23T19:19:51Z",
          "ended": "2026-12-23T19:52:06Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-23T19:19:51Z",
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
        "verdict": "approved",
        "date": "2026-12-23",
        "at": "2026-12-23T18:47:00Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/ca070e8d/tests/index.html"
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
          "started": "2026-12-23T18:47:00Z",
          "finished": "2026-12-23T18:52:00Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-23T18:52:00Z",
          "finished": "2026-12-23T19:04:05Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-23T19:04:05Z",
          "finished": "2026-12-23T19:05:00Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "started": "2026-12-23T19:05:00Z",
          "finished": "2026-12-23T19:10:00Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-23T19:10:00Z",
          "finished": "2026-12-23T19:09:15Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-23T19:09:15Z",
          "finished": "2026-12-23T19:14:16Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-23T19:14:16Z",
          "finished": "2026-12-23T19:17:40Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-23",
      "ref": "#34",
      "note": "no research step: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "no architecture: the options weighed for the plan, on the rule a plugin module already follows and a trial build of the published files"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "A bug fix in one system, the JVM library plugin, test first: the new convention test and the changed assertions, then the build script, the README and the changelog. No version moves, since every build is `1.0.0-SNAPSHOT`."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-23",
      "ref": "PR #55",
      "note": "merged as 9f10857"
    }
  ],
  "trail": [
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Branch `fix/issue-34-build-base-compile-scope` cut; implementation starts at tests"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "tests done; fix current: Publish build-base in compile scope"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Implementation done (2 stages); Quality Review next"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: approved"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Reconcile the plan current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landed in PR #55, merge 9f10857",
      "ref": "PR #55"
    }
  ],
  "rows": [
    {
      "id": "base-scope",
      "group": "Code",
      "name": "The scope of `build-base` in the plugin's published POM",
      "system": "jvm-library-plugin",
      "where": "build-jvm-library/build.gradle.kts, `dependencies`",
      "gap": {
        "kind": "bug",
        "summary": "A library's own convention plugin cannot compile `spartanBuild { }` with the JVM library plugin's marker alone. The module takes `build-base` as `implementation`, so the POM names it in runtime scope and the module metadata's API variant leaves it out, while `SpartanBuildExtension` is a type of `build-base`. A module's own script works, because it sees the whole runtime class path. The publishing plugin already takes `build-base` as `api`, for this reason.",
        "evidence": [
          "`build-jvm-library/build.gradle.kts:36` — `implementation(project(\":build-base\"))`",
          "`build-publishing/build.gradle.kts:36-37` — `api(project(\":build-base\"))`, and the comment that says why",
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:37`, `:46` — the settings' type and its `javaFloor`",
          "#34 — a trial `kotlin-dsl` build from a file repository, whose `compileKotlin` fails with \"Unresolved reference 'javaFloor'\""
        ],
        "source": "#34",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-jvm-library` declares `build-base` as `api`, which publishes it in compile scope.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-jvm-library/build.gradle.kts`, in `dependencies`, the two markers unchanged:",
              "hash": "d9cb178a073a"
            }
          },
          {
            "text": "The Kotlin JVM plugin and the binary-compatibility validator stay in runtime scope.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A precompiled script plugin in a library's own `kotlin-dsl` build logic, whose one dependency is the JVM library plugin's marker and whose `plugins { }` block names that plugin, compiles `spartanBuild { }`, and a module that applies the script gets those settings. · The POM of `build-jvm-library` names `build-base` in compile scope, and its module metadata names it on `apiElements` and `runtimeElements`, as `build-publishing`'s do. · The Kotlin JVM plugin and the binary-compatibility validator stay in runtime scope.",
              "hash": "818da88eec43"
            }
          }
        ],
        "defense": "Gradle publishes an `implementation` dependency in runtime scope and on the runtime variant alone, so a build logic that depends on the marker never compiles against `build-base`. A trial build on the published files fails as they are, and passes, with Java 17 class files, once the same files name `build-base` in compile scope. `CONTRIBUTING.md` already asks this of a plugin module, and `build-publishing` does it. It has to land before the first release (#14), since a published POM and its module metadata cannot be changed.",
        "steps": [
          {
            "id": "api-dependency",
            "what": "In `dependencies`, declare `build-base` as `api`, with a line comment that says what the scope is for; the two markers stay as they are.",
            "files": [
              "build-jvm-library/build.gradle.kts"
            ],
            "check": "the new end-to-end test and the three changed assertions, which fail before the change, pass",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "gating — `PublishedPluginGatingTest`, its test of the POM's dependencies",
          "e2e — `JvmLibraryConventionEndToEndTest`, new, and `PluginModuleFilesEndToEndTest`, its tests of the POMs and of the module metadata"
        ],
        "risks": [
          "A library's build logic gets `build-base` on its compile class path. No class path gains an artifact it did not have at run time, and detekt stays at run time.",
          "A convention that uses `kotlin { }` or `apiValidation { }` still needs that plugin's own marker.",
          "After the first release the scope of a published version is permanent."
        ],
        "source": "plan.md §1, §2, §3, §5",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "api",
          "name": "`build-base` as `api`",
          "summary": "The published files hand `build-base` on to the compile class path of a library's build logic.",
          "verdict": "accepted",
          "signature": "api(project(\":build-base\"))",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "marker-by-hand",
          "name": "Each library adds the base plugin's marker itself",
          "why": "Every library with conventions of its own would carry a second dependency, and a plugin that builds on the base plugin takes it as `api`.",
          "verdict": "declined",
          "signature": "implementation(project(\":build-base\"))",
          "link": "plan.md#2-root-cause",
          "summary": "The module stays as it is, and a library's build logic names the base plugin's marker beside this plugin's.",
          "source": "plan.md §2, §5"
        },
        {
          "id": "carried-plugins-too",
          "name": "The two carried plugins as `api` too",
          "why": "A plugin module carries other plugins as `implementation`, so a convention that configures one of them names its marker.",
          "verdict": "declined",
          "link": "plan.md#5-risks-and-edge-cases",
          "summary": "The markers of the Kotlin JVM plugin and of the validator go into compile scope as well, so a convention compiles `kotlin { }` and `apiValidation { }` too.",
          "source": "plan.md §5"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-jvm-library/build.gradle.kts"
        ],
        "statements": [
          {
            "text": "Declared `build-base` as `api`, with a line comment that says what the scope is for. The POM now names it in `compile`, and the module metadata names it on the API variant and on the runtime one.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          },
          {
            "text": "Left both plugins' markers as `implementation`. The POM names them in `runtime`, and the API variant holds neither.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          }
        ]
      }
    },
    {
      "id": "pom-scope-test",
      "group": "Tests",
      "name": "The gating test of the published POM",
      "system": "jvm-library-plugin",
      "where": "PublishedPluginGatingTest.kt, in `build-jvm-library`",
      "gap": {
        "kind": "bug",
        "summary": "The gating test holds the POM to the wrong scope. It expects `build-base` in `runtime`, so it passes on the fault and fails on its correction. Its counterpart in the publishing plugin expects `compile`, and says in its KDoc what that scope is for.",
        "evidence": [
          "`build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt:62` — `build-base` expected in `runtime`",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt:60` — `build-base` expected in `compile`"
        ],
        "source": "#34",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34"
      },
      "options": [
        {
          "id": "amend-expected-scope",
          "name": "Amend the scope the existing test expects",
          "verdict": "accepted",
          "summary": "The test already compares every dependency of the POM with its scope, so one expected value changes.",
          "source": "plan.md §4",
          "link": "plan.md#changed-the-published-scope"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The gating test of the published POM expects `build-base` in compile scope.",
            "ref": "plan.md#changed-the-published-scope",
            "excerpt": {
              "ref": "plan.md#changed-the-published-scope",
              "heading": "Changed: the published scope",
              "paragraph": "The gating class is in `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/`, the e2e class in the folder above.",
              "hash": "46d46bd09a9a"
            }
          },
          {
            "text": "The test's KDoc says what that scope is for.",
            "ref": "plan.md#changed-the-published-scope",
            "excerpt": {
              "ref": "plan.md#changed-the-published-scope",
              "heading": "Changed: the published scope",
              "paragraph": "The gating class is in `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/`, the e2e class in the folder above.",
              "hash": "46d46bd09a9a"
            }
          }
        ],
        "defense": "The test did not miss the fault: it asserts it. Amended before the build script changes, it fails on the fault and passes with the fix, and from then on it holds the scope. The two carried plugins stay expected in `runtime`.",
        "steps": [
          {
            "id": "expected-scope",
            "what": "Expect `build-base` in `compile`, and give the class KDoc the words the publishing plugin's test has on the scope.",
            "files": [
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt"
            ],
            "check": "`./gradlew :build-jvm-library:gatingTest` fails before the fix and passes after it",
            "link": "plan.md#changed-the-published-scope"
          }
        ],
        "tests": [
          "gating — `PublishedPluginGatingTest`, `the published POM names build-base, the Kotlin plugin and the validator and nothing else`"
        ],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#changed-the-published-scope"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt"
        ],
        "statements": [
          {
            "text": "Changed the scope the test expects for `build-base` from `runtime` to `compile`. The test failed before the fix, since the POM named `build-base` in runtime scope.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          },
          {
            "text": "Wrote into the class KDoc that `build-base` is in compile scope, so that a convention plugin of a library's own build compiles `spartanBuild { }` against its types.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          }
        ],
        "changes": [
          {
            "what": "The class KDoc names the compile scope and what it is for in the words of the comment on the dependency.",
            "why": "The plan took the words from the publishing plugin's test. These name the scope the test holds.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#changed-the-published-scope"
          }
        ]
      }
    },
    {
      "id": "convention-case",
      "group": "Tests",
      "name": "A library's own convention with this plugin's marker alone",
      "system": "jvm-library-plugin",
      "where": "LibraryConventionEndToEndTest.kt, in `acceptance-tests`",
      "gap": {
        "kind": "missing",
        "summary": "No test compiles a convention plugin whose one dependency is the JVM library plugin's marker. The end-to-end test of a library's own convention takes the publishing plugin's marker, which hands `build-base` on in compile scope, so it passes with the fault in place. The plugin's own tests inject their class path, which has no scopes. The acceptance tests' record leaves this case to the fix of #34.",
        "evidence": [
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt:46`, `:67` — the publishing plugin's marker, the convention build's one dependency",
          "`docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md:198` — the case left to #34, with its fix"
        ],
        "source": "#12, consequences §7",
        "link": "../../12-acceptance-tests/consequences.md"
      },
      "options": [
        {
          "id": "own-class",
          "name": "A new end-to-end class, with the build logic shared",
          "verdict": "accepted",
          "summary": "`JvmLibraryConventionEndToEndTest` builds its own sample, and both convention tests write their included build through one helper.",
          "source": "plan.md §4",
          "link": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A new end-to-end class, `JvmLibraryConventionEndToEndTest`, builds a convention whose one dependency is the JVM library plugin's marker.",
            "ref": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone",
            "excerpt": {
              "ref": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone",
              "heading": "New: a convention with the JVM library plugin's marker alone",
              "paragraph": "Set and package: e2e, `com.spartanlabs.testing.e2e.build.acceptance` (`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/`). · Class: `JvmLibraryConventionEndToEndTest`, with the shape and KDoc style of `LibraryConventionEndToEndTest`: one build in `@BeforeAll` (workspace `cj`, `NestedBuild(workspace, injectPluginClasspath = false).build(\"jar\")`), closed in `@AfterAll`. · Sample: the root settings are `SampleProject.settings(source, \"convention\", pluginManagementStatements = listOf(\"includeBuild(\\\"build-logic\\\")\"))`; the script is `plugins { …",
              "hash": "ae529d4f8c5b"
            }
          },
          {
            "text": "The test checks that the module's class files are of Java 17, the floor the convention sets.",
            "ref": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone",
            "excerpt": {
              "ref": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone",
              "heading": "New: a convention with the JVM library plugin's marker alone",
              "paragraph": "Set and package: e2e, `com.spartanlabs.testing.e2e.build.acceptance` (`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/`). · Class: `JvmLibraryConventionEndToEndTest`, with the shape and KDoc style of `LibraryConventionEndToEndTest`: one build in `@BeforeAll` (workspace `cj`, `NestedBuild(workspace, injectPluginClasspath = false).build(\"jar\")`), closed in `@AfterAll`. · Sample: the root settings are `SampleProject.settings(source, \"convention\", pluginManagementStatements = listOf(\"includeBuild(\\\"build-logic\\\")\"))`; the script is `plugins { …",
              "hash": "ae529d4f8c5b"
            }
          },
          {
            "text": "The included build that both convention tests write moves into a shared `BuildLogic.kt` helper.",
            "ref": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone",
            "excerpt": {
              "ref": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone",
              "heading": "New: a convention with the JVM library plugin's marker alone",
              "paragraph": "Set and package: e2e, `com.spartanlabs.testing.e2e.build.acceptance` (`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/`). · Class: `JvmLibraryConventionEndToEndTest`, with the shape and KDoc style of `LibraryConventionEndToEndTest`: one build in `@BeforeAll` (workspace `cj`, `NestedBuild(workspace, injectPluginClasspath = false).build(\"jar\")`), closed in `@AfterAll`. · Sample: the root settings are `SampleProject.settings(source, \"convention\", pluginManagementStatements = listOf(\"includeBuild(\\\"build-logic\\\")\"))`; the script is `plugins { …",
              "hash": "ae529d4f8c5b"
            }
          }
        ],
        "defense": "Only a build that takes the plugin from a repository sees its scopes; an injected class path has none. The default floor is Java 11, so class files of Java 17 show that the convention compiled and that its value reached the module. Before the fix the nested build fails with \"Unresolved reference 'javaFloor'\".",
        "steps": [
          {
            "id": "shared-build-logic",
            "what": "Move the included build's settings and `kotlin-dsl` script out of `LibraryConventionEndToEndTest` into a helper that takes the plugin's id and the convention.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/BuildLogic.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt"
            ],
            "check": "`LibraryConventionEndToEndTest` passes in the module's whole end-to-end run",
            "link": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone"
          },
          {
            "id": "convention-test",
            "what": "Write the class: one nested build of a module that applies the convention, and one test on the class files in its jar.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/JvmLibraryConventionEndToEndTest.kt"
            ],
            "check": "the build in its setup fails before the fix, and the test passes after it",
            "link": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone"
          }
        ],
        "tests": [
          "e2e — `JvmLibraryConventionEndToEndTest`, `the module compiles to the Java release its convention sets`"
        ],
        "risks": [
          "The class adds one nested build to the end-to-end job, which the HTTP 429 answers of Maven Central (#46) affect."
        ],
        "source": "plan.md §4, §5",
        "link": "plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/JvmLibraryConventionEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/BuildLogic.kt"
        ],
        "statements": [
          {
            "text": "Added `JvmLibraryConventionEndToEndTest`, whose included build depends on the JVM library plugin's marker alone. Before the fix its nested build stopped at \"Unresolved reference 'javaFloor'\". Its Kotlin strings are marked as Kotlin for the editor.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          },
          {
            "text": "Wrote its one test, which reads the class files in the module's jar and expects Java 17 (major version 61) alone. The convention sets that floor, and the default is 11. A line comment says how 61 follows from the release.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          },
          {
            "text": "Moved the included build's settings and `kotlin-dsl` script into `withBuildLogic` in `BuildLogic.kt`, which takes the plugin's id and the convention. `LibraryConventionEndToEndTest` now calls it and tests what it tested before, with its Kotlin strings marked for the editor too.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          }
        ],
        "changes": [
          {
            "what": "Both convention tests mark their Kotlin strings as Kotlin for the editor.",
            "why": "The plan does not name these comments. What the tests do is the same.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#4-regression-test"
          },
          {
            "what": "`JAVA_17_MAJOR`, here and in `PluginModuleFilesEndToEndTest`, has a line comment on how the class-file major version follows from the Java release.",
            "why": "The plan does not name these comments. What the tests do is the same.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#4-regression-test"
          },
          {
            "what": "The end-to-end set ran for the three classes of this change, 17 tests, not whole.",
            "why": "No other class of the set reads the scope the change moves. CI runs the whole set on a pull request to `main`.",
            "when": "Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#run"
          }
        ]
      }
    },
    {
      "id": "acceptance-scope",
      "group": "Tests",
      "name": "The acceptance tests' assertions on the module's dependencies",
      "system": "jvm-library-plugin",
      "where": "PluginModuleFilesEndToEndTest.kt, in `acceptance-tests`",
      "gap": {
        "kind": "debt",
        "summary": "The acceptance tests leave this one scope open on purpose. For `build-jvm-library` they compare `build-base` by group, artifact and version and drop its scope, and they accept an API variant with it or without it, so they hold before the fix and after it. For the other two plugin modules they state every scope. Once the scope is right, nothing in them would show it going back.",
        "evidence": [
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt:230`, `:242` — the POM's `build-base`, its scope dropped",
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt:143-147` — the API variant, with `build-base` or without it",
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt:247` — the publishing plugin's `build-base`, in `compile`"
        ],
        "source": "#12, consequences §5",
        "link": "../../12-acceptance-tests/consequences.md"
      },
      "options": [
        {
          "id": "state-the-scope",
          "name": "State the scope in both assertions",
          "verdict": "accepted",
          "summary": "The POM and the module metadata of `build-jvm-library` are held as exactly as those of the other two plugin modules.",
          "source": "plan.md §4",
          "link": "plan.md#changed-the-published-scope"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module metadata assertion requires `build-base` on the API variant of `build-jvm-library`.",
            "ref": "plan.md#changed-the-published-scope",
            "excerpt": {
              "ref": "plan.md#changed-the-published-scope",
              "heading": "Changed: the published scope",
              "paragraph": "The gating class is in `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/`, the e2e class in the folder above.",
              "hash": "46d46bd09a9a"
            }
          },
          {
            "text": "The POM assertion states the scope of `build-base` as `compile`.",
            "ref": "plan.md#changed-the-published-scope",
            "excerpt": {
              "ref": "plan.md#changed-the-published-scope",
              "heading": "Changed: the published scope",
              "paragraph": "The gating class is in `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/`, the e2e class in the folder above.",
              "hash": "46d46bd09a9a"
            }
          }
        ],
        "defense": "The scope was left open so that these tests would hold before this fix and after it. With the fix that reason is gone, and stating the scope makes them fail if it ever goes back. The comments that explain the open scope go with it.",
        "steps": [
          {
            "id": "exact-scope",
            "what": "Expect `build-base` on both variants in the module metadata and in `compile` in the POM, and drop the mapping and the two comments that left the scope open.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt"
            ],
            "check": "both tests fail before the fix and pass after it",
            "link": "plan.md#changed-the-published-scope"
          }
        ],
        "tests": [
          "e2e — `PluginModuleFilesEndToEndTest`, `each module metadata declares the module's dependencies on its API and runtime variants`",
          "e2e — `PluginModuleFilesEndToEndTest`, `each POM carries the module's dependencies`"
        ],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#changed-the-published-scope"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt"
        ],
        "statements": [
          {
            "text": "Replaced the two open assertions with one that expects `build-base` on the API variant and on the runtime one. It failed before the fix, since the API variant left `build-base` out.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          },
          {
            "text": "Stated the scope of `build-base` as `compile`, and removed the mapping that dropped it. The assertion failed before the fix, on the runtime scope. The two comments on the open scope went as well.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the scope",
      "system": "jvm-library-plugin",
      "where": "CHANGELOG.md, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog says nothing of the scope. The `### Fixed` section of `## [Unreleased]` holds four entries, none of them on what the JVM library plugin hands on to a library's own conventions.",
        "evidence": [
          "`CHANGELOG.md:91-106` — `### Fixed` and its four entries"
        ],
        "source": "#34",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34"
      },
      "options": [
        {
          "id": "fixed-entry",
          "name": "One entry under `Fixed`",
          "verdict": "accepted",
          "summary": "The entry stands under `### Fixed` of `## [Unreleased]` and says what a library's own convention can now compile.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The `### Fixed` section gains an entry that `build-jvm-library` publishes `build-base` in compile scope.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-jvm-library/build.gradle.kts`, in `dependencies`, the two markers unchanged:",
              "hash": "d9cb178a073a"
            }
          }
        ],
        "defense": "The change corrects what the plugin hands to a library's build, which a reader of the changelog can use at once. No version moves: every build is `1.0.0-SNAPSHOT` until the first release.",
        "steps": [
          {
            "id": "changelog-entry",
            "what": "Write the entry: the scope of `build-base`, and that a convention compiles `spartanBuild { }` with this plugin's marker as its one dependency.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the entry stands under `### Fixed` of `## [Unreleased]` and names #34",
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
            "text": "Added the entry under `### Fixed` of `## [Unreleased]`: `build-base` in compile scope, and a convention that compiles `spartanBuild { }` with this plugin's marker as its one dependency. It names #34.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          }
        ]
      }
    },
    {
      "id": "readme-convention",
      "group": "Documents",
      "name": "The README on a library's own convention",
      "system": "jvm-library-plugin",
      "where": "README.md, The JVM library plugin",
      "gap": {
        "kind": "missing",
        "summary": "The README tells a library how its own convention compiles `spartanBuild { }` for the publishing plugin only. The section on the JVM library plugin does not mention a convention of the library's own, or the marker it would depend on.",
        "evidence": [
          "`README.md:279-282` — the publishing plugin's marker as a convention's dependency",
          "`README.md:53-61` — how a library applies the JVM library plugin, with no word on a convention"
        ],
        "source": "#34",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34"
      },
      "options": [
        {
          "id": "bullet-in-section",
          "name": "A bullet in the JVM library plugin's section",
          "verdict": "accepted",
          "summary": "It stands before **One framework version** and says for this plugin what the publishing plugin's section says for its own.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The JVM library plugin's section says that its marker alone lets a library's own convention compile `spartanBuild { }`.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-jvm-library/build.gradle.kts`, in `dependencies`, the two markers unchanged:",
              "hash": "d9cb178a073a"
            }
          },
          {
            "text": "The section names the further marker a convention needs for `kotlin { }` or `apiValidation { }`.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-jvm-library/build.gradle.kts`, in `dependencies`, the two markers unchanged:",
              "hash": "d9cb178a073a"
            }
          }
        ],
        "defense": "A library that keeps its conventions in a build logic of its own has to know which marker to depend on. The limit is stated beside it: the two carried plugins stay in runtime scope, so a convention that configures one of them names its marker too, at the version this plugin brings.",
        "steps": [
          {
            "id": "readme-bullet",
            "what": "Add the bullet on a convention of the library's own, with the form of the marker's coordinates and the two further markers.",
            "files": [
              "README.md"
            ],
            "check": "the bullet stands in **The JVM library plugin**, before **One framework version**",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "README.md"
        ],
        "statements": [
          {
            "text": "Added a bullet on a convention of the library's own before **One framework version**, with the form of the marker's coordinates. With that marker as a dependency the convention compiles `spartanBuild { }`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          },
          {
            "text": "Named in the same bullet the Kotlin JVM plugin's marker for `kotlin { }` and the validator's for `apiValidation { }`, each at the version this plugin brings.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The dependency (section 3). `build-jvm-library/build.gradle.kts` declares `api(project(\":build-base\"))`, under a line comment that says why. The two carried plugin markers are `implementation`, as before. · What the module publishes (section 1). Its POM names `build-base` in compile scope and the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on `runtimeElements`. · The new test (section 4). `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin. The JVM library plugin's marker …",
              "hash": "a38c0ae7a654"
            }
          }
        ]
      }
    },
    {
      "id": "landed-records",
      "group": "Documents",
      "name": "The landed records that name the runtime scope",
      "system": "jvm-library-plugin",
      "where": "`consequences.md` of #7, #8 and #12",
      "gap": {
        "kind": "debt",
        "summary": "Three landed records will be out of date once the scope changes. The plugin's own (#7) lists its three dependencies as all in runtime scope, and those of the publishing plugin (#8) and of the acceptance tests (#12) carry the change as an open follow-up.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md:19` — the three dependencies, all in runtime scope",
          "`docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md:145-146`, `:253`, `:312` — the scope not changed yet, and the follow-up",
          "`docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md:136-140`, `:198` — the scope left unasserted, and the follow-up"
        ],
        "source": "#7, consequences §1",
        "link": "../consequences.md"
      },
      "options": [
        {
          "id": "mark-the-records",
          "name": "A dated note and closing marks in the three records",
          "verdict": "accepted",
          "summary": "Each edit links this fix's as-built record.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The JVM library plugin's record gains a dated note that `build-base` is in compile scope.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-jvm-library/build.gradle.kts`, in `dependencies`, the two markers unchanged:",
              "hash": "d9cb178a073a"
            }
          },
          {
            "text": "The records of the publishing plugin and of the acceptance tests mark this follow-up closed.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-jvm-library/build.gradle.kts`, in `dependencies`, the two markers unchanged:",
              "hash": "d9cb178a073a"
            }
          }
        ],
        "defense": "A reader of a landed record should not find a corrected fault listed as open, or a scope that the module no longer has. The edits come once the change is built, so that each can link the as-built record.",
        "steps": [
          {
            "id": "records",
            "what": "Once the change is built, write the dated note in #7's record, and the closing marks on the follow-up rows of #8's and #12's and on the sentence of #8's that says `build-jvm-library` does not take `build-base` as `api` yet.",
            "files": [
              "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md",
              "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
              "docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md"
            ],
            "check": "each edit links this folder's `final-implementation.md`",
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
          "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md",
          "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
          "docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md"
        ],
        "statements": [
          {
            "text": "Added a note dated 2026-12-23 to the JVM library plugin's record, under its three dependencies: `build-base` is in compile scope and on the API variant, and the two markers stay in runtime scope.",
            "state": "as-planned",
            "ref": "../consequences.md#1-published-artifacts",
            "excerpt": {
              "ref": "../consequences.md#1-published-artifacts",
              "heading": "1. Published artifacts",
              "paragraph": "`build-jvm-library` is the framework's second published module. This unit publishes nothing: both version lines stay at `1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s. That release takes from here:",
              "hash": "846d3d5067d3"
            }
          },
          {
            "text": "Marked the follow-up closed by #34 in both records, and with it the publishing plugin's sentence that `build-jvm-library` does not take `build-base` as `api` yet. Each mark links this fix's as-built record.",
            "state": "as-planned",
            "ref": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The other follow-ups of `plan.md` section 13 are the skip of a library's test-fixtures variants (section 5), and two that this unit carries on, R-30's sentence and the plugin-test job's time (section 6).",
              "hash": "6a905cfb38d1"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "From the first release on, a library's own convention plugin compiles `spartanBuild { }` with the JVM library plugin's marker as its one dependency. Nothing is published yet, so no consumer holds the old scope and no version moves. A library that applies the plugin without a convention of its own sees no difference.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "every build stays at `1.0.0-SNAPSHOT`; the module's first release is #14's"
    },
    "downstream": [
      {
        "who": "`build-jvm-library`, its POM and its module metadata",
        "kind": "artifact",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "They name `build-base` in compile scope, and on the API variant beside the runtime one. The Kotlin JVM plugin and the validator stay in runtime scope. The artifact has not been released.",
        "link": "plan.md#1-requirements"
      },
      {
        "who": "A library with a convention plugin in its own build logic",
        "kind": "consumer",
        "system": null,
        "effect": "additive",
        "summary": "Its convention compiles `spartanBuild { }` with this plugin's marker alone. `build-base` joins the build logic's compile class path; it was on the runtime one already.",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      {
        "who": "A library that applies the plugin in its module scripts only",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "A module's own script already sees the whole runtime class path, which does not change.",
        "link": "plan.md#2-root-cause"
      },
      {
        "who": "#14, the first release",
        "kind": "system",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "It publishes the corrected scope. A published POM and its module metadata cannot be changed, which is why this fix lands first.",
        "link": "plan.md#5-risks-and-edge-cases"
      }
    ],
    "adaptation": [
      {
        "who": "A library that added the base plugin's marker by hand",
        "need": "none",
        "system": null,
        "summary": "It keeps working, since both name the same version of `build-base`.",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      {
        "who": "A convention that uses `kotlin { }` or `apiValidation { }`",
        "need": "none",
        "system": null,
        "summary": "Nothing changes for it: it needs the marker of the Kotlin JVM plugin or of the validator, as before.",
        "link": "plan.md#5-risks-and-edge-cases"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [],
    "source": "final-implementation.md; plan.md §1, §2, §5",
    "link": "final-implementation.md#as-built",
    "dump": {
      "computed": {
        "base": "f2e1410",
        "merge": "9f10857",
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
    "updated": "2026-12-23T18:47:00Z",
    "added": [
      {
        "class": "JvmLibraryConventionEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/JvmLibraryConventionEndToEndTest.kt",
        "tests": 1,
        "rows": [
          "convention-case"
        ],
        "stage": "tests",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      }
    ],
    "amended": [
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
        "tests": 4,
        "rows": [
          "pom-scope-test"
        ],
        "stage": "tests",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "PluginModuleFilesEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt",
        "tests": 14,
        "rows": [
          "acceptance-scope"
        ],
        "stage": "tests",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "LibraryConventionEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt",
        "tests": 2,
        "rows": [
          "convention-case"
        ],
        "stage": "tests",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "ApiValidationComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "CompilerSettingsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "TestSourceSetComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "FrameworkVersionDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "SettingValuesDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "tests": 28,
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "AcceptanceModuleGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T18:47:00Z"
        }
      }
    ]
  },
  "roadmap": null,
  "followUps": [],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "7": "../dashboard.html",
    "8": "../../8-publishing-plugin/dashboard.html",
    "12": "../../12-acceptance-tests/dashboard.html"
  },
  "links": {
    "workBoard": "../../../index.html",
    "repoBoard": "../../../../dashboards/index.html",
    "boards": {
      "jvm-library-plugin": "../../../../dashboards/jvm-library-plugin/index.html"
    }
  }
}
);
