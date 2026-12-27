/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 73,
  "slug": "73-java-floor-versioned-classes",
  "folder": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes",
  "kind": "issue",
  "title": "Java floor versioned classes",
  "issueTitle": "verifyJavaFloor skips versioned classes that the floor's own Java release loads",
  "function": "The check `verifyJavaFloor` of the publishing plugin fails a library whose classes, or those of its runtime classpath, are for a newer Java than its floor. A multi-release jar also carries classes for newer Java releases, each in a folder `META-INF/versions/<release>/`, and the check leaves all of those out. That is right only for a release above the floor: a runtime of the floor's own release loads the ones up to its release. So a versioned class compiled for a newer Java than its folder names passes the check and then fails to load on the floor. The fix the issue proposes: leave out only the folders above the floor and hold every other versioned class to it, one in a folder whose name is no number among them, with tests around the floor and the documentation of the scan and the task corrected. The roadmap after 1.0.0 (#65) plans it for the first fix release, with #63 and #37, and release 1.0.1 waits until all three have landed.",
  "status": "built",
  "sized": "2026-12-26T19:49:12Z",
  "parent": null,
  "fixOf": {
    "issue": 9,
    "title": "The published-output checks",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-73-java-floor-versioned-classes",
  "baseline": {
    "ref": "main",
    "sha": "1972e019ceb0a37e3b582d6587bd07a8c3b44e57",
    "date": "2026-12-26"
  },
  "asBuilt": {
    "sha": "f72c54bfee86afa13f7ba7107837e19a7f6c9bd8",
    "merge": "f72c54bfee86afa13f7ba7107837e19a7f6c9bd8",
    "pr": 88,
    "date": "2026-12-27",
    "at": "2026-12-27T00:55:30Z",
    "commits": [
      {
        "sha": "35f98e5",
        "at": "2026-12-26T20:00:55Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "1972e01",
        "merge": "f72c54b",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 30,
        "add": 20941,
        "del": 2939,
        "byKind": {
          "code": {
            "files": 2,
            "add": 51,
            "del": 20
          },
          "tests": {
            "files": 2,
            "add": 87,
            "del": 11
          },
          "documents": {
            "files": 5,
            "add": 263,
            "del": 2
          },
          "boards": {
            "files": 21,
            "add": 20540,
            "del": 2906
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 24,
          "add": 20797,
          "del": 2906,
          "kinds": {
            "documents": 257,
            "boards": 23446
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 15,
              "add": 20611,
              "del": 2820,
              "kinds": {
                "documents": 257,
                "boards": 23174
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 9,
                  "add": 14554,
                  "del": 588,
                  "kinds": {
                    "documents": 257,
                    "boards": 14885
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/",
                      "files": 9,
                      "add": 14554,
                      "del": 588,
                      "kinds": {
                        "documents": 257,
                        "boards": 14885
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/23-self-hosting/",
                  "files": 3,
                  "add": 5265,
                  "del": 2067,
                  "kinds": {
                    "boards": 7332
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 9,
              "add": 186,
              "del": 86,
              "kinds": {
                "boards": 272
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/published-output-checks/",
                  "files": 4,
                  "add": 104,
                  "del": 46,
                  "kinds": {
                    "boards": 150
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 4,
          "add": 138,
          "del": 31,
          "kinds": {
            "code": 71,
            "tests": 98
          },
          "system": "published-output-checks",
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 4,
              "add": 138,
              "del": 31,
              "kinds": {
                "code": 71,
                "tests": 98
              },
              "system": "published-output-checks",
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 2,
                  "add": 87,
                  "del": 11,
                  "kinds": {
                    "tests": 98
                  },
                  "system": "published-output-checks",
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 2,
                      "add": 87,
                      "del": 11,
                      "kinds": {
                        "tests": 98
                      },
                      "system": "published-output-checks"
                    }
                  ]
                },
                {
                  "path": "build-publishing/src/main/",
                  "files": 2,
                  "add": 51,
                  "del": 20,
                  "kinds": {
                    "code": 71
                  },
                  "system": "published-output-checks",
                  "children": [
                    {
                      "path": "build-publishing/src/main/kotlin/",
                      "files": 2,
                      "add": 51,
                      "del": 20,
                      "kinds": {
                        "code": 71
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
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/dashboard.html",
          "add": 7436,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/dashboard.html",
          "add": 1755,
          "del": 689,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/plan.js",
          "add": 1755,
          "del": 689,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/plan.json",
          "add": 1755,
          "del": 689,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/plan.js",
          "add": 1728,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/plan.json",
          "add": 1725,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/dashboard.html",
          "add": 1136,
          "del": 196,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/plan.js",
          "add": 1136,
          "del": 196,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/plan.json",
          "add": 1136,
          "del": 196,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 264,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 264,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 264,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/plan.md",
          "add": 130,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/final-implementation.md",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt",
          "add": 67,
          "del": 8,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/published-output-checks/index.html",
          "add": 52,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 41,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/content.json",
          "add": 43,
          "del": 14,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt",
          "add": 42,
          "del": 12,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 30,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt",
          "add": 20,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md",
          "add": 21,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt",
          "add": 9,
          "del": 8,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/published-output-checks/state.json",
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
          "path": "docs/dashboards/systems.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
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
          "path": "docs/dashboards/published-output-checks/workspace.dsl",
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
    "since": "2026-12-27T01:00:04Z",
    "updated": "2026-12-27T01:00:04Z",
    "detail": "Landed in PR #88.",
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
          "versioned-classes",
          "unnumbered-folder",
          "scan-tests",
          "kdoc"
        ],
        "started": "2026-12-26T20:01:05Z",
        "finished": "2026-12-26T22:54:44Z",
        "report": "The Java-floor check leaves out a versioned class only where its folder is a release above the floor. Without the fix four tests fail as the root cause says; with it they pass, and so do the module's whole check, the Java-floor integration tests and the end-to-end tests of the library conventions and the README's scripts."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-27T01:00:04Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T19:49:12Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T19:49:12Z",
          "ended": "2026-12-26T20:00:58Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-26T19:49:12Z"
          },
          "detail": "A bug fix in the Java-floor check: it leaves out versioned classes that a runtime of the floor's own release loads.",
          "plan": {
            "state": "writing",
            "since": "2026-12-26T19:49:12Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T20:00:58Z",
          "ended": "2026-12-26T20:01:05Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T20:00:58Z"
          },
          "detail": "A class under META-INF/versions/ is left out of the Java-floor check only where its folder is a release above the floor; every other one is held to the floor.",
          "branch": "fix/issue-73-java-floor-versioned-classes"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T20:01:05Z",
          "ended": "2026-12-26T22:55:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T22:54:44Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "The Java-floor check leaves out a versioned class only where its folder is a release above the floor. Without the fix four tests fail as the root cause says; with it they pass, and so do the module's whole check, the Java-floor integration tests and the end-to-end tests of the library conventions and the README's scripts.",
          "stages": [
            {
              "id": "fix",
              "name": "The regression tests, then the fix",
              "state": "done",
              "rows": [
                "versioned-classes",
                "unnumbered-folder",
                "scan-tests",
                "kdoc"
              ],
              "started": "2026-12-26T20:01:05Z",
              "finished": "2026-12-26T22:54:44Z",
              "report": "The Java-floor check leaves out a versioned class only where its folder is a release above the floor. Without the fix four tests fail as the root cause says; with it they pass, and so do the module's whole check, the Java-floor integration tests and the end-to-end tests of the library conventions and the README's scripts."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T22:55:10Z",
          "ended": "2026-12-27T00:07:00Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T22:55:10Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T00:07:00Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "Changes requested on 1 finding, on the tests, not a minor one; none on the code. It touches one Row, the tests of versioned classes around the floor. No test had a versioned folder whose number is the largest an `Int` holds, 2147483647, the case for which the plan compares releases and not class-file versions. A scan that compared the class-file versions would get that folder wrong, and every test would still pass. The run reports that all 389 tests of the two modules the change touches passed, the 53 of the six test classes it names among them. The Correction adds the case, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-27T00:07:36Z",
          "ended": "2026-12-27T00:08:48Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T00:07:36Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-27",
              "at": "2026-12-27T00:08:48Z",
              "findings": {
                "documentation": 0,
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
          "since": "2026-12-27T00:07:00Z",
          "ended": "2026-12-27T00:07:36Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T00:07:36Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The jar of the versioned-class test holds a folder numbered 2147483647 too, left out as a release above the floor. The test fails when class-file versions are compared instead of releases, and passes on the code as it is.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-27T00:07:36Z",
                "report": "The jar of the versioned-class test holds a folder numbered 2147483647 too, left out as a release above the floor. The test fails when class-file versions are compared instead of releases, and passes on the code as it is."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-27T00:07:36Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T00:07:00Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "Changes requested on 1 finding, on the tests, not a minor one; none on the code. It touches one Row, the tests of versioned classes around the floor. No test had a versioned folder whose number is the largest an `Int` holds, 2147483647, the case for which the plan compares releases and not class-file versions. A scan that compared the class-file versions would get that folder wrong, and every test would still pass. The run reports that all 389 tests of the two modules the change touches passed, the 53 of the six test classes it names among them. The Correction adds the case, then comes Quality Review 2."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-27T00:08:48Z",
          "ended": "2026-12-27T00:44:29Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-27T00:42:38Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-27T00:08:48Z",
                "finished": "2026-12-27T00:13:53Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-27T00:13:53Z",
                "finished": "2026-12-27T00:20:46Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-27T00:20:46Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-27T00:20:46Z",
                "finished": "2026-12-27T00:30:31Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-27T00:30:31Z",
                "finished": "2026-12-27T00:32:21Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-27T00:33:17Z",
                "finished": "2026-12-27T00:39:42Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-27T00:39:42Z",
                "finished": "2026-12-27T00:42:38Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-27T00:44:29Z",
          "ended": "2026-12-27T00:45:12Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-27T00:44:29Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-27T00:45:12Z",
          "ended": "2026-12-27T01:00:04Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-27T00:45:12Z",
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
        "date": "2026-12-27",
        "at": "2026-12-27T00:07:00Z",
        "findings": {
          "documentation": 0,
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "remediation",
        "note": "Changes requested on 1 finding, on the tests, not a minor one; none on the code. It touches one Row, the tests of versioned classes around the floor. No test had a versioned folder whose number is the largest an `Int` holds, 2147483647, the case for which the plan compares releases and not class-file versions. A scan that compared the class-file versions would get that folder wrong, and every test would still pass. The run reports that all 389 tests of the two modules the change touches passed, the 53 of the six test classes it names among them. The Correction adds the case, then comes Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-27",
        "at": "2026-12-27T00:08:48Z",
        "findings": {
          "documentation": 0,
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
          "started": "2026-12-27T00:08:48Z",
          "finished": "2026-12-27T00:13:53Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-27T00:13:53Z",
          "finished": "2026-12-27T00:20:46Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-27T00:20:46Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-27T00:20:46Z",
          "finished": "2026-12-27T00:30:31Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-27T00:30:31Z",
          "finished": "2026-12-27T00:32:21Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-27T00:33:17Z",
          "finished": "2026-12-27T00:39:42Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-27T00:39:42Z",
          "finished": "2026-12-27T00:42:38Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-26",
      "ref": "#73",
      "note": "no research step: the gaps from the issue, the code at the baseline and the plan that built the check (#9)"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "no architecture step: the options from plan.md §1 to §6"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "a versioned class is left out only where its folder is a release above the floor"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-27",
      "ref": "PR #88",
      "note": "merged as f72c54b"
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
      "label": "Branch `fix/issue-73-java-floor-versioned-classes` cut; implementation starts at fix"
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
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Landed in PR #88, merge f72c54b",
      "ref": "PR #88"
    }
  ],
  "rows": [
    {
      "id": "versioned-classes",
      "group": "Code",
      "name": "Versioned classes that the floor's own release loads",
      "system": "published-output-checks",
      "where": "`build-publishing`, `JavaFloorScan`",
      "gap": {
        "kind": "bug",
        "summary": "The check passes over a versioned class that a runtime of the floor loads. The scan leaves out every class under `META-INF/versions/` and never reads which release its folder names. With a floor of 17, a class in the folder of release 11 that was compiled for Java 22 passes, and on Java 17 it fails to load with `UnsupportedClassVersionError`. The module's own jars and its runtime classpath go through the same scan, so both are affected. It takes a wrongly built jar: a class compiled for a newer release than its folder names.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:138-139` — `isCheckedClass` drops every class whose path starts with `META-INF/versions/`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:144` and `:154` — the jar's scan and the folder's both ask it",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:90` — the scan is given the highest major version, not the floor's release",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt:112` and `:118` — the module's jars and the runtime classpath, each through that scan",
          "#73 — read from the code here, not run"
        ],
        "source": "#73",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73"
      },
      "options": [
        {
          "id": "above-the-floor-alone",
          "name": "Leave out only the folders above the floor",
          "verdict": "accepted",
          "signature": "isCheckedClass(entryName: String, maxMajor: Int): Boolean",
          "summary": "The scan reads the release a class's folder names and leaves the class out where that release is above the floor. Every other class is held to the floor, as one at the root is.",
          "link": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
          "source": "plan.md §1, §3"
        },
        {
          "id": "every-folder",
          "name": "Go on leaving out every versions folder",
          "verdict": "declined",
          "summary": "Today's rule, which came unchanged with the scan from KotlinBottools' build logic.",
          "why": "Its reason, that only a runtime of that release or a newer one loads such a class, holds only above the floor. A runtime of the floor's release reads the folders up to its own.",
          "link": "plan.md#2-root-cause",
          "source": "plan.md §2"
        },
        {
          "id": "floor-as-a-parameter",
          "name": "Give the scan the floor's release as well",
          "verdict": "declined",
          "summary": "One of the two ways the issue names for the scan to learn the floor; the other is to derive it.",
          "why": "The floor follows from the highest major version the scan is given already. Deriving it changes no caller, and the two values cannot disagree.",
          "link": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
          "source": "plan.md §3; #73"
        },
        {
          "id": "compare-majors",
          "name": "Compare the folder's major version with the highest allowed",
          "verdict": "declined",
          "summary": "The folder's release is turned into a class-file major version first.",
          "why": "A folder such as `2147483647` would overflow. Comparing the two releases does not.",
          "link": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor; every other class is held to the floor, as one at the root is.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor. Every other class is held to the floor, as a class at the root is. · A folder there names a release where its name is a number as the [JAR specification][jar] writes one, `[1-9][0-9]*`, that fits an `Int`. A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor. · One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, with or without `Multi-Release: true`: no manifest is read. · Each class file checked is …",
              "hash": "174ec58695b0"
            }
          },
          {
            "text": "One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, and no manifest is read.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor. Every other class is held to the floor, as a class at the root is. · A folder there names a release where its name is a number as the [JAR specification][jar] writes one, `[1-9][0-9]*`, that fits an `Int`. A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor. · One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, with or without `Multi-Release: true`: no manifest is read. · Each class file checked is …",
              "hash": "174ec58695b0"
            }
          },
          {
            "text": "The scan derives the floor's release from the highest major version it is given, so no caller changes.",
            "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
            "label": "§3, JavaFloorScan.kt",
            "excerpt": {
              "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
              "heading": "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt`",
              "paragraph": "`private fun versionedRelease(entryName: String): Int?` gives the release of the folder under `META-INF/versions/` that holds the entry, and `null` for an entry outside it, straight under it, or in a folder whose name is no release. The folder's name is the path's part after `MULTI_RELEASE_PREFIX` up to the next `/`; it must match `[1-9][0-9]*` and give an `Int` by `toIntOrNull()`. · `isCheckedClass(entryName: String, maxMajor: Int): Boolean` is true for a name that ends in `.class` whose `versionedRelease` is `null` or no greater than the floor's release, `maxMajor - MAJOR_OFFSET`. The two …",
              "hash": "0075066c36be"
            }
          },
          {
            "text": "Each class file checked is counted, each copy of a versioned class for itself, and a class left out is in no count.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor. Every other class is held to the floor, as a class at the root is. · A folder there names a release where its name is a number as the [JAR specification][jar] writes one, `[1-9][0-9]*`, that fits an `Int`. A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor. · One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, with or without `Multi-Release: true`: no manifest is read. · Each class file checked is …",
              "hash": "174ec58695b0"
            }
          },
          {
            "text": "A finding names the entry and reads as today.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor. Every other class is held to the floor, as a class at the root is. · A folder there names a release where its name is a number as the [JAR specification][jar] writes one, `[1-9][0-9]*`, that fits an `Int`. A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor. · One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, with or without `Multi-Release: true`: no manifest is read. · Each class file checked is …",
              "hash": "174ec58695b0"
            }
          }
        ],
        "defense": "A bug fix in one rule of one scan. A runtime of the floor's release loads the versioned classes up to its own release, so they have to hold to the floor like the rest. A class in a folder above the floor is loaded by a newer runtime alone, which is why it stays out.",
        "steps": [
          {
            "id": "rule",
            "what": "Read the release of the folder that holds an entry, and let the scan's one test of a path leave out only a release above the floor; the jar's scan and the folder's both pass it their highest major version.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt"
            ],
            "check": "the new deterministic test with folders 11, 17 and 18, which fails before the fix and passes after it",
            "link": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt"
          }
        ],
        "tests": [
          "deterministic — `JavaFloorScanDeterministicTest`, one new test: folders below, at and just above the floor, in a jar",
          "component — `JavaFloorScanComponentTest`, one new case: the multi-release jar of the issue"
        ],
        "risks": [
          "A build that passed can now fail, where its jar or a dependency's holds a class too new for the floor in a folder at or below it.",
          "Every copy at or below the floor is held, also one that a newer folder hides from every release from the floor up.",
          "A too-new class in such a folder fails the check also where no runtime would load it: in a jar without `Multi-Release: true`, or in a folder on the classpath."
        ],
        "source": "plan.md §1, §2, §3, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt"
        ],
        "commits": [
          "5f201a1"
        ],
        "statements": [
          {
            "text": "The scan leaves out a class under `META-INF/versions/N/` only where `N` is a release above the floor. Every other class is held to the floor. Without the fix, the tests with a too-new class in a folder at or below the floor failed: the scan had left the class out.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-regression-tests-without-the-fix",
            "excerpt": {
              "ref": "final-implementation.md#the-regression-tests-without-the-fix",
              "heading": "The regression tests without the fix",
              "paragraph": "`./gradlew :build-publishing:deterministicTest --tests \"*JavaFloorScan*\" :build-publishing:componentTest --tests \"*JavaFloorScan*\" --continue`, with the new tests and the source as it was: 3 of the 12 tests of `JavaFloorScanDeterministicTest` and 1 of the 6 of `JavaFloorScanComponentTest` failed. Each scan left the versioned classes out, as section 2 says.",
              "hash": "b6a7d0ebda17"
            }
          },
          {
            "text": "The scan of a jar and the scan of a folder ask the same test of a path, for the module's jars and the runtime classpath alike. No manifest is read.",
            "state": "as-planned"
          },
          {
            "text": "`isCheckedClass` takes the highest major version and derives the floor's release from it. `classFiles` kept its signature, so no caller changed. The two releases are compared, not their class-file versions, and a comment there says why.",
            "state": "as-planned"
          },
          {
            "text": "Each class checked is counted, each copy of a versioned class for itself, and one left out is in no count. The jar with folders 11, 17, 18 and 2147483647 gives three classes at a floor of 17.",
            "state": "as-planned"
          },
          {
            "text": "A finding names the entry in the words it had before, such as `lib.jar!META-INF/versions/11/a/A.class`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "unnumbered-folder",
      "group": "Code",
      "name": "A versions folder whose name is no number",
      "system": "published-output-checks",
      "where": "`build-publishing`, `JavaFloorScan`",
      "gap": {
        "kind": "bug",
        "summary": "A class in a versions folder that names no release is skipped without a word. The scan looks at the start of the path alone, so a folder with any other name under `META-INF/versions/` is left out like one with a release. The issue asks for such a class to be checked.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:50` — the prefix, with no release after it",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:138-139` — the one test of a class's path"
        ],
        "source": "#73",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73"
      },
      "options": [
        {
          "id": "hold-to-the-floor",
          "name": "Hold a class in a folder that names no release to the floor",
          "verdict": "accepted",
          "signature": "versionedRelease(entryName: String): Int?",
          "summary": "A folder names a release only where its name is a number as the JAR specification writes one and fits an `Int`. A class in any other folder, or straight under `META-INF/versions/`, is checked.",
          "link": "plan.md#1-requirements",
          "source": "plan.md §1, §3"
        },
        {
          "id": "skip-it",
          "name": "Go on skipping it",
          "verdict": "declined",
          "summary": "Today's rule looks at the start of the path alone.",
          "why": "The class is then neither counted nor read, and nothing says so. No release above the floor is named that would be a reason to leave it out.",
          "link": "plan.md#2-root-cause",
          "source": "plan.md §2; #73"
        },
        {
          "id": "any-number",
          "name": "Read any name that parses as a number",
          "verdict": "declined",
          "summary": "Names such as `022` and `+22` would count as release 22.",
          "why": "They would be above the floor and left out, though the JAR specification writes no release that way.",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §1, §4"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A folder names a release where its name is a number with no sign and no leading zero that fits an `Int`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor. Every other class is held to the floor, as a class at the root is. · A folder there names a release where its name is a number as the [JAR specification][jar] writes one, `[1-9][0-9]*`, that fits an `Int`. A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor. · One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, with or without `Multi-Release: true`: no manifest is read. · Each class file checked is …",
              "hash": "174ec58695b0"
            }
          },
          {
            "text": "A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor. Every other class is held to the floor, as a class at the root is. · A folder there names a release where its name is a number as the [JAR specification][jar] writes one, `[1-9][0-9]*`, that fits an `Int`. A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor. · One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, with or without `Multi-Release: true`: no manifest is read. · Each class file checked is …",
              "hash": "174ec58695b0"
            }
          }
        ],
        "defense": "The issue asks for such a class to be checked rather than skipped. Only a folder that names a release above the floor gives a reason to leave a class out, so every other name falls to the check.",
        "steps": [
          {
            "id": "release",
            "what": "Give no release for an entry outside the versions folder, straight under it, or in a folder whose name is none, and hold each of those to the floor.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt"
            ],
            "check": "the new deterministic test with five such classes and five findings",
            "link": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt"
          }
        ],
        "tests": [
          "deterministic — `JavaFloorScanDeterministicTest`, one new test: a class straight under the versions folder and one in each of `abc`, `022`, `+22` and `99999999999`"
        ],
        "risks": [
          "A `module-info.class` or any other class outside a release folder that is too new for the floor now fails a build that passed."
        ],
        "source": "plan.md §1, §3, §4, §5",
        "link": "plan.md#1-requirements"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt"
        ],
        "commits": [
          "5f201a1"
        ],
        "statements": [
          {
            "text": "`versionedRelease` gives a release only for a folder whose name is a number with no sign and no leading zero that fits an `Int`. It was made a private function of the file, not of the scan's object.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`versionedRelease` is a private function of the file, not of `JavaFloorScan` (section 3, which names the file and not the holder). Inside the object it would be the twelfth function, and detekt's `TooManyFunctions` allows eleven. `MULTI_RELEASE_PREFIX`, which it alone reads, stands beside it at file level. The signature and the behaviour are the plan's. · The jar of `in a jar a versioned class is held to the floor unless its folder is above it` has one entry more (section 4): `META-INF/versions/2147483647/a/A.class` at major 66, which both scans leave out, so the expected values are the …",
              "hash": "2f913358b941"
            }
          },
          {
            "text": "A class in a folder of any other name, or straight under `META-INF/versions/`, is held to the floor. The test's five such classes give five findings.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`versionedRelease` is a private function of the file `JavaFloorScan.kt`, not of the object `JavaFloorScan`. The constant `MULTI_RELEASE_PREFIX`, which it alone reads, moved beside it. Its signature and behaviour are the plan's.",
            "why": "The plan's section 3 names the file and not the holder. Inside the object it is the twelfth function, and the static analysis allows eleven, so the module's check failed.",
            "when": "Implementation",
            "ref": "5f201a1",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "scan-tests",
      "group": "Tests",
      "name": "Tests of versioned classes around the floor",
      "system": "published-output-checks",
      "where": "`build-publishing`, the tests of the Java-floor scan",
      "gap": {
        "kind": "missing",
        "summary": "No test has a versions folder at the floor or below it. The two tests that hold a versioned class put it in the folder of release 22 with a floor of 17, where leaving it out is right. A folder just above the floor and one whose name is no number have no test either.",
        "evidence": [
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt:83-98` — the jar, with folder 22",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt:101-109` — the folder of classes, with folder 22",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt:54-62` — a jar as the JDK writes one, with no versioned class"
        ],
        "source": "#73",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73"
      },
      "options": [
        {
          "id": "on-the-scan",
          "name": "Test the scan, with written headers and with a jar the JDK writes",
          "verdict": "accepted",
          "summary": "Two new deterministic tests, the two tests with folder 22 made to say what they hold, and the issue's own case as a component test.",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        },
        {
          "id": "on-the-task",
          "name": "Add a test of the task or a nested build",
          "verdict": "declined",
          "summary": "The rule would be tested through `verifyJavaFloor` as well.",
          "why": "The task only hands the floor's major version to the scan, so the scan's tests hold the whole rule. The nested builds and acceptance tests that exist are run again.",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One deterministic test holds a jar with folders 11, 17 and 18 to a floor of 17: three classes counted and a finding for each of the first two, where today one class is counted and nothing is found.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: deterministic, `com.spartanlabs.testing.deterministic.build.publishing`, in `build-publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt`. · Test: `in a jar a versioned class is held to the floor unless its folder is above it`. `lib.jar` holds `a/A.class` at major 55 and, at major 66, `META-INF/versions/<n>/a/A.class` for 11, 17 and 18, in this order:",
              "hash": "0ebefc98a092"
            }
          },
          {
            "text": "With a floor of 11 the same jar gives two classes and the finding of folder 11 alone.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: deterministic, `com.spartanlabs.testing.deterministic.build.publishing`, in `build-publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt`. · Test: `in a jar a versioned class is held to the floor unless its folder is above it`. `lib.jar` holds `a/A.class` at major 55 and, at major 66, `META-INF/versions/<n>/a/A.class` for 11, 17 and 18, in this order:",
              "hash": "0ebefc98a092"
            }
          },
          {
            "text": "A second one holds five classes in no release folder to five findings, where today none is counted.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: deterministic, `com.spartanlabs.testing.deterministic.build.publishing`, in `build-publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt`. · Test: `in a jar a versioned class is held to the floor unless its folder is above it`. `lib.jar` holds `a/A.class` at major 55 and, at major 66, `META-INF/versions/<n>/a/A.class` for 11, 17 and 18, in this order:",
              "hash": "0ebefc98a092"
            }
          },
          {
            "text": "The two tests with folder 22 stay right and are renamed to say that a folder above the floor is left out; the one on a folder of classes gains a class in folder 11, which it reports.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: deterministic, `com.spartanlabs.testing.deterministic.build.publishing`, in `build-publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt`. · Test: `in a jar a versioned class is held to the floor unless its folder is above it`. `lib.jar` holds `a/A.class` at major 55 and, at major 66, `META-INF/versions/<n>/a/A.class` for 11, 17 and 18, in this order:",
              "hash": "0ebefc98a092"
            }
          },
          {
            "text": "A component test holds the multi-release jar of the issue: two classes and the finding of folder 11.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: deterministic, `com.spartanlabs.testing.deterministic.build.publishing`, in `build-publishing`. · Path: `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt`. · Test: `in a jar a versioned class is held to the floor unless its folder is above it`. `lib.jar` holds `a/A.class` at major 55 and, at major 66, `META-INF/versions/<n>/a/A.class` for 11, 17 and 18, in this order:",
              "hash": "0ebefc98a092"
            }
          }
        ],
        "defense": "The fault is a rule on a path and a number, so the tests sit on each side of the floor and on each kind of name that is no release. The acceptance tests run the check on real classpaths, where the standard library's versioned `module-info.class` is now read.",
        "steps": [
          {
            "id": "deterministic",
            "what": "Add the two tests, rename the two with folder 22, extend the one on a folder, and bring the class's KDoc up to date.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt"
            ],
            "check": "`./gradlew :build-publishing:check`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "component",
            "what": "Add the issue's case and bring the class's KDoc up to date.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt"
            ],
            "check": "`./gradlew :build-publishing:check`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "nested",
            "what": "Run the nested builds of the check again.",
            "check": "`./gradlew :build-publishing:integrationTest --tests \"*JavaFloorCheckIntegrationTest\"`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "acceptance",
            "what": "Run the acceptance tests that run the check on real classpaths and build the README's scripts.",
            "check": "`./gradlew :acceptance-tests:e2eTest --tests \"*LibraryConventionsEndToEndTest\" --tests \"*ReadmeSnippetsEndToEndTest\"`",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "deterministic — `JavaFloorScanDeterministicTest`, two new tests and two amended",
          "component — `JavaFloorScanComponentTest`, one new test",
          "integration — `JavaFloorCheckIntegrationTest`, run again",
          "e2e — `LibraryConventionsEndToEndTest` and `ReadmeSnippetsEndToEndTest`, run again"
        ],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#4-regression-test"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt"
        ],
        "commits": [
          "5f201a1",
          "dd3e749"
        ],
        "statements": [
          {
            "text": "The test of a jar with folders 11, 17 and 18 was added, and its jar also has a folder 2147483647, the largest number an `Int` holds, which the scan leaves out. At a floor of 17 it gives three classes and a finding for folders 11 and 17; without the fix it gave one class and no finding.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`versionedRelease` is a private function of the file, not of `JavaFloorScan` (section 3, which names the file and not the holder). Inside the object it would be the twelfth function, and detekt's `TooManyFunctions` allows eleven. `MULTI_RELEASE_PREFIX`, which it alone reads, stands beside it at file level. The signature and the behaviour are the plan's. · The jar of `in a jar a versioned class is held to the floor unless its folder is above it` has one entry more (section 4): `META-INF/versions/2147483647/a/A.class` at major 66, which both scans leave out, so the expected values are the …",
              "hash": "2f913358b941"
            }
          },
          {
            "text": "The same test holds the jar to a floor of 11: two classes, and the finding of folder 11 alone.",
            "state": "as-planned"
          },
          {
            "text": "The second test, of five classes in no release folder, was added. It gives five classes and five findings; without the fix it counted none.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-regression-tests-without-the-fix",
            "excerpt": {
              "ref": "final-implementation.md#the-regression-tests-without-the-fix",
              "heading": "The regression tests without the fix",
              "paragraph": "`./gradlew :build-publishing:deterministicTest --tests \"*JavaFloorScan*\" :build-publishing:componentTest --tests \"*JavaFloorScan*\" --continue`, with the new tests and the source as it was: 3 of the 12 tests of `JavaFloorScanDeterministicTest` and 1 of the 6 of `JavaFloorScanComponentTest` failed. Each scan left the versioned classes out, as section 2 says.",
              "hash": "b6a7d0ebda17"
            }
          },
          {
            "text": "The two tests with folder 22 were renamed to say that a versioned folder above the floor is left out. The one on a folder of classes gained a class in folder 11, which it reports.",
            "state": "as-planned"
          },
          {
            "text": "The component test writes the issue's multi-release jar and gives two classes and the finding of folder 11. Without the fix it gave one class and no finding.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-regression-tests-without-the-fix",
            "excerpt": {
              "ref": "final-implementation.md#the-regression-tests-without-the-fix",
              "heading": "The regression tests without the fix",
              "paragraph": "`./gradlew :build-publishing:deterministicTest --tests \"*JavaFloorScan*\" :build-publishing:componentTest --tests \"*JavaFloorScan*\" --continue`, with the new tests and the source as it was: 3 of the 12 tests of `JavaFloorScanDeterministicTest` and 1 of the 6 of `JavaFloorScanComponentTest` failed. Each scan left the versioned classes out, as section 2 says.",
              "hash": "b6a7d0ebda17"
            }
          }
        ],
        "changes": [
          {
            "what": "The jar of the test on folders 11, 17 and 18 holds one entry more: a too-new class in `META-INF/versions/2147483647/`. Both of the test's scans leave it out, so the expected values are the plan's.",
            "why": "The plan's section 3 compares releases, and not class-file versions, so that this folder does not overflow, and no test it lists holds that. Quality Review 1 asked for the case. With the class-file versions compared, the test fails with a fourth class and a finding for it.",
            "when": "Correction of Quality Review 1",
            "ref": "dd3e749",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "kdoc",
      "group": "Documents",
      "name": "The documentation of the scan and the task",
      "system": "published-output-checks",
      "where": "`build-publishing`, the KDoc of `JavaFloorScan.classFiles` and `VerifyJavaFloor`",
      "gap": {
        "kind": "bug",
        "summary": "Both texts say that `META-INF/versions/` is left out, whatever the release. The scan's gives as the reason that only a runtime of that release or a newer one loads such a class, which holds for a release above the floor alone.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:82-83` — the scan's KDoc and its reason",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt:30-31` — the task's KDoc"
        ],
        "source": "#73",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73"
      },
      "options": [
        {
          "id": "say-which",
          "name": "Say which versioned classes are left out, and why",
          "verdict": "accepted",
          "summary": "Both texts name the folders above the floor as the ones left out. The scan's gives the reason, and says that every other class is checked.",
          "link": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The KDoc of `JavaFloorScan.classFiles` says which classes are left out and why, and that every other class is checked.",
            "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
            "label": "§3, JavaFloorScan.kt",
            "excerpt": {
              "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingjavafloorscankt",
              "heading": "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt`",
              "paragraph": "`private fun versionedRelease(entryName: String): Int?` gives the release of the folder under `META-INF/versions/` that holds the entry, and `null` for an entry outside it, straight under it, or in a folder whose name is no release. The folder's name is the path's part after `MULTI_RELEASE_PREFIX` up to the next `/`; it must match `[1-9][0-9]*` and give an `Int` by `toIntOrNull()`. · `isCheckedClass(entryName: String, maxMajor: Int): Boolean` is true for a name that ends in `.class` whose `versionedRelease` is `null` or no greater than the floor's release, `maxMajor - MAJOR_OFFSET`. The two …",
              "hash": "0075066c36be"
            }
          },
          {
            "text": "The KDoc of `VerifyJavaFloor` says that the classes of a versions folder above the floor are left out of the module's jars and of the runtime classpath alike.",
            "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingverifyjavafloorkt",
            "label": "§3, VerifyJavaFloor.kt",
            "excerpt": {
              "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingverifyjavafloorkt",
              "heading": "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt`",
              "paragraph": "The class KDoc only: the task fails on a class of `jars` or of `runtimeClasspath` above the floor's major version, the classes of a `META-INF/versions/N/` folder with `N` above the floor left out of both.",
              "hash": "206b24d37988"
            }
          },
          {
            "text": "Nothing but the KDoc changes in the task.",
            "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingverifyjavafloorkt",
            "label": "§3, VerifyJavaFloor.kt",
            "excerpt": {
              "ref": "plan.md#build-publishingsrcmainkotlincomspartanlabsbuildpublishingverifyjavafloorkt",
              "heading": "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt`",
              "paragraph": "The class KDoc only: the task fails on a class of `jars` or of `runtimeClasspath` above the floor's major version, the classes of a `META-INF/versions/N/` folder with `N` above the floor left out of both.",
              "hash": "206b24d37988"
            }
          }
        ],
        "defense": "The two texts state the rule the fix corrects, and the scan's states the reason that holds only above the floor.",
        "steps": [
          {
            "id": "texts",
            "what": "Correct the KDoc of the scan's function and of the task's class.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt"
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
        "state": "amended",
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt"
        ],
        "commits": [
          "5f201a1",
          "e18a61b",
          "071003b"
        ],
        "statements": [
          {
            "text": "The KDoc of `JavaFloorScan.classFiles` says that the classes of a versions folder above the floor are left out, since only a runtime of that release or a newer one loads them, and that every other class is checked. It also gives the order of the violations and each way the scan fails.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`versionedRelease` is a private function of the file, not of `JavaFloorScan` (section 3, which names the file and not the holder). Inside the object it would be the twelfth function, and detekt's `TooManyFunctions` allows eleven. `MULTI_RELEASE_PREFIX`, which it alone reads, stands beside it at file level. The signature and the behaviour are the plan's. · The jar of `in a jar a versioned class is held to the floor unless its folder is above it` has one entry more (section 4): `META-INF/versions/2147483647/a/A.class` at major 66, which both scans leave out, so the expected values are the …",
              "hash": "2f913358b941"
            }
          },
          {
            "text": "The KDoc of `VerifyJavaFloor` says that the classes of a versions folder above the floor are left out of the module's jars and of the runtime classpath. It also says that a run that refuses the floor leaves an earlier report in place.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`versionedRelease` is a private function of the file, not of `JavaFloorScan` (section 3, which names the file and not the holder). Inside the object it would be the twelfth function, and detekt's `TooManyFunctions` allows eleven. `MULTI_RELEASE_PREFIX`, which it alone reads, stands beside it at file level. The signature and the behaviour are the plan's. · The jar of `in a jar a versioned class is held to the floor unless its folder is above it` has one entry more (section 4): `META-INF/versions/2147483647/a/A.class` at major 66, which both scans leave out, so the expected values are the …",
              "hash": "2f913358b941"
            }
          },
          {
            "text": "Nothing but the KDoc changed in the task.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The comments and KDoc go further than the plan lists. The KDoc of the scan's functions gives the order of the violations and each way they fail, and that of the task no longer says that every run deletes the report first.",
            "why": "The older wording was wrong: the task deletes its report only once the floor is accepted, so a run that refuses the floor leaves an earlier one. That is a known gap of #9's record, and #87 holds it.",
            "when": "Document",
            "ref": "e18a61b",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "readme",
      "group": "Documents",
      "name": "The README's account of the Java-floor check",
      "system": "published-output-checks",
      "where": "`README.md`, the published-output checks",
      "gap": {
        "kind": "missing",
        "summary": "A library is not told that versioned classes are treated apart. The README says that no class of the library's jar or of its runtime classpath is for a Java above the floor. It does not say that the classes under `META-INF/versions/` are left out, nor which of them should be.",
        "evidence": [
          "`README.md:386-388` — the check's item"
        ],
        "source": "plan.md §3",
        "link": "plan.md#documents"
      },
      "options": [
        {
          "id": "in-the-check-item",
          "name": "Say it in the check's own item",
          "verdict": "accepted",
          "summary": "The item gains that versioned classes are held to the floor too, and which ones are not.",
          "link": "plan.md#documents",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's item on `verifyJavaFloor` says that the classes under `META-INF/versions/` are held to the floor too, except those of a folder above it, which only a runtime of that release or a newer one loads.",
            "ref": "plan.md#documents",
            "label": "§3, Documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`README.md`, the `verifyJavaFloor` item (`:386`): the classes under `META-INF/versions/` are held to `javaFloor` too, except those of a folder `N` above it, which only a runtime of release `N` or newer loads. · `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those of a release folder above it, so a library whose jar or runtime classpath holds a class there that is too new for the floor now fails `check` where it passed (#73). · No version line moves: `gradle.properties` already names `1.0.1`. The API dump is …",
              "hash": "691ceebab110"
            }
          }
        ],
        "defense": "A library that meets such a finding has to be able to read what the check asks of a versioned class.",
        "steps": [
          {
            "id": "item",
            "what": "Extend the item on `verifyJavaFloor`.",
            "files": [
              "README.md"
            ],
            "link": "plan.md#documents"
          }
        ],
        "tests": [
          "e2e — `ReadmeSnippetsEndToEndTest`, run again"
        ],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#documents"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "README.md"
        ],
        "commits": [
          "29ae80f"
        ],
        "statements": [
          {
            "text": "The README's item on `verifyJavaFloor` says that the classes under `META-INF/versions/` are held to `javaFloor` too, except those in the folder of a release above it, which only a runtime of that release or a newer one loads.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "What the check leaves out (section 3). `verifyJavaFloor` leaves out a class only in a `META-INF/versions/N/` folder with `N` above `javaFloor`. It holds every other class of the module's jars and of its runtime classpath to the floor, with or without `Multi-Release: true`: at the root, and under `META-INF/versions/` in the folder of a release at or below the floor, in a folder whose name is no release, or straight under it. A name is a release where it matches `[1-9][0-9]*` and fits an `Int`. · The scan (section 3). `versionedRelease` gives the release of an entry's folder (deviation 1), and …",
              "hash": "91b4b83bdfe5"
            }
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for the fix",
      "system": "published-output-checks",
      "where": "`CHANGELOG.md`, [1.0.1]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog does not yet say that the Java-floor check finds more. A library with such a class in its jar or on its runtime classpath meets a finding where the check passed. The section of 1.0.1, the release that carries this fix, holds three fixes, none on the Java floor.",
        "evidence": [
          "`CHANGELOG.md:19-27` — `### Fixed` of 1.0.1 and its three entries (#63, #46, #57)",
          "`gradle.properties:6` — `version=1.0.1`"
        ],
        "source": "#73",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73"
      },
      "options": [
        {
          "id": "in-1-0-1",
          "name": "An entry under `### Fixed` of 1.0.1",
          "verdict": "accepted",
          "summary": "The fix joins the section of the release that is set and not yet out.",
          "link": "plan.md#documents",
          "source": "plan.md §3, §6"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Under `### Fixed` of `1.0.1` the changelog says that `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those of a release folder above it.",
            "ref": "plan.md#documents",
            "label": "§3, Documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`README.md`, the `verifyJavaFloor` item (`:386`): the classes under `META-INF/versions/` are held to `javaFloor` too, except those of a folder `N` above it, which only a runtime of release `N` or newer loads. · `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those of a release folder above it, so a library whose jar or runtime classpath holds a class there that is too new for the floor now fails `check` where it passed (#73). · No version line moves: `gradle.properties` already names `1.0.1`. The API dump is …",
              "hash": "691ceebab110"
            }
          },
          {
            "text": "The entry says that a library with a class there that is too new for the floor now fails `check` where it passed.",
            "ref": "plan.md#documents",
            "label": "§3, Documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`README.md`, the `verifyJavaFloor` item (`:386`): the classes under `META-INF/versions/` are held to `javaFloor` too, except those of a folder `N` above it, which only a runtime of release `N` or newer loads. · `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those of a release folder above it, so a library whose jar or runtime classpath holds a class there that is too new for the floor now fails `check` where it passed (#73). · No version line moves: `gradle.properties` already names `1.0.1`. The API dump is …",
              "hash": "691ceebab110"
            }
          },
          {
            "text": "No version line moves: `1.0.1` is named already and Maven Central does not serve it yet, so the change rides it.",
            "ref": "plan.md#6-version-control",
            "excerpt": {
              "ref": "plan.md#6-version-control",
              "heading": "6. Version control",
              "paragraph": "Branch: `fix/issue-73-java-floor-versioned-classes`, base `main`. · One `fix:` change, scoped `build-publishing`: the source, the two test classes, `README.md`, `CHANGELOG.md` and this plan. Maven Central does not serve `1.0.1` yet, so the change rides it.",
              "hash": "e7924374107f"
            }
          }
        ],
        "defense": "The entry carries the warning a library needs before it takes the release: its build can fail where it passed. What a check reports is no part of the framework's surface, so a fix release may carry it.",
        "steps": [
          {
            "id": "entry",
            "what": "Write the entry.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#documents"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3, §5, §6",
        "link": "plan.md#documents"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "commits": [
          "29ae80f"
        ],
        "statements": [
          {
            "text": "Under `### Fixed` of `## [1.0.1]` the changelog says that `verifyJavaFloor` also checks the classes under `META-INF/versions/`, except those in the folder of a release above the floor.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "What the check leaves out (section 3). `verifyJavaFloor` leaves out a class only in a `META-INF/versions/N/` folder with `N` above `javaFloor`. It holds every other class of the module's jars and of its runtime classpath to the floor, with or without `Multi-Release: true`: at the root, and under `META-INF/versions/` in the folder of a release at or below the floor, in a folder whose name is no release, or straight under it. A name is a release where it matches `[1-9][0-9]*` and fits an `Int`. · The scan (section 3). `versionedRelease` gives the release of an entry's folder (deviation 1), and …",
              "hash": "91b4b83bdfe5"
            }
          },
          {
            "text": "The entry says that a library whose jar or runtime classpath holds a class there built for a Java above the floor now fails `check` where it passed.",
            "state": "as-planned"
          },
          {
            "text": "No version line moved. The fix goes out with `1.0.1`, which Maven Central does not serve yet.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "What the check leaves out (section 3). `verifyJavaFloor` leaves out a class only in a `META-INF/versions/N/` folder with `N` above `javaFloor`. It holds every other class of the module's jars and of its runtime classpath to the floor, with or without `Multi-Release: true`: at the root, and under `META-INF/versions/` in the folder of a release at or below the floor, in a folder whose name is no release, or straight under it. A name is a release where it matches `[1-9][0-9]*` and fits an `Int`. · The scan (section 3). `versionedRelease` gives the release of an entry's folder (deviation 1), and …",
              "hash": "91b4b83bdfe5"
            }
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
        "summary": "The checks' own record will be out of date once the fix is built. The plan it rests on says that entries under `META-INF/versions/` are skipped, which will hold only for a folder above the floor. Its known gaps do not name the class that stays unread there.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/9-published-output-checks/plan.md:757` — the exclusion, whatever the release",
          "`docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md:201-234` — the known gaps, none on the Java-floor check"
        ],
        "source": "#9, plan §6.6; consequences §8",
        "link": "../consequences.md#8-known-gaps"
      },
      "options": [
        {
          "id": "add-to-the-record",
          "name": "Add to #9's record once the fix is built",
          "verdict": "accepted",
          "summary": "A known gap and a note on the exclusion, each naming this fix.",
          "link": "plan.md#documents",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Once the fix is built, #9's record takes as a known gap that a class in a folder above the floor stays unread, also one newer than its folder names.",
            "ref": "plan.md#documents",
            "label": "§3, Documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`README.md`, the `verifyJavaFloor` item (`:386`): the classes under `META-INF/versions/` are held to `javaFloor` too, except those of a folder `N` above it, which only a runtime of release `N` or newer loads. · `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those of a release folder above it, so a library whose jar or runtime classpath holds a class there that is too new for the floor now fails `check` where it passed (#73). · No version line moves: `gradle.properties` already names `1.0.1`. The API dump is …",
              "hash": "691ceebab110"
            }
          },
          {
            "text": "It says that the exclusion of `META-INF/versions/` in #9's plan now holds only for a folder above the floor.",
            "ref": "plan.md#documents",
            "label": "§3, Documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`README.md`, the `verifyJavaFloor` item (`:386`): the classes under `META-INF/versions/` are held to `javaFloor` too, except those of a folder `N` above it, which only a runtime of release `N` or newer loads. · `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those of a release folder above it, so a library whose jar or runtime classpath holds a class there that is too new for the floor now fails `check` where it passed (#73). · No version line moves: `gradle.properties` already names `1.0.1`. The API dump is …",
              "hash": "691ceebab110"
            }
          }
        ],
        "defense": "The record of the checks is where a later change to them looks.",
        "steps": [
          {
            "id": "entries",
            "what": "Write the two entries once the fix is built.",
            "files": [
              "docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md"
            ],
            "link": "plan.md#documents"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3",
        "link": "plan.md#documents"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md"
        ],
        "commits": [
          "324fb44"
        ],
        "statements": [
          {
            "text": "Section 8 of #9's record has the known gap: above the floor, no check holds a versioned class to its folder's release, so a class for Java 23 in the folder of release 22 passes.",
            "state": "as-planned",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "What the build leaves open. What the design leaves out on purpose is in the plan's non-goals (`plan.md` section 4).",
              "hash": "5a3085987385"
            }
          },
          {
            "text": "A correction there says that #9's plan, which skips every entry under `META-INF/versions/`, no longer holds: only the classes of a release folder above the floor are left out.",
            "state": "as-planned",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "What the build leaves open. What the design leaves out on purpose is in the plan's non-goals (`plan.md` section 4).",
              "hash": "5a3085987385"
            }
          }
        ]
      }
    },
    {
      "id": "above-the-floor",
      "group": "Left for later",
      "name": "A class newer than its folder, above the floor",
      "system": "published-output-checks",
      "where": "`build-publishing`, `JavaFloorScan`",
      "gap": {
        "kind": "risk",
        "summary": "A wrongly built class in a folder above the floor passes unseen. With a floor of 17, a class for Java 23 in the folder of release 22 fails to load on Java 22. The check does not read it, as it does not today.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:138-139` — no class of a versions folder is read"
        ],
        "source": "plan.md §5",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      "options": [
        {
          "id": "leave-it",
          "name": "Leave it, and record it as a known gap",
          "verdict": "accepted",
          "summary": "The check goes on asking one thing: whether the library holds to its floor.",
          "link": "plan.md#5-risks-and-edge-cases",
          "source": "plan.md §3, §5"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "A folder above the floor stays unread, also one whose class is newer than the folder names.",
            "ref": "plan.md#5-risks-and-edge-cases",
            "excerpt": {
              "ref": "plan.md#5-risks-and-edge-cases",
              "heading": "5. Risks and edge cases",
              "paragraph": "A folder above the floor stays unread, also one whose class is newer than the folder names, such as major 67 in `versions/22`, which fails on Java 22. Finding it takes a check of a class against its folder, not against the floor. · A build that passed can now fail, where its jar or a dependency's holds a class too new for the floor in a folder at or below it, or under `META-INF/versions/` outside any release folder, a `module-info.class` included. What a check reports is no part of the surface (`README.md`, \"How releases are versioned\"). A jar whose every versioned class sits in a release …",
              "hash": "a25987482e58"
            }
          },
          {
            "text": "It is recorded as a known gap in #9's record once the fix is built.",
            "ref": "plan.md#documents",
            "label": "§3, Documents",
            "excerpt": {
              "ref": "plan.md#documents",
              "heading": "Documents",
              "paragraph": "`README.md`, the `verifyJavaFloor` item (`:386`): the classes under `META-INF/versions/` are held to `javaFloor` too, except those of a folder `N` above it, which only a runtime of release `N` or newer loads. · `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: `verifyJavaFloor` holds the classes under `META-INF/versions/` to the floor, except those of a release folder above it, so a library whose jar or runtime classpath holds a class there that is too new for the floor now fails `check` where it passed (#73). · No version line moves: `gradle.properties` already names `1.0.1`. The API dump is …",
              "hash": "691ceebab110"
            }
          }
        ],
        "defense": "Finding it takes a check of a class against its folder, which is another question than whether it holds to the floor.",
        "steps": [],
        "tests": [],
        "risks": [
          "Such a class fails on the release its folder names, and `verifyJavaFloor` passes."
        ],
        "source": "plan.md §3, §5",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt"
        ],
        "commits": [
          "5f201a1",
          "324fb44"
        ],
        "statements": [
          {
            "text": "The scan does not read a class in a folder above the floor, also one built for a newer release than the folder names.",
            "state": "as-planned"
          },
          {
            "text": "Section 8 of #9's record holds the known gap, and its section 7 the follow-up, #86.",
            "state": "as-planned",
            "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, but the open issues #32 to #39, which section 5 takes up. Its measured time in the README and CONTRIBUTING is the last row: the build measured this module's set on a warm TestKit home, and not the first run that those two files state.",
              "hash": "9eebecbe6945"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "From `1.0.1` on, a library fails `check` where its jar or its runtime classpath holds a versioned class too new for its Java floor, in a folder that is not a release above it. The check passed such a library before. No setting, task name or API changes. `1.0.1` is not published yet: the latest release is `1.0.0`.",
    "release": {
      "bump": "none",
      "rides": "1.0.1",
      "note": "the version was set on `main` with #63, so no version line moves; it is not published, and its release waits for #37"
    },
    "none": null,
    "downstream": [
      {
        "who": "Libraries with a too-new class under `META-INF/versions/`, outside the release folders above their floor",
        "kind": "consumer",
        "system": null,
        "effect": "behaviour",
        "summary": "`check` fails where it passed, whether the class is in the library's own jar or in a dependency's, with or without `Multi-Release: true`. The finding names the class file, its version and the floor.",
        "link": "final-implementation.md#as-built"
      },
      {
        "who": "Every other library built with the framework",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "A jar whose versioned classes each sit in a release folder and are built for that release or an older one cannot fail by this change; its versioned classes at or below the floor now count in the check's line. A class in a folder above the floor is still left out, so one built for a newer release than its folder names still passes.",
        "link": "../consequences.md#8-known-gaps"
      }
    ],
    "adaptation": [
      {
        "who": "Libraries that meet the new finding",
        "need": "required",
        "system": null,
        "summary": "Replace the class the finding names by one that holds to the floor: in the library's own jar by its build, in a dependency's by another version of it.",
        "link": "plan.md#5-risks-and-edge-cases"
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
        "what": "Two limits of the check are recorded as known gaps: a class in a release folder above the floor is not held to that folder's own release (#86), and a run that refuses `javaFloor` leaves the report of an earlier pass (#87).",
        "why": "The plan had the first recorded and did not name the second, which was found when the task's KDoc was corrected and is older than this fix. The record of the published-output checks (#9) now holds both.",
        "when": "Document",
        "ref": "324fb44",
        "link": "../consequences.md#8-known-gaps"
      }
    ],
    "dump": {
      "computed": {
        "base": "1972e01",
        "merge": "f72c54b",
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
    "base": "1972e019ceb0a37e3b582d6587bd07a8c3b44e57",
    "updated": "2026-12-27T00:08:48Z",
    "added": [],
    "amended": [
      {
        "class": "JavaFloorScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt",
        "tests": 12,
        "stage": "fix",
        "rows": [
          "versioned-classes",
          "unnumbered-folder",
          "scan-tests",
          "above-the-floor"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T00:08:48Z"
        }
      },
      {
        "class": "JavaFloorScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt",
        "tests": 6,
        "stage": "fix",
        "rows": [
          "versioned-classes",
          "scan-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T00:08:48Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "VerifyJavaFloorComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-27T00:08:48Z"
        }
      },
      {
        "class": "JavaFloorCheckIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T00:07:00Z"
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
          "at": "2026-12-27T00:07:00Z"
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
          "at": "2026-12-27T00:07:00Z"
        }
      }
    ]
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 86,
      "title": "No check finds a versioned class built for a newer release than its META-INF/versions folder",
      "note": "Each class in a release folder above the floor is held to that folder's own release. Until then one newer than its folder names passes unseen (consequences.md §7)."
    },
    {
      "issue": 87,
      "title": "verifyJavaFloor leaves an earlier passing report when javaFloor is missing or below 11",
      "note": "The task deletes its report before it checks the floor. Until then a run that refuses the floor leaves the line of an earlier pass (consequences.md §7)."
    },
    {
      "issue": 102,
      "repo": "SpartanLaboratories/KotlinBottools",
      "title": "verifyJavaFloor skips versioned classes that the floor's own Java release loads",
      "note": "The same exclusion in that repository's own copy of the check, which the framework's scan came from (consequences.md §7)."
    },
    {
      "issue": 131,
      "repo": "SpartanLaboratories/WebTools",
      "note": "The same exclusion in that repository's own copy of the check (consequences.md §7)."
    }
  ],
  "documents": [
    {
      "label": "As built",
      "path": "final-implementation.md",
      "note": "the record of this fix: what was built, three deviations, the acceptance, what ran and the regression tests' failures without the fix"
    },
    {
      "label": "The consequences: this fix's follow-ups and known gaps",
      "path": "../consequences.md#7-follow-ups-this-unit-leaves",
      "note": "#9's record holds them for this fix: section 7 the follow-ups, section 8 the gaps"
    },
    {
      "label": "The roadmap's units, in order",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is in unit 5, `first-fixes`, with #63 and #37"
    },
    {
      "label": "The releases the order implies",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies",
      "note": "the unit is one fix release, 1.0.1"
    },
    {
      "label": "The plan that built the Java-floor check",
      "path": "../plan.md#52-the-java-floor-check",
      "note": "#9, whose work this fixes"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The sizing was recorded at 2026-12-26 19:51:18 UTC: the first sending, at 19:49:12Z, named no worktree and was sent again; the board took the second sending's arrival time. It is recorded at 19:49:12 UTC; the run's start and the visits it bounds (plan, sizing) move with it.",
        "when": "2026-12-26",
        "retime": {
          "event": "sized",
          "from": "2026-12-26T19:51:18Z",
          "to": "2026-12-26T19:49:12Z"
        }
      }
    ]
  },
  "issueBoards": {
    "1": "../../dashboard.html",
    "9": "../dashboard.html",
    "46": "../../5-ci/46-nested-builds-maven-central-429/dashboard.html",
    "57": "../../3-repository-build/57-own-release-guard/dashboard.html",
    "63": "../63-umbrella-missing-module-folder/dashboard.html",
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
