/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 33,
  "slug": "33-pom-scm-and-licence",
  "folder": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence",
  "kind": "issue",
  "title": "Pom scm and licence",
  "issueTitle": "The framework's own POMs state a git:// address that GitHub no longer serves",
  "function": "`organizationDefaults()` in `build-logic` writes the organization's POM entries of the five modules this repository publishes. It gives the SCM connection as a `git://` address, a protocol GitHub no longer serves, and the licence by its long name with an `http` address, where the publishing plugin gives a library `Apache-2.0` and `https`. Nothing is published yet, and a published POM cannot be changed, so the entries are to be right before the first release (#14). The fix the issue proposes: the `https` connection, and `Apache-2.0` with the `https` address of its text, the forms the publishing plugin already gives, with the tests that compare these entries amended to match.",
  "status": "built",
  "sized": "2026-12-23T16:48:18Z",
  "parent": null,
  "fixOf": {
    "issue": 3,
    "board": "../dashboard.html",
    "title": "The repository's own build"
  },
  "branch": "fix/issue-33-pom-scm-and-licence",
  "baseline": {
    "ref": "main",
    "sha": "fe0c1e2985430c55d510eed66e459789cec75e05",
    "date": "2026-12-23"
  },
  "asBuilt": {
    "sha": "f2e141085277e855d212492a627995d07359c678",
    "merge": "f2e141085277e855d212492a627995d07359c678",
    "pr": 54,
    "date": "2026-12-23",
    "at": "2026-12-23T18:06:13Z",
    "footprint": {
      "computed": {
        "base": "fe0c1e2",
        "merge": "f2e1410",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 29,
        "add": 15020,
        "del": 5853,
        "byKind": {
          "tests": {
            "files": 1,
            "add": 8,
            "del": 6
          },
          "build": {
            "files": 2,
            "add": 18,
            "del": 9
          },
          "documents": {
            "files": 7,
            "add": 252,
            "del": 2
          },
          "boards": {
            "files": 19,
            "add": 14742,
            "del": 5836
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 24,
          "add": 14985,
          "del": 5838,
          "kinds": {
            "documents": 245,
            "boards": 20578
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 17,
              "add": 14932,
              "del": 5787,
              "kinds": {
                "documents": 245,
                "boards": 20474
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 14,
                  "add": 14392,
                  "del": 5649,
                  "kinds": {
                    "documents": 245,
                    "boards": 19796
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 6,
                      "add": 9817,
                      "del": 0,
                      "kinds": {
                        "documents": 241,
                        "boards": 9576
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/13-project-site/",
                      "files": 3,
                      "add": 4252,
                      "del": 1540,
                      "kinds": {
                        "boards": 5792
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
              "files": 7,
              "add": 53,
              "del": 51,
              "kinds": {
                "boards": 104
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 3,
                  "add": 18,
                  "del": 16,
                  "kinds": {
                    "boards": 34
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
          "add": 26,
          "del": 15,
          "kinds": {
            "tests": 14,
            "build": 27
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 3,
              "add": 26,
              "del": 15,
              "kinds": {
                "tests": 14,
                "build": 27
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/main/",
                  "files": 2,
                  "add": 18,
                  "del": 9,
                  "kinds": {
                    "build": 27
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 2,
                      "add": 18,
                      "del": 9,
                      "kinds": {
                        "build": 27
                      },
                      "system": "repository-build"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/test/",
                  "files": 1,
                  "add": 8,
                  "del": 6,
                  "kinds": {
                    "tests": 14
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 1,
                      "add": 8,
                      "del": 6,
                      "kinds": {
                        "tests": 14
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
          "files": 1,
          "add": 6,
          "del": 0,
          "kinds": {
            "documents": 6
          },
          "system": "markers"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/dashboard.html",
          "add": 6961,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/dashboard.html",
          "add": 1418,
          "del": 514,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/plan.js",
          "add": 1417,
          "del": 513,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/13-project-site/plan.json",
          "add": 1417,
          "del": 513,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 107,
          "del": 1369,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 107,
          "del": 1369,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 107,
          "del": 1369,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/plan.js",
          "add": 1309,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/plan.json",
          "add": 1306,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 180,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 180,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 180,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/plan.md",
          "add": 158,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/final-implementation.md",
          "add": 64,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 23,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 13,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "add": 19,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
          "add": 13,
          "del": 5,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt",
          "add": 8,
          "del": 6,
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
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt",
          "add": 5,
          "del": 4,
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
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "markers-core/CHANGELOG.md",
          "add": 6,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "markers"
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
          "path": "CHANGELOG.md",
          "add": 3,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/workspace.dsl",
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
    "since": "2026-12-23T18:09:21Z",
    "updated": "2026-12-23T18:09:21Z",
    "detail": "Landed in PR #54.",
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
        "id": "regression-test",
        "name": "The expected entries amended, failing",
        "state": "done",
        "rows": [
          "pom-assertion"
        ],
        "started": "2026-12-23T17:12:07Z",
        "finished": "2026-12-23T17:13:12Z",
        "report": "With the expected entries amended, three component tests failed on the five old entries; with the entries corrected they pass, and build-logic's whole check passes."
      },
      {
        "id": "fix",
        "name": "The POM entries corrected",
        "state": "done",
        "rows": [
          "scm-connection",
          "licence-entry"
        ],
        "finished": "2026-12-23T17:13:12Z",
        "report": "With the expected entries amended, three component tests failed on the five old entries; with the entries corrected they pass, and build-logic's whole check passes."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-23T18:09:21Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-23T16:48:18Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-23T16:48:18Z",
          "ended": "2026-12-23T17:10:59Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-23T16:48:18Z"
          },
          "detail": "The framework's own POMs state an SCM address GitHub no longer serves and a licence under its long name with an http address.",
          "plan": {
            "state": "writing",
            "since": "2026-12-23T16:48:18Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-23T17:10:59Z",
          "ended": "2026-12-23T17:12:07Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-23T17:10:59Z"
          },
          "detail": "The plan corrects the licence and SCM entries of the framework's own POMs to the forms a library gets, with the expected entries amended first.",
          "branch": "fix/issue-33-pom-scm-and-licence"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-23T17:12:07Z",
          "ended": "2026-12-23T17:13:12Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "branch-cut",
            "at": "2026-12-23T17:12:07Z"
          },
          "detail": "Branch `fix/issue-33-pom-scm-and-licence` cut; implementation starts at regression-test: The expected entries amended, failing.",
          "stages": [
            {
              "id": "regression-test",
              "name": "The expected entries amended, failing",
              "state": "current",
              "rows": [
                "pom-assertion"
              ],
              "started": "2026-12-23T17:12:07Z"
            },
            {
              "id": "fix",
              "name": "The POM entries corrected",
              "state": "todo",
              "rows": [
                "scm-connection",
                "licence-entry"
              ]
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-23T17:13:12Z",
          "ended": "2026-12-23T17:17:32Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-23T17:13:12Z",
            "note": "fix reported done"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-23",
              "at": "2026-12-23T17:17:32Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/ca070e8d/tests/index.html"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-23T17:17:32Z",
          "ended": "2026-12-23T17:53:27Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-23T17:51:19Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-23T17:17:32Z",
                "finished": "2026-12-23T17:28:19Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-23T17:28:19Z",
                "finished": "2026-12-23T17:40:43Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-23T17:40:43Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "finished": "2026-12-23T17:40:43Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-23T17:40:43Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-23T17:43:18Z",
                "finished": "2026-12-23T17:46:07Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-23T17:46:07Z",
                "finished": "2026-12-23T17:51:19Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-23T17:53:27Z",
          "ended": "2026-12-23T17:54:01Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-23T17:53:27Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-23T17:54:01Z",
          "ended": "2026-12-23T18:09:21Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-23T17:54:01Z",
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
        "at": "2026-12-23T17:17:32Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/3-repository-build/33-pom-scm-and-licence/ca070e8d/tests/index.html"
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
          "started": "2026-12-23T17:17:32Z",
          "finished": "2026-12-23T17:28:19Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-23T17:28:19Z",
          "finished": "2026-12-23T17:40:43Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-23T17:40:43Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "finished": "2026-12-23T17:40:43Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-23T17:40:43Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-23T17:43:18Z",
          "finished": "2026-12-23T17:46:07Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-23T17:46:07Z",
          "finished": "2026-12-23T17:51:19Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-23",
      "ref": "#33",
      "note": "no research step: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "no architecture: the options weighed for the plan, on the forms the publishing plugin already gives a library"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-23",
      "ref": "plan.md",
      "note": "A bug fix in one system, the repository's own build, test first: the expected entries, then the two source files and the two changelogs. No version moves, since both lines are at `1.0.0-SNAPSHOT`."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-23",
      "ref": "PR #54",
      "note": "merged as f2e1410"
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
      "label": "Branch `fix/issue-33-pom-scm-and-licence` cut; implementation starts at regression-test"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Implementation done (2 stages)"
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
      "label": "Landed in PR #54, merge f2e1410",
      "ref": "PR #54"
    }
  ],
  "rows": [
    {
      "id": "scm-connection",
      "group": "Code",
      "name": "The SCM connection of the framework's POMs",
      "system": "repository-build",
      "where": "PublicationDefaults.kt, `organizationDefaults`",
      "gap": {
        "kind": "bug",
        "summary": "Every POM the repository generates names an SCM connection nobody can read from. `organizationDefaults()` sets it to `scm:git:git://github.com/…`, and GitHub no longer serves the unauthenticated `git://` protocol; the same repository answers over `https`. The convention `buildframework.publication` gives the entry to all five published modules. The publishing plugin already builds a library's connection from its `https` address.",
        "evidence": [
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt:49` — `connection.set(\"scm:git:git://github.com/…\")`",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:39` — `pom { organizationDefaults() }`, applied by `build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `markers-core`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt:21` — a library's connection, `scm:git:$url.git`",
          "`git ls-remote` on 2026-12-23 — no connection over `git://`, an answer over `https`"
        ],
        "source": "#33",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The framework's POMs state the SCM connection as `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`, which reads the source without an account.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Every publication of `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, the plugin markers included, states:",
              "hash": "7a55391f71fa"
            }
          },
          {
            "text": "The SCM entries' `url` is the repository's address, with no slash at its end.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Every publication of `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, the plugin markers included, states:",
              "hash": "7a55391f71fa"
            }
          }
        ],
        "defense": "The `https` address reads the public repository with no credentials, which `git://` has not done since GitHub removed it. With the slash gone too, the framework's POMs state their SCM entries as a library's do. One call of `organizationDefaults()` reaches all nine publications of the five modules, so one edit corrects them all, and it has to land before the first release (#14).",
        "steps": [
          {
            "id": "scm-entries",
            "what": "In `organizationDefaults()`, set `scm.url` to the repository's address and the connection to its `https` form; the developer connection stays.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
            ],
            "check": "the three component tests that failed on the amended entries pass",
            "link": "plan.md#3-fix"
          },
          {
            "id": "repository-url-kdoc",
            "what": "Say in the KDoc of `REPOSITORY_URL` that it is the POM's URL and its SCM URL, and the base of Dokka's source links.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt"
            ],
            "check": "its second sentence, on the two connection strings, stays as it is",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest` and `MultiplatformPublicationComponentTest`, through the amended `assertOrganizationPom`"
        ],
        "risks": [
          "After the first release the entries of a published version are permanent, so a mistake left here could not be corrected in it.",
          "One `pom { }` action covers every publication, so all of them change together."
        ],
        "source": "plan.md §1, §2, §3",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "https-and-no-slash",
          "name": "The `https` connection, and `scm.url` without its slash",
          "verdict": "accepted",
          "summary": "Both entries take the forms the publishing plugin writes for a library.",
          "source": "plan.md §1, §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "https-slash-kept",
          "name": "The `https` connection, with the slash on `scm.url` kept",
          "why": "The framework's POMs would keep a form that a library's do not have, and a release would fix it for good.",
          "verdict": "declined",
          "summary": "The connection alone changes; `scm.url` stays the repository's address with a slash added.",
          "source": "plan.md §2",
          "link": "plan.md#2-root-cause"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt"
        ],
        "statements": [
          {
            "text": "Set the connection in `organizationDefaults()` to `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. The developer connection stayed as it was. A line comment says why the address is an `https` one, and the function's KDoc states the form of both connections.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The POM entries (section 3). `MavenPom.organizationDefaults()` writes the licence as `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature and the other entries are as they were, and `buildframework.publication`, which calls it, is unchanged. · Comments and KDoc (section 3). The KDoc of `organizationDefaults()` states the forms of the licence and of the …",
              "hash": "3a9905f6bf03"
            }
          },
          {
            "text": "Set the SCM `url` to `RepositoryBuild.REPOSITORY_URL`, with no slash at its end. The constant's KDoc now names it as the POM's URL and its SCM URL. The KDoc of two more declarations in the two files was corrected or extended, and `DOKKA_FOOTER` was marked as HTML.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The POM entries (section 3). `MavenPom.organizationDefaults()` writes the licence as `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature and the other entries are as they were, and `buildframework.publication`, which calls it, is unchanged. · Comments and KDoc (section 3). The KDoc of `organizationDefaults()` states the forms of the licence and of the …",
              "hash": "3a9905f6bf03"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `organizationDefaults()` states that both SCM connections have Maven's form `scm:git:<address>`: `connection` reads over `https` without an account, and `developerConnection` writes over `ssh`.",
            "why": "The plan kept the KDoc as it was. A published POM cannot be changed, so the forms the function writes belong to its contract, not the list of entries alone.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "../../8-publishing-plugin/research/pom-entries.md#f1-mavens-text-on-licence-and-scm-consensus-maven-pom-reference"
          },
          {
            "what": "A line comment on `connection` says why the address is an `https` one.",
            "why": "The plan named one line comment, on `repo`. GitHub serves no `git://` address, and an `ssh` one asks for an account even to read.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "../../8-publishing-plugin/research/pom-entries.md#f3-git-is-gone-from-github-consensus-github-2021-and-2022"
          },
          {
            "what": "The KDoc of `MULTIPLATFORM_LIBRARY_KOTLIN` in `RepositoryBuild.kt` names the markers' standard library by its alias, `markers-kotlin-stdlib`, at the version `markers-kotlin`.",
            "why": "It named the version as if it were the library. The plan changed only the KDoc of `REPOSITORY_URL` in that file.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "../../11-markers/plan.md#52-the-two-floors"
          },
          {
            "what": "The KDoc of `leaveTestPublicationsUnsigned()` says when the signing decision is made and read, and the constant `DOKKA_FOOTER` is marked as HTML for the editor.",
            "why": "The plan names neither place. Both are documentation in the files this fix changes, and what the code does is the same.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#3-fix"
          }
        ]
      }
    },
    {
      "id": "licence-entry",
      "group": "Code",
      "name": "The licence entry of the framework's POMs",
      "system": "repository-build",
      "where": "PublicationDefaults.kt, `organizationDefaults`",
      "gap": {
        "kind": "debt",
        "summary": "The framework's own POMs state the licence otherwise than the publishing plugin does for a library. They name it \"The Apache License, Version 2.0\" with an `http` address, where Maven recommends the SPDX identifier, `Apache-2.0`, and the text is served over `https`. Their `distribution` holds the licence's address too, where the publishing plugin writes `repo`.",
        "evidence": [
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt:35-37` — the name, the `http` address, and the same address as `distribution`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:188-189` — `Apache-2.0` and the `https` address",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:219` — `distribution`, `repo` by default"
        ],
        "source": "#33",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The licence is named by its SPDX identifier, `Apache-2.0`, with the `https` address of its text.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Every publication of `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, the plugin markers included, states:",
              "hash": "7a55391f71fa"
            }
          },
          {
            "text": "Its `distribution` is `repo`, Maven's word for a project that may be downloaded from a Maven repository.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt`, in `organizationDefaults()`:",
              "hash": "055d392c6d94"
            }
          }
        ],
        "defense": "Maven recommends an SPDX identifier as the licence's name and states two values for `distribution`, `repo` and `manual`. The publishing plugin already writes these forms for a library, on the evidence of its own research, so the framework describes itself as it describes the libraries it builds.",
        "steps": [
          {
            "id": "licence-entries",
            "what": "In `organizationDefaults()`, set the name, the `https` address and `repo`, with a line comment that says what `repo` means.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
            ],
            "check": "the three component tests that failed on the amended entries pass",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest` and `MultiplatformPublicationComponentTest`, through the amended `assertOrganizationPom`"
        ],
        "risks": [
          "A tool that knows the licence by its long name only would miss `Apache-2.0`; each of the tools the publishing plugin's research read maps it."
        ],
        "source": "plan.md §1, §2, §3",
        "link": "plan.md#3-fix"
      },
      "options": [
        {
          "id": "distribution-repo",
          "name": "`Apache-2.0`, the `https` address, and `repo` as `distribution`",
          "verdict": "accepted",
          "summary": "All three licence entries take the forms the publishing plugin writes for a library.",
          "source": "plan.md §1, §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "distribution-address",
          "name": "`Apache-2.0`, the `https` address, and that address as `distribution`",
          "why": "Maven states `repo` and `manual` for the element, and an address is neither.",
          "verdict": "declined",
          "summary": "The licence's address stated twice, as today, over `https`.",
          "source": "plan.md §2",
          "link": "plan.md#2-root-cause"
        },
        {
          "id": "distribution-unchanged",
          "name": "The name and address changed, `distribution` left as it is",
          "why": "The POMs would still carry the licence's `http` address.",
          "verdict": "declined",
          "summary": "Only the two entries the issue names change.",
          "source": "plan.md §2",
          "link": "plan.md#2-root-cause"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
        ],
        "statements": [
          {
            "text": "Named the licence `Apache-2.0`, with the address `https://www.apache.org/licenses/LICENSE-2.0.txt`. The KDoc of `organizationDefaults()` now states that name and the distribution.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The POM entries (section 3). `MavenPom.organizationDefaults()` writes the licence as `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature and the other entries are as they were, and `buildframework.publication`, which calls it, is unchanged. · Comments and KDoc (section 3). The KDoc of `organizationDefaults()` states the forms of the licence and of the …",
              "hash": "3a9905f6bf03"
            }
          },
          {
            "text": "Set `distribution` to `repo`, with a line comment that says what the word means to Maven.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The POM entries (section 3). `MavenPom.organizationDefaults()` writes the licence as `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature and the other entries are as they were, and `buildframework.publication`, which calls it, is unchanged. · Comments and KDoc (section 3). The KDoc of `organizationDefaults()` states the forms of the licence and of the …",
              "hash": "3a9905f6bf03"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `organizationDefaults()` states that the licence is named by its SPDX identifier, `Apache-2.0`, with the distribution `repo`.",
            "why": "The plan kept the KDoc as it was. A published POM cannot be changed, so the forms the function writes belong to its contract, not the list of entries alone.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "../../8-publishing-plugin/research/pom-entries.md#f1-mavens-text-on-licence-and-scm-consensus-maven-pom-reference"
          }
        ]
      }
    },
    {
      "id": "pom-assertion",
      "group": "Tests",
      "name": "The assertion on the organization's POM entries",
      "system": "repository-build",
      "where": "GeneratedPom.kt, `assertOrganizationPom`",
      "gap": {
        "kind": "bug",
        "summary": "The component tests hold the POMs to the wrong entries. `assertOrganizationPom` compares each generated POM with a written list that has the `git://` connection, the licence's long name and its `http` address, so the tests pass on the fault and fail on its correction. Three tests in two classes call it, for the catalog, the plugin and the multiplatform publications. The acceptance tests ask only that each entry is present, so they neither show the fault nor change with it.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt:55-57` — the expected licence entries",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt:62` — the expected `git://` connection",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:113`, `:197` — the catalog's and the plugin's POM",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformPublicationComponentTest.kt:172` — the multiplatform library's two POMs",
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/FrameworkFilesFixture.kt:90-98` — the entries by path, their wording left unasserted"
        ],
        "source": "#33",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The expected entries of `assertOrganizationPom` take the new values before `organizationDefaults()` does, so the three tests that use it fail first and pass with the fix.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic` (`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/`). · Tests: in `PublicationConventionComponentTest`, `catalog - the POM carries the organization's entries` and `plugin - pluginMaven has the coordinates and the POM`; in `MultiplatformPublicationComponentTest`, `both generated POMs carry the organization's entries`. · Assertion: `assertOrganizationPom` holds the generated POM's `url`, `inceptionYear`, `licenses`, `developers` and `scm` entries equal to one exact list. The …",
              "hash": "ccbda69083a0"
            }
          },
          {
            "text": "No test is added, since the exact comparison already holds every entry on each kind of publication.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic` (`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/`). · Tests: in `PublicationConventionComponentTest`, `catalog - the POM carries the organization's entries` and `plugin - pluginMaven has the coordinates and the POM`; in `MultiplatformPublicationComponentTest`, `both generated POMs carry the organization's entries`. · Assertion: `assertOrganizationPom` holds the generated POM's `url`, `inceptionYear`, `licenses`, `developers` and `scm` entries equal to one exact list. The …",
              "hash": "ccbda69083a0"
            }
          }
        ],
        "defense": "The tests did not miss the fault: they assert it. Amending the list first turns them into the regression test, which shows the fault on the untouched convention and its correction after the fix.",
        "steps": [
          {
            "id": "expected-entries",
            "what": "Give the expected list the new licence entries, the SCM `url` without its slash and the `https` connection.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt"
            ],
            "check": "with the convention untouched, the three tests fail",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "build-logic-check",
            "what": "After the fix, run the two classes again and then `build-logic`'s whole check.",
            "check": "`./gradlew :build-logic:check` passes",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`, its catalog and plugin POM tests, on the amended list",
          "component — `MultiplatformPublicationComponentTest`, its test of both generated POMs, on the amended list"
        ],
        "risks": [
          "The plugin markers' entries are compared by no test: the acceptance tests ask only that they are present, and the markers take the same `pom { }` action."
        ],
        "source": "plan.md §4",
        "link": "plan.md#4-regression-test"
      },
      "options": [
        {
          "id": "amend-expected-entries",
          "name": "Amend the expected entries of `assertOrganizationPom`",
          "verdict": "accepted",
          "summary": "The one written list changes, and the three tests that compare with it need no edit.",
          "source": "plan.md §4",
          "link": "plan.md#4-regression-test"
        },
        {
          "id": "add-a-test",
          "name": "Add a test of the corrected entries",
          "why": "It would compare the same entries a second time.",
          "verdict": "declined",
          "summary": "A test of its own for the connection and the licence, beside the exact comparison.",
          "source": "plan.md §4",
          "link": "plan.md#4-regression-test"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt"
        ],
        "statements": [
          {
            "text": "Amended the five expected entries first: the three tests failed on them with the convention untouched, and passed once it was corrected. Comments in the same file now say how `generatedPom` finds its task and reads the file, and what `assertOrganizationPom` leaves uncompared.",
            "state": "amended",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-23, on Windows.",
              "hash": "cf10d72efafd"
            }
          },
          {
            "text": "Added no test. The two classes hold 40 tests as before, and `build-logic`'s whole check passes.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-23, on Windows.",
              "hash": "cf10d72efafd"
            }
          }
        ],
        "changes": [
          {
            "what": "A line comment in `generatedPom` says that the string it builds is the name Gradle gives the task that writes a publication's POM.",
            "why": "The helper reaches the task by that name, which Gradle derives from the publication's and no code of this repository declares. The plan named one line comment, on `repo`.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#documentation-impact"
          },
          {
            "what": "The KDoc of `generatedPom` says that the written file is parsed as XML, and a line comment in `assertOrganizationPom` says which of the POM's elements are not compared.",
            "why": "The plan names neither place. Both are documentation in the file this fix changes, and what the code does is the same.",
            "when": "Document step, after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#3-fix"
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the POM entries",
      "system": "repository-build",
      "where": "CHANGELOG.md, [Unreleased]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog says nothing of the framework's own POM entries. The `### Fixed` section of `## [Unreleased]` holds three entries, none of them on the SCM connection or the licence.",
        "evidence": [
          "`CHANGELOG.md:91-103` — `### Fixed` and its three entries"
        ],
        "source": "#33",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33"
      },
      "options": [
        {
          "id": "both-changelogs",
          "name": "An entry under `Fixed` in the framework's changelog and in the markers'",
          "verdict": "accepted",
          "summary": "One entry each under `## [Unreleased]`; the markers' file gains the `### Fixed` heading.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The framework's changelog records the corrected POM entries under `Fixed`.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt`, in `organizationDefaults()`:",
              "hash": "055d392c6d94"
            }
          },
          {
            "text": "The markers' changelog records them too, since their POMs change with the same defaults.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt`, in `organizationDefaults()`:",
              "hash": "055d392c6d94"
            }
          }
        ],
        "defense": "The markers have a version line and a changelog of their own, and their POMs take the same defaults, so each line's file says what changes in its modules. The README says nothing of the framework's own POMs and stays as it is.",
        "steps": [
          {
            "id": "changelog-entries",
            "what": "Write one entry in each file: the SCM connection over `https`, and the licence as `Apache-2.0` with the `https` address of its text.",
            "files": [
              "CHANGELOG.md",
              "markers-core/CHANGELOG.md"
            ],
            "check": "each entry stands under `### Fixed` of `## [Unreleased]` and names #33",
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
          "CHANGELOG.md",
          "markers-core/CHANGELOG.md"
        ],
        "statements": [
          {
            "text": "Added one entry to `CHANGELOG.md` under `### Fixed` of `## [Unreleased]`: the SCM connection over `https`, and the licence as `Apache-2.0` with the `https` address of its text and `repo` as its distribution.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The POM entries (section 3). `MavenPom.organizationDefaults()` writes the licence as `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature and the other entries are as they were, and `buildframework.publication`, which calls it, is unchanged. · Comments and KDoc (section 3). The KDoc of `organizationDefaults()` states the forms of the licence and of the …",
              "hash": "3a9905f6bf03"
            }
          },
          {
            "text": "Added the same entry, for the POMs of `markers-core` and `markers-core-jvm`, to `markers-core/CHANGELOG.md`, which gained the `### Fixed` heading.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The POM entries (section 3). `MavenPom.organizationDefaults()` writes the licence as `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature and the other entries are as they were, and `buildframework.publication`, which calls it, is unchanged. · Comments and KDoc (section 3). The KDoc of `organizationDefaults()` states the forms of the licence and of the …",
              "hash": "3a9905f6bf03"
            }
          }
        ]
      }
    },
    {
      "id": "landed-records",
      "group": "Documents",
      "name": "The landed records that name the old entries",
      "system": "repository-build",
      "where": "`consequences.md` of #3, #8 and #11",
      "gap": {
        "kind": "debt",
        "summary": "Three landed records will be out of date once the entries change. Those of the publishing plugin (#8) and of the markers (#11) list the POMs' old forms as an open follow-up, and the repository build's own record (#3) describes `organizationDefaults` as KotlinBottools' POM form.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md:311` — the follow-up on the framework's own POMs, with no closing mark",
          "`docs/plans/1-jvm-build-framework/11-markers/consequences.md:234` — the follow-up on the `git://` address and the release on upload, with no closing mark",
          "`docs/plans/1-jvm-build-framework/3-repository-build/final-implementation.md:88` — `organizationDefaults` as KotlinBottools' POM form",
          "`docs/plans/1-jvm-build-framework/3-repository-build/consequences.md:37-42` — its Adoption section, which does not mention the POM form"
        ],
        "source": "plan.md §3",
        "link": "plan.md#documentation-impact"
      },
      "options": [
        {
          "id": "mark-the-records",
          "name": "A dated note or a closing mark in the three records",
          "verdict": "accepted",
          "summary": "Each edit links the as-built record of this fix, and the landed text around it stays.",
          "source": "plan.md §3",
          "link": "plan.md#documentation-impact"
        },
        {
          "id": "mark-every-mention",
          "name": "A mark at every place that names #33 as open",
          "verdict": "declined",
          "why": "The other places give the position when their units landed, and stay true as that.",
          "source": "plan.md §3",
          "link": "plan.md#documentation-impact"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The repository build's `consequences.md` gains a dated note that `organizationDefaults()` no longer writes KotlinBottools' POM form.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Level 1: the KDoc of `REPOSITORY_URL` and the line comment on `repo`. · Level 3: the two changelogs. No README change: the fix leaves the project's external shape as it was. · Records, under `docs/plans/1-jvm-build-framework/`, once the change is built. The landed documents take these edits and no other, each with a link to this folder's `final-implementation.md`:",
              "hash": "86f2ecb7554e"
            }
          },
          {
            "text": "The same file gains a follow-up on the `git://` connection in four libraries' conventions, and any known gap the build leaves.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Level 1: the KDoc of `REPOSITORY_URL` and the line comment on `repo`. · Level 3: the two changelogs. No README change: the fix leaves the project's external shape as it was. · Records, under `docs/plans/1-jvm-build-framework/`, once the change is built. The landed documents take these edits and no other, each with a link to this folder's `final-implementation.md`:",
              "hash": "86f2ecb7554e"
            }
          },
          {
            "text": "The publishing plugin's follow-up on the framework's own POMs is marked closed.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Level 1: the KDoc of `REPOSITORY_URL` and the line comment on `repo`. · Level 3: the two changelogs. No README change: the fix leaves the project's external shape as it was. · Records, under `docs/plans/1-jvm-build-framework/`, once the change is built. The landed documents take these edits and no other, each with a link to this folder's `final-implementation.md`:",
              "hash": "86f2ecb7554e"
            }
          },
          {
            "text": "The markers' follow-up is marked closed for the address alone; the release on upload stays with #36.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Level 1: the KDoc of `REPOSITORY_URL` and the line comment on `repo`. · Level 3: the two changelogs. No README change: the fix leaves the project's external shape as it was. · Records, under `docs/plans/1-jvm-build-framework/`, once the change is built. The landed documents take these edits and no other, each with a link to this folder's `final-implementation.md`:",
              "hash": "86f2ecb7554e"
            }
          }
        ],
        "defense": "A reader of a landed record should not find a corrected fault listed as open. The landed documents take these edits and no other, each with a link to this fix's as-built record, so what they said when they landed can still be read.",
        "steps": [
          {
            "id": "records",
            "what": "Once the change is built, write the note, the follow-up and the two closing marks.",
            "files": [
              "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
              "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
              "docs/plans/1-jvm-build-framework/11-markers/consequences.md"
            ],
            "check": "each edit links this folder's `final-implementation.md`",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#documentation-impact"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
          "docs/plans/1-jvm-build-framework/11-markers/consequences.md"
        ],
        "statements": [
          {
            "text": "Added a note dated 2026-12-23 to the repository build's Adoption section: `organizationDefaults()` no longer writes KotlinBottools' POM form.",
            "state": "as-planned",
            "ref": "../consequences.md#3-adoption",
            "excerpt": {
              "ref": "../consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "Nothing to adopt. The repository had no build, and no class in it uses a mechanism this unit replaces. KotlinBottools' files are copied from its `main` at `84ed6ea`, and KotlinBottools is not changed.",
              "hash": "f279d00af734"
            }
          },
          {
            "text": "Added a follow-up on the `git://` connection of four libraries, naming the issue each one has, and one known gap: no test compares the entries of a plugin marker's POM.",
            "state": "as-planned",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "A JDK 21 that only an earlier download provides. The build downloads no toolchain, and on the machine it was verified on, Gradle's toolchain detection finds a JDK 21 only in the Gradle user home, where an earlier build auto-provisioned it. Gradle 9.7.1 reports that use as deprecated, to fail with an error in Gradle 10 (`final-implementation.md`). A build there passes today and fails once the wrapper moves to Gradle 10, unless a JDK 21 is installed where detection finds it, as `CONTRIBUTING.md` asks; a CI runner installs one ([#5][i5]). · `componentTest`'s description leaves out the …",
              "hash": "84cb9cb1bb6c"
            }
          },
          {
            "text": "Marked the publishing plugin's follow-up on the framework's own POMs closed by #33.",
            "state": "as-planned",
            "ref": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The other follow-ups of `plan.md` section 13 are the skip of a library's test-fixtures variants (section 5), and two that this unit carries on, R-30's sentence and the plugin-test job's time (section 6).",
              "hash": "e8627ea767c0"
            }
          },
          {
            "text": "Marked the markers' follow-up closed for the address alone; the upload stayed with #36.",
            "state": "as-planned",
            "ref": "../../11-markers/consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../../11-markers/consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, and none is closed by this change. The design's dated corrections that `plan.md` section 8 schedules are written beside the sentences they correct, in sections 3, 6.2, 7.3 and 9 of `architecture.md`, with one in section 11 beside the open point that section 7.3 settled. The state boards, `docs/dashboards/`, are brought to this unit's code with its documents.",
              "hash": "a04eac9f4b85"
            }
          }
        ]
      }
    },
    {
      "id": "neighbouring-issues",
      "group": "Left for later",
      "name": "The same address in four libraries, and two other faults of the framework's publication",
      "system": "repository-build",
      "gap": {
        "kind": "bug",
        "summary": "The fault has neighbours that this fix does not reach. The publishing conventions of KotlinBottools, WebTools, MyGameTools and GeneralTools state the same `git://` connection. In this repository, a Gradle property can make an upload a release (#36), and `build-jvm-library`'s POM gives `build-base` a scope too narrow for a library's own conventions (#34).",
        "evidence": [
          "SpartanLaboratories/KotlinBottools#79, SpartanLaboratories/WebTools#122, SpartanLabsGaming/MyGameTools#157 and SpartanLaboratories/GeneralTools#40 — the libraries' connections, open on 2026-12-23",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:34` — `publishToMavenCentral()` with no arguments",
          "`build-jvm-library/build.gradle.kts:36` — `build-base` on `implementation`"
        ],
        "source": "plan.md §1",
        "link": "plan.md#1-requirements"
      },
      "options": [
        {
          "id": "own-issues",
          "name": "Left to the issue each one has",
          "verdict": "accepted",
          "summary": "Six open issues hold them: four in the libraries' repositories, two in this one.",
          "source": "plan.md §1",
          "link": "plan.md#1-requirements"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The release that an upload can make stays with #36, and the scope of `build-base` in `build-jvm-library`'s POM with #34.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Every publication of `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, the plugin markers included, states:",
              "hash": "7a55391f71fa"
            }
          },
          {
            "text": "The `git://` connection of the four libraries stays with an issue in each library's repository.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "Every publication of `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, the plugin markers included, states:",
              "hash": "7a55391f71fa"
            }
          }
        ],
        "defense": "This fix corrects the licence and SCM entries of the framework's own POMs and nothing else. Each neighbour has an open issue of its own, and the libraries' conventions are in their own repositories.",
        "steps": [],
        "tests": [],
        "risks": [
          "#34 and #36 are to land before the first release (#14) as well: a published scope cannot be changed, and a release cannot be undone."
        ],
        "source": "plan.md §1",
        "link": "plan.md#1-requirements"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Changed neither: `buildframework.publication` still calls `publishToMavenCentral()` with no arguments, which stays with #36, and `build-jvm-library` keeps `build-base` on `implementation`, which stays with #34. Both issues are open.",
            "state": "as-planned",
            "ref": "../../8-publishing-plugin/consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "../../8-publishing-plugin/consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "Ten issues were opened from this unit's work. All but the eighth are for what it found outside its own scope: the first seven are among the issues below, the ninth is in section 6 and the last in section 7. The eighth is for one of this module's own tests, and is in section 8:",
              "hash": "0a27e1566426"
            }
          },
          {
            "text": "Changed no library: the `git://` connection stays with SpartanLaboratories/KotlinBottools#79, SpartanLaboratories/WebTools#122, SpartanLabsGaming/MyGameTools#157 and SpartanLaboratories/GeneralTools#40, all open.",
            "state": "as-planned",
            "ref": "../consequences.md#6-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../consequences.md#6-follow-ups-this-unit-leaves",
              "heading": "6. Follow-ups this unit leaves",
              "paragraph": "",
              "hash": "b0a8d4989a7a"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The framework's modules have correct licence and SCM entries in their POMs from their first release on. Nothing is published yet, so no consumer is affected and no version moves. The change reaches all nine publications of the five modules at once, the three plugin markers included.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; the modules' first release is #14's"
    },
    "downstream": [
      {
        "who": "The POMs of `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, the plugin markers included",
        "kind": "artifact",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "They state an SCM connection that can be read without an account, the SCM `url` without its slash, and the licence as `Apache-2.0` with its `https` address and `repo` as `distribution`. The other entries stay. None of these artifacts has been released.",
        "link": "plan.md#1-requirements"
      },
      {
        "who": "Consumers of the framework's modules",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "Nothing is published, so nobody has a POM with the old entries. The licence tools read for the publishing plugin each map `Apache-2.0`.",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      {
        "who": "#14, the first release",
        "kind": "system",
        "system": "repository-build",
        "effect": "additive",
        "summary": "It publishes the corrected entries. They are permanent from then on, which is why this fix lands first.",
        "link": "plan.md#5-risks-and-edge-cases"
      }
    ],
    "adaptation": [
      {
        "who": "A library that uses the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to change: the publishing plugin is untouched and already writes these forms for a library.",
        "link": "plan.md#2-root-cause"
      },
      {
        "who": "KotlinBottools, WebTools, MyGameTools and GeneralTools",
        "need": "none",
        "system": null,
        "summary": "This fix asks nothing of them. Their own conventions state the same `git://` connection, which an issue in each repository corrects.",
        "link": "plan.md#1-requirements"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [],
    "source": "final-implementation.md; plan.md §1, §5",
    "link": "final-implementation.md#as-built",
    "dump": {
      "computed": {
        "base": "fe0c1e2",
        "merge": "f2e1410",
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
    "base": "fe0c1e2985430c55d510eed66e459789cec75e05",
    "updated": "2026-12-23T17:17:32Z",
    "added": [],
    "amended": [
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "tests": 27,
        "rows": [
          "scm-connection",
          "licence-entry",
          "pom-assertion"
        ],
        "stage": "regression-test",
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T17:17:32Z"
        }
      },
      {
        "class": "MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformPublicationComponentTest.kt",
        "tests": 13,
        "rows": [
          "scm-connection",
          "licence-entry",
          "pom-assertion"
        ],
        "stage": "regression-test",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-23T17:17:32Z"
        }
      }
    ],
    "relevant": [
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
          "at": "2026-12-23T17:17:32Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "acceptance-tests": {
          "gating": 2,
          "e2e": 9,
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
          "gating": 2,
          "component": 1,
          "e2e": 1
        },
        "test-harness": {
          "gating": 3,
          "component": 14,
          "integration": 6,
          "deterministic": 13,
          "nonfunctional": 10
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [],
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
