/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 36,
  "slug": "36-publication-auto-release",
  "folder": "docs/plans/1-jvm-build-framework/3-repository-build/36-publication-auto-release",
  "kind": "issue",
  "title": "Publication auto release",
  "issueTitle": "The framework's own publication can release on upload through a Gradle property",
  "function": "The convention `buildframework.publication` in `build-logic` sets up the publication of the five modules this repository publishes. It calls `publishToMavenCentral()` with no arguments, so the Maven publish plugin takes them from Gradle properties: with `mavenCentralAutomaticPublishing=true` set anywhere the build reads properties, the task that uploads the modules also releases them. A release to Maven Central cannot be undone, so the call is to be right before the first one (#14). The fix the issue proposes: both arguments stated in the convention, as the publishing plugin (#8) states them for a library, so that only `publishAndReleaseToMavenCentral` releases, with a component test that sets the property.",
  "status": "built",
  "sized": "2026-12-23T20:29:49Z",
  "parent": null,
  "fixOf": {
    "issue": 3,
    "title": "The repository's own build",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-36-publication-auto-release",
  "baseline": {
    "ref": "main",
    "sha": "9f108577f487159b7a8ff0530017f2c6815b8614",
    "date": "2026-12-23"
  },
  "asBuilt": {
    "sha": "c52685fd29fd5b9b512c3f2d9253ab9e242e9b18",
    "merge": "c52685fd29fd5b9b512c3f2d9253ab9e242e9b18",
    "pr": 58,
    "date": "2026-12-23",
    "at": "2026-12-23T21:30:05Z",
    "footprint": {
      "computed": {
        "base": "9f10857",
        "merge": "c52685f",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 35,
        "add": 15354,
        "del": 909,
        "byKind": {
          "tests": {
            "files": 1,
            "add": 29,
            "del": 1
          },
          "build": {
            "files": 1,
            "add": 9,
            "del": 1
          },
          "documents": {
            "files": 7,
            "add": 222,
            "del": 3
          },
          "boards": {
            "files": 26,
            "add": 15094,
            "del": 904
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 31,
          "add": 15313,
          "del": 906,
          "kinds": {
            "documents": 221,
            "boards": 15998
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 14,
              "add": 12354,
              "del": 758,
              "kinds": {
                "documents": 221,
                "boards": 12891
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 11,
                  "add": 11847,
                  "del": 692,
                  "kinds": {
                    "documents": 221,
                    "boards": 12318
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 6,
                      "add": 8845,
                      "del": 0,
                      "kinds": {
                        "documents": 217,
                        "boards": 8628
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 3,
                      "add": 3000,
                      "del": 690,
                      "kinds": {
                        "boards": 3690
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/11-markers/",
                      "files": 1,
                      "add": 1,
                      "del": 1,
                      "kinds": {
                        "documents": 2
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/",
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
              "files": 17,
              "add": 2959,
              "del": 148,
              "kinds": {
                "boards": 3107
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 3,
                  "add": 267,
                  "del": 29,
                  "kinds": {
                    "boards": 296
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 1,
                  "add": 244,
                  "del": 11,
                  "kinds": {
                    "boards": 255
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/base-plugin/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/continuous-integration/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/markers/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/project-site/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/published-output-checks/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/publishing-plugin/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-harness/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/version-catalog/",
                  "files": 1,
                  "add": 242,
                  "del": 8,
                  "kinds": {
                    "boards": 250
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 2,
          "add": 38,
          "del": 2,
          "kinds": {
            "tests": 30,
            "build": 10
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 2,
              "add": 38,
              "del": 2,
              "kinds": {
                "tests": 30,
                "build": 10
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 1,
                  "add": 29,
                  "del": 1,
                  "kinds": {
                    "tests": 30
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 1,
                      "add": 29,
                      "del": 1,
                      "kinds": {
                        "tests": 30
                      },
                      "system": "repository-build"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 1,
                  "add": 9,
                  "del": 1,
                  "kinds": {
                    "build": 10
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 1,
                      "add": 9,
                      "del": 1,
                      "kinds": {
                        "build": 10
                      },
                      "system": "repository-build"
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
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/36-publication-auto-release/dashboard.html",
          "add": 6645,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/dashboard.html",
          "add": 1000,
          "del": 230,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/plan.js",
          "add": 1000,
          "del": 230,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/34-build-base-compile-scope/plan.json",
          "add": 1000,
          "del": 230,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/36-publication-auto-release/plan.js",
          "add": 993,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/36-publication-auto-release/plan.json",
          "add": 990,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 260,
          "del": 26,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 261,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 244,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/continuous-integration/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/markers/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/project-site/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/index.html",
          "add": 242,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 169,
          "del": 22,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 169,
          "del": 22,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 169,
          "del": 22,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/36-publication-auto-release/plan.md",
          "add": 125,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/36-publication-auto-release/final-implementation.md",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
          "add": 29,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "add": 22,
          "del": 0,
          "bin": false,
          "kind": "documents",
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
          "path": "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
          "add": 9,
          "del": 1,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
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
          "add": 3,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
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
          "path": "CONTRIBUTING.md",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/consequences.md",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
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
    "since": "2026-12-23T21:41:36Z",
    "updated": "2026-12-23T21:41:36Z",
    "detail": "Landed in PR #58.",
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
        "name": "Test-first fix of the publication convention",
        "state": "done",
        "rows": [
          "upload-arguments",
          "release-property-test",
          "changelog",
          "contributing"
        ],
        "started": "2026-12-23T20:37:54Z",
        "finished": "2026-12-23T20:40:14Z",
        "report": "The publication convention gives both arguments of publishToMavenCentral, so no Gradle property turns an upload into a release or switches off Central's validation. The regression test failed before the fix, because the upload depended on the release's task, and passes after it; :build-logic:check passes. CHANGELOG.md and CONTRIBUTING.md state the change."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-23T21:41:36Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-23T20:29:49Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-23T20:29:49Z",
          "ended": "2026-12-23T20:36:58Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-23T20:29:49Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-23T20:29:49Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-23T20:36:58Z",
          "ended": "2026-12-23T20:37:54Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-23T20:36:58Z"
          },
          "detail": "The publication convention will state both arguments of the upload, with a component test that sets the release properties.",
          "branch": "fix/issue-36-publication-auto-release"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-23T20:37:54Z",
          "ended": "2026-12-23T20:40:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T20:40:14Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "The publication convention gives both arguments of publishToMavenCentral, so no Gradle property turns an upload into a release or switches off Central's validation. The regression test failed before the fix, because the upload depended on the release's task, and passes after it; :build-logic:check passes. CHANGELOG.md and CONTRIBUTING.md state the change.",
          "stages": [
            {
              "id": "fix",
              "name": "Test-first fix of the publication convention",
              "state": "done",
              "rows": [
                "upload-arguments",
                "release-property-test",
                "changelog",
                "contributing"
              ],
              "started": "2026-12-23T20:37:54Z",
              "finished": "2026-12-23T20:40:14Z",
              "report": "The publication convention gives both arguments of publishToMavenCentral, so no Gradle property turns an upload into a release or switches off Central's validation. The regression test failed before the fix, because the upload depended on the release's task, and passes after it; :build-logic:check passes. CHANGELOG.md and CONTRIBUTING.md state the change."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-23T20:40:30Z",
          "ended": "2026-12-23T20:44:01Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-23T20:40:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-23",
              "at": "2026-12-23T20:44:01Z",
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
      "document": [
        {
          "since": "2026-12-23T20:44:01Z",
          "ended": "2026-12-23T21:20:13Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-23T21:18:58Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-23T20:45:37Z",
                "finished": "2026-12-23T20:52:47Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-23T20:52:47Z",
                "finished": "2026-12-23T21:03:35Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-23T21:03:35Z",
                "finished": "2026-12-23T21:03:47Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-23T21:03:47Z",
                "finished": "2026-12-23T21:12:15Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-23T21:12:15Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-23T21:12:54Z",
                "finished": "2026-12-23T21:16:19Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-23T21:16:19Z",
                "finished": "2026-12-23T21:18:58Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-23T21:20:13Z",
          "ended": "2026-12-23T21:20:41Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-23T21:20:13Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-23T21:20:41Z",
          "ended": "2026-12-23T21:41:36Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-23T21:31:02Z"
          },
          "detail": "Landed in PR #58."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "approved",
        "date": "2026-12-23",
        "at": "2026-12-23T20:44:01Z",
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
          "started": "2026-12-23T20:45:37Z",
          "finished": "2026-12-23T20:52:47Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-23T20:52:47Z",
          "finished": "2026-12-23T21:03:35Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-23T21:03:35Z",
          "finished": "2026-12-23T21:03:47Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-23T21:03:47Z",
          "finished": "2026-12-23T21:12:15Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-23T21:12:15Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-23T21:12:54Z",
          "finished": "2026-12-23T21:16:19Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-23T21:16:19Z",
          "finished": "2026-12-23T21:18:58Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-23",
      "ref": "#36",
      "note": "no research step: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "no architecture: the options weighed for the plan, on the call the publishing plugin already makes for a library"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "A bug fix in one system, the repository's own build, test first: the component test, then the one call of the convention, its documents and the landed records. No version moves, since both lines are at `1.0.0-SNAPSHOT`."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-23",
      "ref": "PR #58",
      "note": "merged as c52685f"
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
      "label": "Branch `fix/issue-36-publication-auto-release` cut; implementation starts at fix"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Implementation done (1 stage); Quality Review next"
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
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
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
      "label": "Landed in PR #58, merge c52685f",
      "ref": "PR #58"
    }
  ],
  "rows": [
    {
      "id": "upload-arguments",
      "group": "Code",
      "name": "The arguments of the framework's upload to Maven Central",
      "system": "repository-build",
      "where": "buildframework.publication.gradle.kts, `mavenPublishing`",
      "gap": {
        "kind": "bug",
        "summary": "An upload of the framework's modules can release them. The convention calls `publishToMavenCentral()` with no arguments, and the Maven publish plugin then reads `automaticRelease` and `validateDeployment` from Gradle properties. With `mavenCentralAutomaticPublishing=true` in a `gradle.properties`, the Gradle home, `-P` or an `ORG_GRADLE_PROJECT_` variable, the upload task depends on the task that releases. The repository sets neither property today. The publishing plugin already gives a library both arguments.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:34` — `publishToMavenCentral()`, in the convention that all five published modules apply",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:19-20` — the convention's own comment, \"with every choice explicit\"",
          "`gradle/libs.versions.toml:10` — the Maven publish plugin at `0.37.0`, whose defaults are the properties `mavenCentralAutomaticPublishing` and `mavenCentralDeploymentValidation`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:55` — a library's call, with `automaticRelease = false` and `DeploymentValidation.VALIDATED`"
        ],
        "source": "#36",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The convention states both arguments of `publishToMavenCentral`, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, so no Gradle property chooses them.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "An upload of the framework's modules releases nothing, whatever Gradle property is set.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module that applies `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "fd04d060771a"
            }
          },
          {
            "text": "A release through `publishAndReleaseToMavenCentral` waits until Central has validated the upload.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "For every module that applies `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`):",
              "hash": "fd04d060771a"
            }
          }
        ],
        "defense": "The fault is one call with no arguments, which hands both choices to Gradle properties that any file the build reads can set. Stating them takes the choice away from every property at once, and one call covers all five published modules. `VALIDATED` is what the plugin does with no property set and what a library's publication already states, so a release behaves as it does today. The fix has to land before the first release (#14), since a release cannot be undone.",
        "steps": [
          {
            "id": "both-arguments",
            "what": "In `mavenPublishing { }`, give the call both arguments, with the import of `DeploymentValidation` and a line comment that says why they are given.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "the new component test, which failed on the call without arguments, passes",
            "link": "plan.md#3-fix"
          },
          {
            "id": "header-comment",
            "what": "Say in the file's header comment that an upload releases nothing and that `publishAndReleaseToMavenCentral` releases.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "the call adds no failure path and no log event",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`, its new test with both release properties set"
        ],
        "risks": [
          "A release still takes the whole upload: a build that releases one module and only uploads another releases both, and the convention does not refuse it. A release of the framework names `publishAndReleaseToMavenCentral` for each module it uploads.",
          "A property can no longer switch Central's validation off for a release of the framework."
        ],
        "source": "plan.md §1, §2, §3, §5",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "both-arguments-validated",
          "name": "Both arguments stated, validation at `VALIDATED`",
          "summary": "An upload releases nothing, and a release waits for Central's validation, as it does with no property set.",
          "verdict": "accepted",
          "signature": "publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "wait-for-publishing",
          "name": "Validation at `PUBLISHED`",
          "why": "A release would also wait for Central's publishing, which follows by itself once the upload is valid.",
          "verdict": "declined",
          "signature": "publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.PUBLISHED)",
          "link": "plan.md#3-fix",
          "summary": "The upload still releases nothing; a release waits for one more state of Central's.",
          "source": "plan.md §3"
        },
        {
          "id": "no-validation",
          "name": "Validation at `NONE`",
          "why": "A release would pass before Central has checked anything.",
          "verdict": "declined",
          "signature": "publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.NONE)",
          "link": "plan.md#3-fix",
          "summary": "The upload still releases nothing; a release does not wait for Central at all.",
          "source": "plan.md §3"
        },
        {
          "id": "refuse-mixed-release",
          "name": "Also refuse a build that releases one module and only uploads another",
          "why": "It guards against another module's release rather than a Gradle property, and a release of the framework releases each module it uploads.",
          "verdict": "declined",
          "link": "plan.md#5-risks-and-edge-cases",
          "summary": "The Maven publish plugin uploads every module of a build in one deployment, so releasing one releases them all. `build-publishing` refuses such a build for a library.",
          "source": "plan.md §5"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
        ],
        "statements": [
          {
            "text": "Gave `publishToMavenCentral` both arguments, `automaticRelease = false` and `DeploymentValidation.VALIDATED`. The comment on the call says why they are given, what each does, when a release uploads and how long it then waits.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The call (section 3). `buildframework.publication` imports `DeploymentValidation` and calls `publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)`. With both arguments given, the Maven publish plugin takes neither from a Gradle property: `publishToMavenCentral` releases nothing in a build that releases no module, and `publishAndReleaseToMavenCentral` releases once Maven Central has validated the upload. · Comments (section 3). The convention's header states that an upload releases nothing, that `publishAndReleaseToMavenCentral` releases, and …",
              "hash": "fa09d85455e7"
            }
          },
          {
            "text": "The upload no longer depends on the task that releases, even with `mavenCentralAutomaticPublishing=true`. The file's header comment says that an upload releases nothing, that `publishAndReleaseToMavenCentral` releases, and that a release cannot be undone.",
            "state": "amended",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "8ef9b5c2eb62"
            }
          },
          {
            "text": "A release waits at `VALIDATED`, even with `mavenCentralDeploymentValidation=NONE`.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "8ef9b5c2eb62"
            }
          }
        ],
        "changes": [
          {
            "what": "The comments say more than planned: that a release is the irreversible step, what each argument does, that a release uploads once after the build's tasks and only where the build succeeds, and that it waits for the validation for up to 15 minutes or `SONATYPE_CLOSE_TIMEOUT_SECONDS`.",
            "why": "None of this shows in the call. The Maven publish plugin uploads and waits as the build ends, under a limit that a Gradle property sets.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#3-fix"
          },
          {
            "what": "The change is typed `build`, where the plan named one `fix:` change.",
            "why": "It changes the repository's own build and nothing a library receives, so it takes a commit type that moves no version.",
            "when": "Code commit, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#6-version-control"
          }
        ]
      }
    },
    {
      "id": "release-property-test",
      "group": "Tests",
      "name": "A test of the convention with the release property set",
      "system": "repository-build",
      "where": "PublicationConventionComponentTest.kt, in `build-logic`",
      "gap": {
        "kind": "missing",
        "summary": "No test of the convention sets either property. The one assertion on the upload asks only that the task `publishToMavenCentral` exists, so it passes with the fault in place. The publishing plugin has the test the convention lacks: it writes both properties into the Gradle home, then checks that the upload does not depend on the release.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:227` — the task's name, the one assertion on the upload",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt:134-147` — the publishing plugin's test, with both properties set"
        ],
        "source": "#36",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A component test applies the convention to a version-catalog module with `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` set in the test's Gradle user home.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`. · Path: `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt`. · Test: `release - no Gradle property makes an upload release, and a release waits for Central's validation`. It writes `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` to the `gradle.properties` of the test's Gradle user home before the project is made, applies the convention to a version-catalog module, and asserts the following, where …",
              "hash": "dd0a8062fa1c"
            }
          },
          {
            "text": "The test holds that the upload does not depend on the task that releases, where `publishAndReleaseToMavenCentral` does.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`. · Path: `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt`. · Test: `release - no Gradle property makes an upload release, and a release waits for Central's validation`. It writes `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` to the `gradle.properties` of the test's Gradle user home before the project is made, applies the convention to a version-catalog module, and asserts the following, where …",
              "hash": "dd0a8062fa1c"
            }
          },
          {
            "text": "The test holds that a release waits at `VALIDATED`.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`. · Path: `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt`. · Test: `release - no Gradle property makes an upload release, and a release waits for Central's validation`. It writes `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` to the `gradle.properties` of the test's Gradle user home before the project is made, applies the convention to a version-catalog module, and asserts the following, where …",
              "hash": "dd0a8062fa1c"
            }
          }
        ],
        "defense": "The test sets the properties where a developer's own would stand, in the Gradle user home, so it shows the fault as it would happen. Written first, it fails on the untouched convention because the upload depends on the release's task. It also holds that the release task still releases, so the fix cannot pass by switching releases off.",
        "steps": [
          {
            "id": "failing-test",
            "what": "Write the test, with a private helper that names a task's dependencies and one sentence in the class's KDoc.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
            ],
            "check": "with the convention untouched, its first assertion fails",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "build-logic-check",
            "what": "After the fix, run the class again and then `build-logic`'s whole check; no other module's code changes.",
            "check": "`./gradlew :build-logic:check` passes",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`, one test added"
        ],
        "risks": [
          "The test reads the validation by the property's name, since the type of the release's task is internal to the Maven publish plugin."
        ],
        "source": "plan.md §4",
        "link": "plan.md#4-regression-test"
      },
      "options": [
        {
          "id": "one-module-kind",
          "name": "One test on a version-catalog module",
          "summary": "The call is one line of the convention that every kind of module takes, so one kind shows it.",
          "verdict": "accepted",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        },
        {
          "id": "every-module-kind",
          "name": "The same test on every kind of module",
          "why": "Every kind takes the same line, so the other tests would assert the same thing.",
          "verdict": "declined",
          "link": "plan.md#4-regression-test",
          "summary": "The test repeated for a Gradle plugin module and a multiplatform library.",
          "source": "plan.md §4"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
        ],
        "statements": [
          {
            "text": "Added one test to `PublicationConventionComponentTest`. It writes both properties into the test's Gradle user home, then applies the convention to a version-catalog module. The class's KDoc says what the test covers, and line comments explain the settings and the task it looks for.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The call (section 3). `buildframework.publication` imports `DeploymentValidation` and calls `publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)`. With both arguments given, the Maven publish plugin takes neither from a Gradle property: `publishToMavenCentral` releases nothing in a build that releases no module, and `publishAndReleaseToMavenCentral` releases once Maven Central has validated the upload. · Comments (section 3). The convention's header states that an upload releases nothing, that `publishAndReleaseToMavenCentral` releases, and …",
              "hash": "fa09d85455e7"
            }
          },
          {
            "text": "Asserted that the upload does not depend on the release's task and that `publishAndReleaseToMavenCentral` does. Before the fix the test failed, because the upload depended on that task.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-23, on Windows.",
              "hash": "84c40ead6a64"
            }
          },
          {
            "text": "Asserted that the release's task validates at `VALIDATED`, reading the property by its name. The whole check of `build-logic` passes.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-23, on Windows.",
              "hash": "84c40ead6a64"
            }
          }
        ],
        "changes": [
          {
            "what": "The test has line comments on the settings it writes and on the task it looks for.",
            "why": "The plan names neither comment. What the test does is the same.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#4-regression-test"
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the upload",
      "system": "repository-build",
      "where": "CHANGELOG.md, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog says nothing of the framework's own upload. The `### Fixed` section of `## [Unreleased]` holds five entries, none of them on what releases the framework's modules.",
        "evidence": [
          "`CHANGELOG.md:91-108` — `### Fixed` and its five entries"
        ],
        "source": "#36",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` takes a `### Fixed` entry under `## [Unreleased]` saying that an upload of the repository's own modules no longer releases them when a release property is `true`.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "`markers-core/CHANGELOG.md` takes no entry, since the module's published files stay as they are.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          }
        ],
        "defense": "What changes is how the repository uploads its modules, not what it publishes. The root changelog already records the fixes of the repository's own build, and the entry names the properties that no longer release: `mavenCentralAutomaticPublishing` and `SONATYPE_AUTOMATIC_RELEASE`.",
        "steps": [
          {
            "id": "changelog-entry",
            "what": "Write the entry, with both properties named.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "it stands under `### Fixed` of `## [Unreleased]` and names #36",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "root-changelog-only",
          "name": "An entry in the root changelog alone",
          "summary": "The change to the repository's own build is recorded where its other build fixes are.",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "markers-changelog-too",
          "name": "An entry in the markers' changelog too",
          "why": "The markers' published files stay as they are, so the entry would tell their user nothing.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "summary": "The markers have a version line and a changelog of their own, and their module takes the same convention.",
          "source": "plan.md §3"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "statements": [
          {
            "text": "Added the entry under `### Fixed` of `## [Unreleased]`. It names `mavenCentralAutomaticPublishing`, `SONATYPE_AUTOMATIC_RELEASE` and #36.",
            "state": "as-planned"
          },
          {
            "text": "Left `markers-core/CHANGELOG.md` as it was.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "The contributor guide's row on the publication convention",
      "system": "repository-build",
      "where": "CONTRIBUTING.md, the row of `buildframework.publication`",
      "gap": {
        "kind": "missing",
        "summary": "The contributor guide does not say what an upload releases. Its row on `buildframework.publication` lists the signing, the POM, the API reference and the `test` repository, and calls every choice of the publishing plugin explicit, which the upload's two arguments are not.",
        "evidence": [
          "`CONTRIBUTING.md:140` — the convention's row, with nothing on an upload to Maven Central"
        ],
        "source": "plan.md §3",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "convention-row",
          "name": "A clause in the convention's own row",
          "verdict": "accepted",
          "summary": "The row already says what the convention does with signing and the `test` repository, so the upload's rule stands beside them.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The row of `buildframework.publication` in `CONTRIBUTING.md` says that an upload to Maven Central releases nothing, whatever Gradle property is set.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "The README takes no change, since the project's external shape is as it was.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          }
        ],
        "defense": "A contributor reads what each convention does in this table, so the rule that an upload never releases belongs there. It makes the row's \"every choice explicit\" true of the upload too.",
        "steps": [
          {
            "id": "convention-row-clause",
            "what": "Add the clause to the convention's row.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the row names #36",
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
            "text": "Added a clause at the end of the convention's row: an upload to Maven Central releases nothing, whatever Gradle property is set. It names #36.",
            "state": "as-planned"
          },
          {
            "text": "Left the README as it was.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "landed-records",
      "group": "Documents",
      "name": "The landed records that carry the release on upload",
      "system": "repository-build",
      "where": "`consequences.md` of #8 and #11",
      "gap": {
        "kind": "debt",
        "summary": "Two landed records will be out of date once the call changes. Those of the publishing plugin (#8) and of the markers (#11) list the release on upload as an open follow-up of this issue. The markers' row is closed for the POMs' address only.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md:314` — the follow-up on both arguments, with no closing mark",
          "`docs/plans/1-jvm-build-framework/11-markers/consequences.md:234` — the follow-up on the address and the upload, closed for the address"
        ],
        "source": "#8, consequences §7",
        "link": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The follow-up rows of #8 and #11 on the release on upload are marked closed.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "The record of #3 takes a note that the convention gives both arguments, where that issue's plan and as-built record have the call without them.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          },
          {
            "text": "The other places that name #36 as open stay as they are, since they give the position when their units landed.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          }
        ],
        "defense": "A reader of a landed record should not find a corrected fault listed as open, nor the old call described with no word that it changed. Each edit links this fix's as-built record, and the landed text around it stays.",
        "steps": [
          {
            "id": "records",
            "what": "Once the change is built, write the note in the record of #3 and the closing marks in those of #8 and #11.",
            "files": [
              "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
              "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
              "docs/plans/1-jvm-build-framework/11-markers/consequences.md"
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
      "options": [
        {
          "id": "close-follow-up-rows",
          "name": "Close the two follow-up rows and note the change in #3's record",
          "summary": "Each record that carries the follow-up says it is done.",
          "verdict": "accepted",
          "link": "plan.md#3-fix",
          "source": "plan.md §3"
        },
        {
          "id": "reword-every-mention",
          "name": "Reword every place that names #36 as open",
          "why": "Those places give the position when their units landed.",
          "verdict": "declined",
          "link": "plan.md#3-fix",
          "summary": "An edit at each place in the landed records that lists this issue as open.",
          "source": "plan.md §3"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "files": [
          "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
          "docs/plans/1-jvm-build-framework/11-markers/consequences.md"
        ],
        "statements": [
          {
            "text": "Marked the follow-up of #8 on the framework's own publication closed by #36, and the markers' row (#11) closed for the upload, as it already was for the POMs' address.",
            "state": "as-planned",
            "ref": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The other follow-ups of `plan.md` section 13 are the skip of a library's test-fixtures variants (section 5), and two that this unit carries on, R-30's sentence and the plugin-test job's time (section 6).",
              "hash": "7da74abb9361"
            }
          },
          {
            "text": "Added a note dated 2026-12-23 to the Adoption section of #3's record: the convention gives both arguments. The same record also took two follow-ups and two known gaps.",
            "state": "amended",
            "ref": "../consequences.md#3-adoption",
            "excerpt": {
              "ref": "../consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "Nothing to adopt. The repository had no build, and no class in it uses a mechanism this unit replaces. KotlinBottools' files are copied from its `main` at `84ed6ea`, and KotlinBottools is not changed.",
              "hash": "518499325523"
            }
          },
          {
            "text": "Left the other places that name #36 as open as they were.",
            "state": "as-planned",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` takes the import `com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:",
              "hash": "fcb2df33d282"
            }
          }
        ],
        "changes": [
          {
            "what": "The record of #3 also takes two known gaps: a release takes every upload of its build (#57 asks for a refusal), and a release's build can fail at the timeout while the release still happens.",
            "why": "The fix leaves both as they are: neither comes from a Gradle property that chooses the call's arguments.",
            "when": "Document step, after Quality Review 1",
            "ref": "../consequences.md#8-known-gaps",
            "link": "plan.md#5-risks-and-edge-cases"
          },
          {
            "what": "The record of #3 also takes two follow-ups: the javadoc jar of a Gradle plugin module without Kotlin (#56), and the organization's rule on javadoc jars, which names no exception for a version catalog.",
            "why": "Both concern the same convention, and this fix leaves them as they are.",
            "when": "Document step, after Quality Review 1",
            "ref": "../consequences.md#6-follow-ups-this-unit-leaves",
            "link": "plan.md#3-fix"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "No Gradle property turns an upload of the framework's five modules to Maven Central into a release any more; only `publishAndReleaseToMavenCentral` releases, and it releases everything its build uploads. No published file changes, nothing is released yet and no version moves. The repository sets neither property and no workflow publishes, so nobody loses a release.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "the change is in the repository's own build; both version lines stay at `1.0.0-SNAPSHOT`"
    },
    "downstream": [
      {
        "who": "Whoever uploads or releases the framework's modules",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "`publishToMavenCentral` releases nothing in a build that releases no module, whatever Gradle property is set. `publishAndReleaseToMavenCentral` still releases and waits for Central's validation, which a property can no longer switch off. The wait ends after 15 minutes or `SONATYPE_CLOSE_TIMEOUT_SECONDS`: the build then fails, and Central still publishes the upload if it passes validation.",
        "link": "final-implementation.md#acceptance"
      },
      {
        "who": "#14, the first release",
        "kind": "system",
        "system": "repository-build",
        "effect": "additive",
        "summary": "Its uploads cannot turn into a release through a property, which is why this fix landed first. It names `publishAndReleaseToMavenCentral` for each module it uploads, since a release takes every upload of its build and the convention does not refuse a mixed one (#57).",
        "link": "../consequences.md#8-known-gaps"
      },
      {
        "who": "Consumers of the framework's modules",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "No published file changes, the markers' included.",
        "link": "final-implementation.md#as-built"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever uploads or releases the framework's modules",
        "need": "none",
        "system": "repository-build",
        "summary": "Nothing to change: the repository sets neither property today, and no workflow publishes.",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      {
        "who": "A library that uses the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to change: the publishing plugin is untouched and has given a library both arguments since #8.",
        "link": "plan.md#2-root-cause"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [
      {
        "entry": "downstream.0",
        "system": "repository-build",
        "what": "An upload releases nothing only in a build that releases no module.",
        "why": "The Maven publish plugin sends what one build uploads as one deployment, so an upload beside the release of another module is released with it.",
        "when": "#36 landing",
        "ref": "final-implementation.md#acceptance"
      },
      {
        "entry": "downstream.0",
        "system": "repository-build",
        "what": "The wait for Central's validation has a limit, and a build that fails at it does not withdraw the release.",
        "why": "The upload has been sent for automatic release by then. The planned impact said only that a release waits.",
        "when": "#36 landing",
        "ref": "../consequences.md#8-known-gaps"
      }
    ],
    "source": "final-implementation.md; #3's consequences.md §3, §6, §8; plan.md §1, §2, §5",
    "link": "final-implementation.md#as-built",
    "dump": {
      "computed": {
        "base": "9f10857",
        "merge": "c52685f",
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
    "updated": "2026-12-23T20:44:01Z",
    "added": [],
    "amended": [
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "stage": "fix",
        "tests": 28,
        "rows": [
          "upload-arguments",
          "release-property-test"
        ],
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T20:44:01Z"
        }
      }
    ],
    "relevant": []
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 57,
      "title": "The framework's own build does not refuse a release of one module beside an upload of another",
      "note": "A release takes every upload of its build. The publishing plugin refuses such a build for a library; the framework's own convention does not yet."
    },
    {
      "issue": 56,
      "title": "The publication convention gives a Gradle plugin module without Kotlin a javadoc jar of a Dokka task it never registers",
      "note": "No module here is of that kind. This fix leaves the convention's javadoc jar as it is."
    }
  ],
  "documents": [],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "3": "../dashboard.html",
    "8": "../../8-publishing-plugin/dashboard.html",
    "11": "../../11-markers/dashboard.html"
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
