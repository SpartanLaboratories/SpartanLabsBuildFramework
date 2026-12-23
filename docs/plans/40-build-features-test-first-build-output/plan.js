/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 40,
  "slug": "40-build-features-test-first-build-output",
  "folder": "docs/plans/40-build-features-test-first-build-output",
  "kind": "issue",
  "title": "Build features test first build output",
  "issueTitle": "BuildFeaturesIntegrationTest's first build at times prints none of its scripts' lines",
  "function": "In the publishing plugin's integration set, `BuildFeaturesIntegrationTest` > `a build that does not upload to Maven Central creates neither task of the upload` failed once in ten runs: the class's first nested build ran its 16 tasks but printed none of the `… created` lines its build scripts print, so the test's premise failed. Its cause is not known, and the failure says nothing about the plugin, only that the test's observation of task creation is not reliable. The fix the issue proposes: find why the first build's configuration-time output can be missing, then make the test observe task creation in a way that cannot be lost.",
  "status": "built",
  "sized": "2026-12-20T18:48:36Z",
  "parent": null,
  "fixOf": null,
  "branch": "fix/issue-40-build-features-test-first-build-output",
  "baseline": {
    "ref": "main",
    "sha": "47d90bfd337eb1e34dcf0c88f0bc7da303ed9c6b",
    "date": "2026-12-20"
  },
  "asBuilt": {
    "sha": "87bc02887245ee62b37dff845c1598757165a072",
    "merge": "87bc02887245ee62b37dff845c1598757165a072",
    "pr": 44,
    "date": "2026-12-20",
    "at": "2026-12-20T20:44:14Z",
    "footprint": {
      "computed": {
        "base": "47d90bf",
        "merge": "87bc028",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 23,
        "add": 11565,
        "del": 241,
        "byKind": {
          "tests": {
            "files": 4,
            "add": 119,
            "del": 10
          },
          "documents": {
            "files": 6,
            "add": 507,
            "del": 1
          },
          "boards": {
            "files": 13,
            "add": 10939,
            "del": 230
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 17,
          "add": 11436,
          "del": 231,
          "kinds": {
            "documents": 498,
            "boards": 11169
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 13,
              "add": 11410,
              "del": 205,
              "kinds": {
                "documents": 498,
                "boards": 11117
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/40-build-features-test-first-build-output/",
                  "files": 6,
                  "add": 8788,
                  "del": 0,
                  "kinds": {
                    "documents": 490,
                    "boards": 8298
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/42-ci-api-docs-dokka-plugin-resolution/",
                  "files": 3,
                  "add": 2180,
                  "del": 117,
                  "kinds": {
                    "boards": 2297
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 1,
                  "add": 7,
                  "del": 1,
                  "kinds": {
                    "documents": 8
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/",
                      "files": 1,
                      "add": 7,
                      "del": 1,
                      "kinds": {
                        "documents": 8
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
              "add": 26,
              "del": 26,
              "kinds": {
                "boards": 52
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 4,
          "add": 119,
          "del": 10,
          "kinds": {
            "tests": 129
          },
          "system": "publishing-plugin",
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 4,
              "add": 119,
              "del": 10,
              "kinds": {
                "tests": 129
              },
              "system": "publishing-plugin",
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 4,
                  "add": 119,
                  "del": 10,
                  "kinds": {
                    "tests": 129
                  },
                  "system": "publishing-plugin",
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 4,
                      "add": 119,
                      "del": 10,
                      "kinds": {
                        "tests": 129
                      },
                      "system": "publishing-plugin"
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
          "path": "docs/plans/40-build-features-test-first-build-output/dashboard.html",
          "add": 6525,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/40-build-features-test-first-build-output/plan.js",
          "add": 888,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/40-build-features-test-first-build-output/plan.json",
          "add": 885,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/42-ci-api-docs-dokka-plugin-resolution/dashboard.html",
          "add": 738,
          "del": 45,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/42-ci-api-docs-dokka-plugin-resolution/plan.js",
          "add": 721,
          "del": 36,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/42-ci-api-docs-dokka-plugin-resolution/plan.json",
          "add": 721,
          "del": 36,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/40-build-features-test-first-build-output/plan.md",
          "add": 307,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 145,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 145,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 145,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/40-build-features-test-first-build-output/final-implementation.md",
          "add": 98,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/40-build-features-test-first-build-output/consequences.md",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/CreationRecordIntegrationTest.kt",
          "add": 61,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt",
          "add": 48,
          "del": 5,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 16,
          "del": 16,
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
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
          "add": 6,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
          "add": 7,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt",
          "add": 4,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 6,
          "del": 0,
          "bin": false,
          "kind": "documents",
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
          "path": "CHANGELOG.md",
          "add": 4,
          "del": 0,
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
      "slug": "publishing-plugin",
      "name": "Publishing plugin",
      "slot": 5,
      "top": "Publishing plugin",
      "status": "built",
      "board": "docs/dashboards/publishing-plugin/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-20T20:52:59Z",
    "updated": "2026-12-20T20:52:59Z",
    "detail": "Landed in PR #44.",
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
        "id": "implementation",
        "name": "Implementation",
        "state": "done",
        "rows": [
          "first-build",
          "upload-tasks-test",
          "created-lines",
          "release-test"
        ],
        "finished": "2026-12-20T19:44:30Z",
        "report": "Sample scripts of build-publishing's integration tests record each created task in a file under build/created; BuildFeaturesIntegrationTest and ReleaseIntegrationTest read the records; a new CreationRecordIntegrationTest shows a record survives a script whose standard output is lost; CONTRIBUTING and CHANGELOG updated."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-20T20:52:59Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-20T18:48:36Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-20T18:48:36Z",
          "ended": "2026-12-20T19:40:35Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-20T18:48:36Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-20T18:48:36Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-20T19:40:35Z",
          "ended": "2026-12-20T19:40:35Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-20T19:40:35Z"
          },
          "detail": "Plan accepted; the branch is confirmed next.",
          "branch": "fix/issue-40-build-features-test-first-build-output"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-20T19:40:35Z",
          "ended": "2026-12-20T19:42:40Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "branch-cut",
            "at": "2026-12-20T19:40:35Z"
          },
          "detail": "Branch `fix/issue-40-build-features-test-first-build-output` cut; implementation starts."
        }
      ],
      "qa": [
        {
          "since": "2026-12-20T19:42:40Z",
          "ended": "2026-12-20T19:50:10Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T19:44:30Z",
            "note": "implementation reported done"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "running",
              "date": "2026-12-20",
              "at": "2026-12-20T19:42:40Z",
              "findings": {}
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-20T19:50:10Z",
          "ended": "2026-12-20T20:34:25Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-20T20:32:28Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-20T19:50:10Z",
                "finished": "2026-12-20T19:56:08Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-20T19:56:08Z",
                "finished": "2026-12-20T20:02:30Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-20T20:02:30Z",
                "finished": "2026-12-20T20:03:00Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-20T20:03:00Z",
                "finished": "2026-12-20T20:26:40Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-20T20:26:40Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-20T20:26:40Z",
                "finished": "2026-12-20T20:30:03Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-20T20:30:03Z",
                "finished": "2026-12-20T20:32:28Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-20T20:34:25Z",
          "ended": "2026-12-20T20:34:55Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-20T20:34:25Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-20T20:34:55Z",
          "ended": "2026-12-20T20:52:59Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-20T20:34:55Z",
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
        "verdict": "running",
        "date": "2026-12-20",
        "at": "2026-12-20T19:42:40Z",
        "findings": {}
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
          "started": "2026-12-20T19:50:10Z",
          "finished": "2026-12-20T19:56:08Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-20T19:56:08Z",
          "finished": "2026-12-20T20:02:30Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-20T20:02:30Z",
          "finished": "2026-12-20T20:03:00Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-20T20:03:00Z",
          "finished": "2026-12-20T20:26:40Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-20T20:26:40Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-20T20:26:40Z",
          "finished": "2026-12-20T20:30:03Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-20T20:30:03Z",
          "finished": "2026-12-20T20:32:28Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-20",
      "ref": "#40",
      "note": "no research step: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "no architecture: the options from plan.md §3"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-20",
      "ref": "plan.md"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-20",
      "ref": "PR #44",
      "note": "merged as 87bc028"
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
      "label": "Branch `fix/issue-40-build-features-test-first-build-output` cut; implementation starts"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Implementation done (1 stage)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Reconcile plan current"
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
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Landed in PR #44, merge 87bc028",
      "ref": "PR #44"
    }
  ],
  "rows": [
    {
      "id": "first-build",
      "group": "Tests",
      "name": "The class's first nested build",
      "system": "publishing-plugin",
      "where": "BuildFeaturesIntegrationTest.kt, `buildThreeTimes`",
      "gap": {
        "kind": "risk",
        "summary": "Why the first build's configuration-time output can be missing is not known. In the failed run the first of the class's three builds ran its 16 tasks and printed none of the `… created` lines, neither in the TestKit output nor in the nested daemon's log; nine other runs passed, a run on a reused daemon among them, so reuse of the daemon does not explain it. The three builds share one workspace and one runner, with isolated projects on, and every nested build of the outer build shares one TestKit home with later runs.",
        "evidence": [
          "`BuildFeaturesIntegrationTest.kt:48-76` — `buildThreeTimes`: one workspace, one `NestedBuild`, three builds",
          "`BuildFeaturesIntegrationTest.kt:127-132` — the arguments, isolated projects switched on",
          "`NestedBuild.kt:28-32` — one TestKit home for every nested build of the outer build and for later runs",
          "#40 — one failure in ten runs, and the nine runs that passed"
        ],
        "source": "#40",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40"
      },
      "options": [
        {
          "id": "records",
          "name": "Observe the creation through records the scripts write",
          "verdict": "accepted",
          "summary": "A script writes a file when Gradle creates a watched task and the test reads the files, so no state of the standard output changes what the test sees.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "fresh-directory-and-cache",
          "name": "A fresh project directory and configuration cache for the first build",
          "verdict": "declined",
          "why": "The first build already runs in a fresh workspace with no cache entry, which is the state in which it loses its lines: 12 of 60 such builds did.",
          "source": "plan.md §3, §2",
          "link": "plan.md#3-fix"
        },
        {
          "id": "compile-the-scripts-first",
          "name": "A build before the first one that compiles the scripts",
          "verdict": "declined",
          "why": "It hides the fault in one class, costs a nested build and leaves the test reading output that Gradle can still lose.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "without-isolated-projects",
          "name": "Run the class's builds without isolated projects",
          "verdict": "declined",
          "why": "20 first builds without them lost no line, but the class exists to check the plugin under isolated projects.",
          "source": "plan.md §3, §2",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The class's first build is observed through files that its scripts write when Gradle creates a task, where it was observed through lines they print.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          },
          {
            "text": "The class keeps its one workspace, its three builds and its isolated-projects argument as they are.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          },
          {
            "text": "`CONTRIBUTING.md` tells a test's author to record in a file what a sample's script must show at configuration time.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          }
        ],
        "defense": "The lines are lost in Gradle's compiler of Kotlin scripts: it replaces the process's standard output while it compiles, and two compiles at once under isolated projects can leave it replaced. Of 60 measured first builds, 12 lost their printed lines and all 60 recorded both tasks in a file. Observing through the files takes the output out of the test and keeps the class checking the plugin under isolated projects, in its fresh workspace.",
        "steps": [
          {
            "id": "3.2",
            "what": "Read the first build's records into `createdByFirst` right after it, before the second build runs.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt"
            ],
            "check": "the class's tests in the integration set",
            "link": "plan.md#3-fix"
          },
          {
            "id": "3.5",
            "what": "End the list under \"The test harness\" in `CONTRIBUTING.md` with the bullet on observing a sample at configuration time.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#3-fix"
          },
          {
            "id": "3.6",
            "what": "Add the entry under `### Fixed` of `## [Unreleased]` in `CHANGELOG.md`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "integration — `BuildFeaturesIntegrationTest`, its first build read through the records"
        ],
        "risks": [
          "The fault stays Gradle's: a line a script prints under isolated projects can still be lost while the scripts compile",
          "The mechanism is read from Gradle 9.7.1 and observed on one Windows machine, not on a hosted Linux runner; the records do not depend on it",
          "Isolated projects and the configuration cache must take a file written at configuration time; a Gradle that flags the write fails the reuse test"
        ],
        "source": "plan.md §2, §3 items 2, 5 and 6, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The class's first build was observed through files its scripts write when Gradle creates a task: `buildThreeTimes` reads them into `createdByFirst` right after that build, before the second one runs.",
            "state": "as-planned"
          },
          {
            "text": "The class kept its one workspace, its three builds and its isolated-projects argument as they were.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` gained a bullet under \"The test harness\": a sample's script that a test must observe at configuration time records it in a file and does not print a line, with the reason.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "upload-tasks-test",
      "group": "Tests",
      "name": "The test that a build without an upload creates neither of its tasks",
      "system": "publishing-plugin",
      "where": "BuildFeaturesIntegrationTest.kt, `a build that does not upload to Maven Central creates neither task of the upload`",
      "gap": {
        "kind": "bug",
        "summary": "The test's premise rests on output the first build may not print. It asserts that `:<module>:publishMavenPublicationToLocalRepository created` is in the first build's output before it asserts that neither task of the upload is, so a first build whose lines are missing fails it, though the plugin created the tasks it should.",
        "evidence": [
          "`BuildFeaturesIntegrationTest.kt:98-106` — the premise at `:101`, the two absences at `:102-104`"
        ],
        "source": "#40",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40"
      },
      "options": [
        {
          "id": "records-of-the-first-build",
          "name": "Assert on the records read right after the first build",
          "verdict": "accepted",
          "summary": "The records of the first build are read before the second build runs; the premise and the two absences are as before.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "records-of-all-builds",
          "name": "Assert on the records once all three builds ran",
          "verdict": "declined",
          "why": "The third build configures again and may create tasks of its own, and the test states something of the first build alone.",
          "source": "plan.md §3, §5",
          "link": "plan.md#3-fix"
        },
        {
          "id": "drop-the-premise",
          "name": "Keep reading the output and drop the premise that the task's line is there",
          "verdict": "declined",
          "why": "A build whose output is lost would then pass the two absences without having observed anything.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The test asserts on the tasks the first build recorded, read right after that build and before the second one runs.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          },
          {
            "text": "The test keeps its premise and its two absences: the library's publish task is recorded in each module, and neither task of the upload is.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          },
          {
            "text": "A failure shows the recorded tasks beside the first build's output.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          }
        ],
        "defense": "The test states something of the first build alone, so it reads that build's records before a later build can add its own. Keeping the premise means a build that recorded nothing cannot pass the two absences, and the failure message shows the records beside the output.",
        "steps": [
          {
            "id": "3.2",
            "what": "Assert the premise and the two absences on `createdByFirst`, the failure message showing the records beside the first build's output.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt"
            ],
            "check": "the test in the integration set",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "integration — `BuildFeaturesIntegrationTest` > `a build that does not upload to Maven Central creates neither task of the upload`, on the records"
        ],
        "risks": [
          "A record is a configuration-time write: a build restored from the configuration cache writes none, so the records are read right after the first build, the only build the test states anything about"
        ],
        "source": "plan.md §3 item 2, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The test asserted on `createdByFirst`, the tasks the first build recorded, read right after that build and before the second one.",
            "state": "as-planned"
          },
          {
            "text": "The test kept its premise and its two absences: each module's publish task to `local` is recorded, and neither task of the upload is.",
            "state": "as-planned"
          },
          {
            "text": "A failure shows the recorded tasks beside the first build's output.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "created-lines",
      "group": "Tests",
      "name": "The sample scripts' lines that report a task's creation",
      "system": "publishing-plugin",
      "where": "LibrarySamples.kt, `CREATED`",
      "gap": {
        "kind": "debt",
        "summary": "A sample library reports a task's creation only by a line on standard output. `CREATED` prints `<path> created` from `tasks.configureEach` when Gradle creates one of three tasks, and leaves nothing a test could read once that output is lost.",
        "evidence": [
          "`LibrarySamples.kt:38-51` — `CREATED` and its KDoc"
        ],
        "source": "#40",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40"
      },
      "options": [
        {
          "id": "file-per-task",
          "name": "One file for each created task",
          "verdict": "accepted",
          "summary": "A file named for the task's path holds the path, in the build's `build/created` directory.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "one-shared-file",
          "name": "One file that every script appends to",
          "verdict": "declined",
          "why": "Under isolated projects the scripts of two modules run at once, and appends from two threads to one file can interleave.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "print-and-record",
          "name": "Print the line as well as recording the task",
          "verdict": "declined",
          "why": "The line can be lost, and a printed line beside the records would stay a second observation that a test might read.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CREATED` writes one file for each task it watches, named for the task's path, in the build's `build/created` directory, and prints nothing.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          },
          {
            "text": "`LibrarySamples.createdTasks` reads the records of a workspace and returns the paths of the tasks Gradle created.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          },
          {
            "text": "A new integration test shows that the records are complete in a build whose script has lost its own standard output.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set, package, path: integration, `com.spartanlabs.testing.integration.build.publishing`, `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/CreationRecordIntegrationTest.kt`, one class, one test, one nested build of one library. The script sends its own standard output nowhere before the hook runs, which is where Gradle's compiler can leave it in a build that loses its lines:",
              "hash": "12b9925d86c0"
            }
          }
        ],
        "defense": "A file per task cannot interleave when the scripts of two modules run at once, and printing nothing leaves no second observation a test could read and lose. The new test puts a build in the state in which the first build loses its lines, its script's standard output sent nowhere, and reads the task from the records.",
        "steps": [
          {
            "id": "3.1",
            "what": "Make `CREATED` record each watched task in a file, with its KDoc saying why, and add `createdTasks` and the private `RECORDS`.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt"
            ],
            "check": "the integration tests that read the records",
            "link": "plan.md#3-fix"
          },
          {
            "id": "4",
            "what": "Add `CreationRecordIntegrationTest`: one nested build of one library whose script sends its own standard output nowhere before the records are written.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/CreationRecordIntegrationTest.kt"
            ],
            "check": "fails against the printed line, passes on the records",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "integration — `CreationRecordIntegrationTest`, new: the task recorded though the script's standard output is lost"
        ],
        "risks": [
          "A task's path holds `:`, which a Windows file name cannot, so the record's name replaces it with `_` and its content holds the path",
          "A test cannot make two of Gradle's script compiles overlap, so the regression test does not reproduce the loss itself; the measured series cover it"
        ],
        "source": "plan.md §3 item 1, §4, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`CREATED` wrote one file for each task it watches, named for the task's path, under `build/created` of the build's settings directory, and printed nothing; its KDoc says why.",
            "state": "as-planned"
          },
          {
            "text": "`LibrarySamples.createdTasks` read a workspace's records and returned the paths of the tasks Gradle created, none where no record was written.",
            "state": "as-planned"
          },
          {
            "text": "The new `CreationRecordIntegrationTest` ran one nested build of one library whose script sends its own standard output nowhere before the records are written, and found the printed line missing and the task recorded.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "release-test",
      "group": "Tests",
      "name": "`ReleaseIntegrationTest`'s observation of the same lines",
      "system": "publishing-plugin",
      "where": "ReleaseIntegrationTest.kt, `an upload without its release does not create the task of the release`",
      "gap": {
        "kind": "risk",
        "summary": "A second test observes task creation the same way. It reads `:prepareMavenCentralPublishing created` from the output of a build with isolated projects on, its library's script carrying the same `CREATED` lines.",
        "evidence": [
          "`ReleaseIntegrationTest.kt:249-253` — the premise at `:251`, the absence at `:252`",
          "`ReleaseIntegrationTest.kt:275-276` — `ONE_LIBRARY`, its script with `CREATED`"
        ],
        "source": "#40",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40"
      },
      "options": [
        {
          "id": "read-the-records",
          "name": "Read the records of the one-library workspace",
          "verdict": "accepted",
          "summary": "The test reads `createdTasks` of the workspace in which its build ran.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        },
        {
          "id": "keep-the-printing-sample",
          "name": "Keep a printing variant of the sample for this test",
          "verdict": "declined",
          "why": "It would leave two samples for one observation; the build of one library is not exposed today, but nothing in the sample keeps it so.",
          "source": "plan.md §3",
          "link": "plan.md#3-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The test reads the records of the one-library workspace in place of the lines of the build's output.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          },
          {
            "text": "The printed task-graph lines of the other samples in the class stay as they are.",
            "ref": "plan.md#3-fix",
            "excerpt": {
              "ref": "plan.md#3-fix",
              "heading": "3. Fix",
              "paragraph": "`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`. The imports gain `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why; `createdTasks` and the private `RECORDS` follow it:",
              "hash": "3b5eca61e5fa"
            }
          }
        ],
        "defense": "The test reads the same kind of line from the same script text as the first build's, so it takes the same records. The task-graph lines of the class's other samples are printed by builds without isolated projects, whose scripts compile one after the other, and stay as they are.",
        "steps": [
          {
            "id": "3.3",
            "what": "Read `createdTasks` of the one-library workspace in the test, and reword the comment on `ONE_LIBRARY` to say the library records the tasks' creation.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt"
            ],
            "check": "the test in the integration set",
            "link": "plan.md#3-fix"
          }
        ],
        "tests": [
          "integration — `ReleaseIntegrationTest` > `an upload without its release does not create the task of the release`, on the records"
        ],
        "risks": [
          "The other printed lines stay: none is read where two scripts compile at once, and a line seen to be lost is recorded the same way"
        ],
        "source": "plan.md §3 item 3",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The test of an upload without its release read the records of the one-library workspace in place of the lines of the build's output, and the comment on `ONE_LIBRARY` says the library records the tasks' creation.",
            "state": "as-planned"
          },
          {
            "text": "The printed task-graph lines of the class's other samples stayed as they were.",
            "state": "as-planned"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "No published artifact changes and no version moves. The publishing plugin's integration set reads the tasks a sample build creates from files the sample's scripts write, where it read lines they printed, and has 31 tests where it had 30. The plugin, the test harness, the other modules, `ci.yml` and the TestKit settings are as they were.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "a `test:` change: no module's output differs, so no version moves"
    },
    "none": null,
    "downstream": [
      {
        "who": "The publishing plugin's integration set",
        "kind": "system",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "`BuildFeaturesIntegrationTest` and `ReleaseIntegrationTest` read the records in place of printed lines, and `CreationRecordIntegrationTest` is new; no other class of the set uses a member that changes.",
        "link": "consequences.md#1-what-the-change-touches"
      },
      {
        "who": "The `Plugin tests (TestKit)` job",
        "kind": "system",
        "system": null,
        "effect": "behaviour",
        "summary": "The two tests no longer fail when a first build's printed lines are lost; `ci.yml` is unchanged. A run on `main` after the change is the first evidence of it.",
        "link": "consequences.md#1-what-the-change-touches"
      }
    ],
    "adaptation": [
      {
        "who": "Authors of the module's tests",
        "need": "optional",
        "system": "publishing-plugin",
        "summary": "A sample's script that a test must observe at configuration time records it in a file, as `CONTRIBUTING.md` now says; the printed lines other tests read stay as they are.",
        "link": "consequences.md#1-what-the-change-touches"
      },
      {
        "who": "Contributors and consumers",
        "need": "none",
        "system": null,
        "summary": "Nothing else to adopt: no published artifact, plugin, command or build step changes.",
        "link": "consequences.md#1-what-the-change-touches"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md",
    "dump": {
      "computed": {
        "base": "47d90bf",
        "merge": "87bc028",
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
            "lines": 43,
            "classes": 7,
            "members": 22
          },
          "after": {
            "lines": 43,
            "classes": 7,
            "members": 22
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
    "updated": "2026-12-20T19:44:30Z",
    "added": [
      {
        "class": "CreationRecordIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/CreationRecordIntegrationTest.kt",
        "tests": 1,
        "stage": "implementation",
        "rows": [
          "created-lines"
        ]
      }
    ],
    "amended": [
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
        "tests": 4,
        "stage": "implementation",
        "rows": [
          "first-build",
          "upload-tasks-test"
        ]
      },
      {
        "class": "ReleaseIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt",
        "tests": 11,
        "stage": "implementation",
        "rows": [
          "release-test"
        ]
      }
    ],
    "relevant": []
  },
  "roadmap": null,
  "followUps": [],
  "documents": [],
  "notes": {},
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "publishing-plugin": "../../dashboards/publishing-plugin/index.html"
    }
  }
}
);
