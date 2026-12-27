/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 37,
  "slug": "37-isolated-projects-root-library",
  "folder": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library",
  "kind": "issue",
  "title": "Isolated projects root library",
  "issueTitle": "With isolated projects, the JVM library plugin fails in a root project with any project below it",
  "function": "The JVM library plugin makes a module a Kotlin/JVM library and applies the binary-compatibility validator to it, which configures the module and every project below it. Gradle's isolated projects forbid a project to reach into another. So a library in the root project with any project below it, a plain one too, fails while it is configured once isolated projects are on. With them off the same build works. The issue proposes one of two answers: state the limit in the README and in the known gaps of #7, which built the plugin, or have the plugin fail early with a clear message of its own. This run did the interim part, both answers with tests: the plugin's failure now says why and what to do, and the README and the known gaps state the limit. The limit itself remains. The issue stays open for that rest, which waits for #19, the change that replaces the validator. In the roadmap after 1.0.0 (#65) the part done here belongs to the first fix release, with #63 and #73.",
  "status": "built",
  "sized": "2026-12-27T05:20:49Z",
  "parent": null,
  "fixOf": {
    "issue": 7,
    "title": "The JVM library plugin",
    "board": "../dashboard.html"
  },
  "branch": "fix/issue-37-isolated-projects-root-library",
  "baseline": {
    "ref": "main",
    "sha": "f72c54bfee86afa13f7ba7107837e19a7f6c9bd8",
    "date": "2026-12-26"
  },
  "asBuilt": {
    "sha": "e2f198c1e4cb5940e23ef3bd3553536debf6b497",
    "merge": "e2f198c1e4cb5940e23ef3bd3553536debf6b497",
    "pr": 89,
    "date": "2026-12-27",
    "at": "2026-12-27T07:06:05Z",
    "commits": [
      {
        "sha": "52520df",
        "at": "2026-12-27T05:49:17Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "f72c54b",
        "merge": "e2f198c",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 29,
        "add": 15927,
        "del": 888,
        "byKind": {
          "code": {
            "files": 2,
            "add": 67,
            "del": 7
          },
          "tests": {
            "files": 4,
            "add": 291,
            "del": 3
          },
          "documents": {
            "files": 5,
            "add": 258,
            "del": 4
          },
          "boards": {
            "files": 18,
            "add": 15311,
            "del": 874
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 21,
          "add": 15560,
          "del": 874,
          "kinds": {
            "documents": 249,
            "boards": 16185
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 12,
              "add": 15386,
              "del": 780,
              "kinds": {
                "documents": 249,
                "boards": 15917
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 9,
                  "add": 14624,
                  "del": 654,
                  "kinds": {
                    "documents": 249,
                    "boards": 15029
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 6,
                      "add": 11852,
                      "del": 0,
                      "kinds": {
                        "documents": 249,
                        "boards": 11603
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/",
                      "files": 3,
                      "add": 2772,
                      "del": 654,
                      "kinds": {
                        "boards": 3426
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 9,
              "add": 174,
              "del": 94,
              "kinds": {
                "boards": 268
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 4,
                  "add": 128,
                  "del": 58,
                  "kinds": {
                    "boards": 186
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-jvm-library/",
          "files": 6,
          "add": 358,
          "del": 10,
          "kinds": {
            "code": 74,
            "tests": 294
          },
          "system": "jvm-library-plugin",
          "children": [
            {
              "path": "build-jvm-library/src/",
              "files": 6,
              "add": 358,
              "del": 10,
              "kinds": {
                "code": 74,
                "tests": 294
              },
              "system": "jvm-library-plugin",
              "children": [
                {
                  "path": "build-jvm-library/src/test/",
                  "files": 4,
                  "add": 291,
                  "del": 3,
                  "kinds": {
                    "tests": 294
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/test/kotlin/",
                      "files": 4,
                      "add": 291,
                      "del": 3,
                      "kinds": {
                        "tests": 294
                      },
                      "system": "jvm-library-plugin"
                    }
                  ]
                },
                {
                  "path": "build-jvm-library/src/main/",
                  "files": 2,
                  "add": 67,
                  "del": 7,
                  "kinds": {
                    "code": 74
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/main/kotlin/",
                      "files": 2,
                      "add": 67,
                      "del": 7,
                      "kinds": {
                        "code": 74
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
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/dashboard.html",
          "add": 7674,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/plan.js",
          "add": 1966,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/plan.json",
          "add": 1963,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/dashboard.html",
          "add": 924,
          "del": 218,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/plan.js",
          "add": 924,
          "del": 218,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/73-java-floor-versioned-classes/plan.json",
          "add": 924,
          "del": 218,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 254,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 254,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 254,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/plan.md",
          "add": 162,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ValidatorFailureComponentTest.kt",
          "add": 120,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 64,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/ValidatorFailureDeterministicTest.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/content.json",
          "add": 54,
          "del": 21,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/final-implementation.md",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt",
          "add": 56,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 23,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt",
          "add": 30,
          "del": 7,
          "bin": false,
          "kind": "code",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/ValidatorFailure.kt",
          "add": 37,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/RefusalsGatingTest.kt",
          "add": 36,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 13,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md",
          "add": 16,
          "del": 0,
          "bin": false,
          "kind": "documents",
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
          "path": "README.md",
          "add": 7,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/workspace.dsl",
          "add": 4,
          "del": 2,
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
          "path": "CHANGELOG.md",
          "add": 2,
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
    "since": "2026-12-27T07:22:44Z",
    "updated": "2026-12-27T07:22:44Z",
    "detail": "Landed in PR #89: the interim part of the issue. The issue stays open, and its rest waits for #19.",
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
        "name": "The regression test, then the message",
        "state": "done",
        "rows": [
          "root-library",
          "root-library-test"
        ],
        "started": "2026-12-27T05:50:29Z",
        "finished": "2026-12-27T06:02:42Z",
        "report": "The plugin now says why it fails and what to do, for a root library and for one below the root. Both new integration tests failed before the fix and pass after it."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-27T07:22:44Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-27T05:20:49Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-27T05:20:49Z",
          "ended": "2026-12-27T05:32:12Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-27T05:20:49Z"
          },
          "detail": "Planning how the JVM library plugin answers a root library with projects below it under isolated projects.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T05:20:49Z"
          },
          "held": true,
          "asked": [
            {
              "text": "Until #19 lands, what does the JVM library plugin do in a project that has projects below it when Gradle's isolated projects are on?",
              "options": [
                "State the limit in the README and the known gaps, with a test of the present failure",
                "State the limit, and give the same failure a message that says what to do",
                "State the limit, and refuse with a clear message before anything is applied"
              ],
              "answer": "State the limit, and give the same failure a message that says what to do",
              "asked": "2026-12-27T05:32:12Z",
              "answered": "2026-12-27T05:42:29Z"
            }
          ]
        },
        {
          "since": "2026-12-27T05:42:29Z",
          "ended": "2026-12-27T05:48:58Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-27T05:42:29Z"
          },
          "detail": "The failure stays where it is and gets a message that says what to do; the limit is stated in the README and the known gaps.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T05:20:49Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-27T05:48:58Z",
          "ended": "2026-12-27T05:50:29Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-27T05:48:58Z"
          },
          "detail": "The plugin keeps failing where the limit applies, with a message that names the project, says why and gives both ways out.",
          "branch": "fix/issue-37-isolated-projects-root-library"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-27T05:50:29Z",
          "ended": "2026-12-27T06:02:42Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T06:02:42Z",
            "note": "fix reported done; Quality Review next"
          },
          "detail": "The plugin now says why it fails and what to do, for a root library and for one below the root. Both new integration tests failed before the fix and pass after it.",
          "stages": [
            {
              "id": "fix",
              "name": "The regression test, then the message",
              "state": "done",
              "rows": [
                "root-library",
                "root-library-test"
              ],
              "started": "2026-12-27T05:50:29Z",
              "finished": "2026-12-27T06:02:42Z",
              "report": "The plugin now says why it fails and what to do, for a root library and for one below the root. Both new integration tests failed before the fix and pass after it."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-27T06:02:42Z",
          "ended": "2026-12-27T06:18:08Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T06:02:42Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T06:18:08Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 3
              },
              "route": "remediation",
              "note": "All 485 tests that exercise the change pass, and the code review found nothing. The three findings are gaps in the tests: there is no gating test, no fast test of the plugin's own failure path, and the causes of a failure are tested at one depth alone. Closing them changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
            }
          ]
        },
        {
          "since": "2026-12-27T06:21:14Z",
          "ended": "2026-12-27T06:22:58Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T06:21:14Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T06:22:58Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "The three gaps of Quality Review 1 are closed and all 490 tests pass, with no finding in the code. The one finding is a gap in the tests: no test applies the plugin with isolated projects off and the same violation thrown. Closing it changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
            }
          ]
        },
        {
          "since": "2026-12-27T06:24:19Z",
          "ended": "2026-12-27T06:25:43Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T06:24:19Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "approved",
              "date": "2026-12-27",
              "at": "2026-12-27T06:25:43Z",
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
          "since": "2026-12-27T06:18:08Z",
          "ended": "2026-12-27T06:21:14Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T06:21:14Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Added beyond the plan's two test classes: RefusalsGatingTest, that the refusal names the project; ValidatorFailureComponentTest, that the plugin itself throws the message with its cause and throws any other failure on as it is; and two more cases in ValidatorFailureDeterministicTest, the violation as the failure itself and three causes deep. No production line changed.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Close the three test gaps",
                "state": "done",
                "started": "2026-12-27T06:18:08Z",
                "finished": "2026-12-27T06:21:14Z",
                "report": "Added beyond the plan's two test classes: RefusalsGatingTest, that the refusal names the project; ValidatorFailureComponentTest, that the plugin itself throws the message with its cause and throws any other failure on as it is; and two more cases in ValidatorFailureDeterministicTest, the violation as the failure itself and three causes deep. No production line changed."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-27T06:21:14Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T06:18:08Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 3
              },
              "route": "remediation",
              "note": "All 485 tests that exercise the change pass, and the code review found nothing. The three findings are gaps in the tests: there is no gating test, no fast test of the plugin's own failure path, and the causes of a failure are tested at one depth alone. Closing them changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
            }
          ]
        },
        {
          "since": "2026-12-27T06:22:58Z",
          "ended": "2026-12-27T06:24:19Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T06:24:19Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "ValidatorFailureComponentTest gained the test 'with isolated projects off, the same failure is thrown on as it is, and keeps its cause', which closes the last gap. No production line changed.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Close the last test gap",
                "state": "done",
                "finished": "2026-12-27T06:24:19Z",
                "report": "ValidatorFailureComponentTest gained the test 'with isolated projects off, the same failure is thrown on as it is, and keeps its cause', which closes the last gap. No production line changed."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-27T06:24:19Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T06:22:58Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "The three gaps of Quality Review 1 are closed and all 490 tests pass, with no finding in the code. The one finding is a gap in the tests: no test applies the plugin with isolated projects off and the same violation thrown. Closing it changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-27T06:25:43Z",
          "ended": "2026-12-27T06:55:30Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-27T06:53:58Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-27T06:25:43Z",
                "finished": "2026-12-27T06:30:50Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-27T06:30:50Z",
                "finished": "2026-12-27T06:35:57Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-27T06:35:57Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-27T06:35:57Z",
                "finished": "2026-12-27T06:40:33Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-27T06:40:33Z",
                "finished": "2026-12-27T06:41:16Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-27T06:42:09Z",
                "finished": "2026-12-27T06:50:45Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-27T06:50:45Z",
                "finished": "2026-12-27T06:53:58Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-27T06:55:30Z",
          "ended": "2026-12-27T06:56:14Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-27T06:55:30Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-27T06:56:14Z",
          "ended": "2026-12-27T07:22:44Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-27T06:56:14Z",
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
        "at": "2026-12-27T06:18:08Z",
        "findings": {
          "test": 3,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 3
        },
        "route": "remediation",
        "note": "All 485 tests that exercise the change pass, and the code review found nothing. The three findings are gaps in the tests: there is no gating test, no fast test of the plugin's own failure path, and the causes of a failure are tested at one depth alone. Closing them changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T06:22:58Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "remediation",
        "note": "The three gaps of Quality Review 1 are closed and all 490 tests pass, with no finding in the code. The one finding is a gap in the tests: no test applies the plugin with isolated projects off and the same violation thrown. Closing it changes no production line. This rests on the run's report of the review; the review's own report was not read for this board."
      },
      {
        "pass": 3,
        "verdict": "approved",
        "date": "2026-12-27",
        "at": "2026-12-27T06:25:43Z",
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
    "asked": [
      {
        "step": "plan",
        "text": "Until #19 lands, what does the JVM library plugin do in a project that has projects below it when Gradle's isolated projects are on?",
        "options": [
          "State the limit in the README and the known gaps, with a test of the present failure",
          "State the limit, and give the same failure a message that says what to do",
          "State the limit, and refuse with a clear message before anything is applied"
        ],
        "answer": "State the limit, and give the same failure a message that says what to do",
        "asked": "2026-12-27T05:32:12Z",
        "answered": "2026-12-27T05:42:29Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-27T05:32:12Z",
        "ended": "2026-12-27T05:42:29Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-27T06:25:43Z",
          "finished": "2026-12-27T06:30:50Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-27T06:30:50Z",
          "finished": "2026-12-27T06:35:57Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-27T06:35:57Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-27T06:35:57Z",
          "finished": "2026-12-27T06:40:33Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-27T06:40:33Z",
          "finished": "2026-12-27T06:41:16Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-27T06:42:09Z",
          "finished": "2026-12-27T06:50:45Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-27T06:50:45Z",
          "finished": "2026-12-27T06:53:58Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-27",
      "ref": "#37",
      "note": "no research step: the gaps from the issue, the code at the baseline and the record of the plan that built the plugin (#7)"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "no architecture step: the options from the issue, the question put at the plan, and plan.md §1 to §6"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "the failure stays and gets a message that says what to do; the limit itself waits for #19"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-27",
      "ref": "PR #89",
      "note": "merged as e2f198c"
    }
  ],
  "trail": [
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (The choice of what the JVM library plugin does in a project with projects below it under isolated projects.)"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Branch `fix/issue-37-isolated-projects-root-library` cut; implementation starts at fix"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Implementation done (1 stage); Quality Review next"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: changes requested, 3 findings (3 other; 3 test)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction: Close the three test gaps current"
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
      "label": "Quality Review 2: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 3: approved"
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
      "label": "Landed in PR #89, merge e2f198c",
      "ref": "PR #89"
    }
  ],
  "rows": [
    {
      "id": "root-library",
      "group": "Code",
      "name": "A root library with a project below it, under isolated projects",
      "system": "jvm-library-plugin",
      "where": "`build-jvm-library`, `BuildJvmLibraryPlugin`",
      "gap": {
        "kind": "bug",
        "summary": "With isolated projects on, a root project that applies the plugin fails to configure when any project is below it. The lower project needs no plugin at all, and even `./gradlew help` fails. The plugin applies the validator wherever it is applied itself, and does not look at isolated projects or at the projects below. The failure is the validator's: \"Project ':' cannot access 'Project.configurations' functionality on subprojects via 'allprojects'\". It names neither this plugin nor a way out. With isolated projects off the same build passes.",
        "evidence": [
          "`build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt:51` — every carried plugin is applied, with no condition",
          "`build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt:113` — the validator among them",
          "`gradle/libs.versions.toml:9` — the validator at 0.18.2",
          "#37 — `./gradlew help` with isolated projects off and on, and the message; read there, not run again"
        ],
        "source": "#37",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37"
      },
      "options": [
        {
          "id": "explain-the-failure",
          "name": "Keep the failure, and give it a message that says what to do",
          "verdict": "accepted",
          "signature": "explainValidatorFailure(failure: Throwable, project: String, isolatedProjects: Boolean, hasChildProjects: Boolean): Throwable",
          "summary": "The validator fails where it does today. The plugin throws its failure on under a message that names the project, says why and gives both ways out.",
          "link": "plan.md#3-fix",
          "source": "plan.md §1, §3; #37"
        },
        {
          "id": "state-the-limit-only",
          "name": "State the limit, and leave the failure as it is",
          "verdict": "declined",
          "summary": "The README and the known gaps name the limit, and a test holds the present failure.",
          "why": "The failure stays in the validator's words, which say neither that the project below is the reason nor what to do. The limit is stated beside the message instead.",
          "link": "plan.md#2-root-cause",
          "source": "plan.md §2; #37"
        },
        {
          "id": "refuse-first",
          "name": "Refuse with a clear message before anything is applied",
          "verdict": "declined",
          "summary": "The plugin looks at isolated projects and at the projects below before it applies a plugin, and fails there.",
          "why": "A build that tells Gradle to ignore the violations passes today, and would then fail. Every build that passes today has to go on passing.",
          "link": "plan.md#1-requirements",
          "source": "plan.md §1, §2; #37"
        },
        {
          "id": "invalid-user-data",
          "name": "Throw an `InvalidUserDataException`",
          "verdict": "declined",
          "summary": "The type the plugin throws beside a `build-base` of another version.",
          "why": "One that wraps the validator's failure is left out of what Gradle prints. Gradle marks `GradleScriptException` as contextual and prints its message.",
          "link": "plan.md#validatorfailurekt-new",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "With isolated projects, applying the plugin to a project that has projects below it, the root project or any other, fails with a message that names the project, says why, and gives both ways out: the library in a module of its own with no project below it, or isolated projects off.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "With Gradle's isolated projects, applying the plugin to a project that has projects below it, the root project or any other, fails with a message that names the project, says why, and gives both ways out: the library in a module of its own with no project below it, or isolated projects off. Gradle's failure stays as its cause. · Every build that passes today still passes, one where Gradle is told to ignore the violations among them. · Any other failure to apply the validator is thrown on as it is. · The README states the limit, and `../consequences.md` records it as a known gap.",
              "hash": "95eefea20c33"
            }
          },
          {
            "text": "The failure is a `GradleScriptException`, whose message Gradle prints, with the validator's own failure as its cause.",
            "ref": "plan.md#validatorfailurekt-new",
            "label": "§3, ValidatorFailure.kt",
            "excerpt": {
              "ref": "plan.md#validatorfailurekt-new",
              "heading": "`ValidatorFailure.kt`, new",
              "paragraph": "It gives what to throw when applying the validator has failed, and throws nothing itself. Where `isolatedProjects` and `hasChildProjects` are true and `failure` or one of its causes is Gradle's `InvalidUserCodeException`, the type of a violation of isolated projects, it gives a `GradleScriptException` with `failure` as its cause and this message, on one line, `<project>` being the project's display name:",
              "hash": "84c943bc33b2"
            }
          },
          {
            "text": "Any other failure to apply the validator is thrown on as it is.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "With Gradle's isolated projects, applying the plugin to a project that has projects below it, the root project or any other, fails with a message that names the project, says why, and gives both ways out: the library in a module of its own with no project below it, or isolated projects off. Gradle's failure stays as its cause. · Every build that passes today still passes, one where Gradle is told to ignore the violations among them. · Any other failure to apply the validator is thrown on as it is. · The README states the limit, and `../consequences.md` records it as a known gap.",
              "hash": "95eefea20c33"
            }
          },
          {
            "text": "Every build that passes today still passes, one where Gradle is told to ignore the violations among them.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "With Gradle's isolated projects, applying the plugin to a project that has projects below it, the root project or any other, fails with a message that names the project, says why, and gives both ways out: the library in a module of its own with no project below it, or isolated projects off. Gradle's failure stays as its cause. · Every build that passes today still passes, one where Gradle is told to ignore the violations among them. · Any other failure to apply the validator is thrown on as it is. · The README states the limit, and `../consequences.md` records it as a known gap.",
              "hash": "95eefea20c33"
            }
          },
          {
            "text": "The validator is still applied right after the other plugins, in a step of its own, and a build that passes reads neither the isolated-projects feature nor the child projects.",
            "ref": "plan.md#buildjvmlibrarypluginkt",
            "label": "§3, BuildJvmLibraryPlugin.kt",
            "excerpt": {
              "ref": "plan.md#buildjvmlibrarypluginkt",
              "heading": "`BuildJvmLibraryPlugin.kt`",
              "paragraph": "The class takes `BuildFeatures` by injection, as `BuildPublishingPlugin` does: `internal class BuildJvmLibraryPlugin @Inject constructor(private val features: BuildFeatures) : Plugin<Project>`. · The validator leaves `APPLIED_PLUGINS`, whose KDoc follows, becomes the constant `API_VALIDATOR` and is applied right after them, so the order stays:",
              "hash": "cb37e51a91ff"
            }
          },
          {
            "text": "The class's KDoc states the limit, what the plugin throws there, and that it adds nothing where Gradle defers the violations or is told to ignore them.",
            "ref": "plan.md#buildjvmlibrarypluginkt",
            "label": "§3, BuildJvmLibraryPlugin.kt",
            "excerpt": {
              "ref": "plan.md#buildjvmlibrarypluginkt",
              "heading": "`BuildJvmLibraryPlugin.kt`",
              "paragraph": "The class takes `BuildFeatures` by injection, as `BuildPublishingPlugin` does: `internal class BuildJvmLibraryPlugin @Inject constructor(private val features: BuildFeatures) : Plugin<Project>`. · The validator leaves `APPLIED_PLUGINS`, whose KDoc follows, becomes the constant `API_VALIDATOR` and is applied right after them, so the order stays:",
              "hash": "cb37e51a91ff"
            }
          }
        ],
        "defense": "A bug fix in one plugin: the failure stays where Gradle raises it and gains the reason and the way out. Acting only once the validator has failed keeps every passing build as it is. Trial builds with a stand-in plugin class in a build script, not with the plugin itself, show the message.",
        "steps": [
          {
            "id": "explain",
            "what": "Add the function that gives what to throw: the message over a violation of isolated projects in a project with projects below it, and the failure itself otherwise.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/ValidatorFailure.kt"
            ],
            "check": "the new deterministic test class",
            "link": "plan.md#validatorfailurekt-new"
          },
          {
            "id": "apply",
            "what": "Take the build's features by injection, apply the validator in a step of its own, throw what the function gives where that fails, and bring the KDoc up to date.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "the new integration tests, whose message is missing before the fix",
            "link": "plan.md#buildjvmlibrarypluginkt"
          }
        ],
        "tests": [
          "deterministic — `ValidatorFailureDeterministicTest`, new",
          "integration — `BuildFeaturesIntegrationTest`, two new tests"
        ],
        "risks": [
          "The message rests on Gradle refusing the access as the plugin is applied, as 9.7.1 does. A later Gradle that defers the violations or throws another type brings back today's message, and the integration tests then fail.",
          "Where Gradle defers the violations, in its diagnostics mode and on 8.14.9, the build ends as today, with Gradle's list of them.",
          "A script that applies the validator itself, ahead of this plugin, fails with Gradle's message alone."
        ],
        "source": "plan.md §1, §2, §3, §5",
        "link": "plan.md#3-fix"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "as-planned",
            "text": "With isolated projects, the plugin fails in a project that has projects below it with a message that names the project, says why and gives both ways out, for a root library and for one below the root.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "as-planned",
            "text": "The failure is a `GradleScriptException` with the validator's own failure as its cause.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "as-planned",
            "text": "Any other failure to apply the validator is thrown on as it is: `explainValidatorFailure` gives it back unchanged.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "as-planned",
            "text": "The builds that passed before still pass, one where Gradle is told to ignore the violations among them. The plugin changes only what is thrown once the validator has failed.",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "eafdd02e2917"
            }
          },
          {
            "state": "as-planned",
            "text": "`applyValidator` applies the validator right after the other plugins, in a step of its own. Only a failure there reads the isolated-projects feature and the child projects.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "amended",
            "text": "The class's KDoc states the limit, what the plugin throws there, and that it adds nothing where Gradle defers the violations or is told to ignore them. It says two things more than planned: another failure of the validator is thrown on as it is, and the settings it does not read while it is applied are those of `spartanBuild`.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Two test classes the plan does not list (section 4), so the change holds four, where section 6 has two. · `ValidatorFailureComponentTest`, of the component set, applies the plugin to an in-memory root project with a project below it, with build features given by hand and a stand-in for Gradle's refusal. It holds what `apply` throws, with no nested build: the violation with the message, and, with isolated projects off or for another failure of the validator, the failure with nothing of the plugin's added. · `RefusalsGatingTest`, of the gating set, calls `explainValidatorFailure` for a …",
              "hash": "7ef3b73735d0"
            }
          }
        ],
        "files": [
          "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/ValidatorFailure.kt",
          "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
        ],
        "commits": [
          "4e4994a",
          "36e04f0"
        ],
        "changes": [
          {
            "what": "The comments and KDoc go further than the plan lists. The class's KDoc narrows \"reads no setting while it is applied\" to the settings of `spartanBuild` and says that another failure is thrown on as it is. The function's KDoc says that it changes nothing and may be called from any thread. Line comments give the reasons of the code.",
            "why": "The plugin now reads a build feature when the validator fails, so the older wording no longer held.",
            "when": "Document",
            "ref": "36e04f0",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "root-library-test",
      "group": "Tests",
      "name": "A test of a root library with a project below it",
      "system": "jvm-library-plugin",
      "where": "`build-jvm-library`, the integration tests",
      "gap": {
        "kind": "missing",
        "summary": "No test applies the plugin in a root project that has a project below it, with isolated projects on or off. Its one test with isolated projects has two libraries side by side under a root with no plugin. The publishing plugin's tests do have a library in the root with projects below it, but it applies the Kotlin plugin alone.",
        "evidence": [
          "`build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt:29-31` — modules `a` and `b`, an empty root script, isolated projects on",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt:97-99` — the root library with the Kotlin plugin alone, and why",
          "`docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md:143-144` — no acceptance sample applies a framework plugin in its root"
        ],
        "source": "#37",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37"
      },
      "options": [
        {
          "id": "nested-builds-and-the-function",
          "name": "Nested builds for the message, and the function on its own",
          "verdict": "accepted",
          "summary": "Two integration tests fail a real build and read its output, one for the root project and one for a project below it. A deterministic test class holds when the message is given and when it is not.",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4"
        },
        {
          "id": "present-failure",
          "name": "A test of the present failure",
          "verdict": "declined",
          "summary": "It would go with a limit that is only stated.",
          "why": "The failure gets a message, so the tests hold that. They still look for Gradle's own words, which stay as the cause.",
          "link": "plan.md#4-regression-test",
          "source": "plan.md §4; #37"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An integration test holds a root library with a plain project below it: with isolated projects `help` fails with the plugin's message, and Gradle's own stays in the output.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, `com.spartanlabs.testing.integration.build.jvm`, in `build-jvm-library`. · Path: `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt`, whose KDoc takes in the limit. · Test: `with isolated projects, a root library with a project below it is told what to do`. The sample is `SampleProject.multiProject(PluginSource.Injected, \"sample\", LibrarySamples.script(), mapOf(\"plain\" to \"\"))`:",
              "hash": "a0491efa05cf"
            }
          },
          {
            "text": "The same test holds that `help` passes with isolated projects off, and with them on where Gradle is told to ignore the violations.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, `com.spartanlabs.testing.integration.build.jvm`, in `build-jvm-library`. · Path: `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt`, whose KDoc takes in the limit. · Test: `with isolated projects, a root library with a project below it is told what to do`. The sample is `SampleProject.multiProject(PluginSource.Injected, \"sample\", LibrarySamples.script(), mapOf(\"plain\" to \"\"))`:",
              "hash": "a0491efa05cf"
            }
          },
          {
            "text": "A second one holds a library below the root, `:core` with a plain `:core:extra`: the message names `:core`.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, `com.spartanlabs.testing.integration.build.jvm`, in `build-jvm-library`. · Path: `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt`, whose KDoc takes in the limit. · Test: `with isolated projects, a root library with a project below it is told what to do`. The sample is `SampleProject.multiProject(PluginSource.Injected, \"sample\", LibrarySamples.script(), mapOf(\"plain\" to \"\"))`:",
              "hash": "a0491efa05cf"
            }
          },
          {
            "text": "A new deterministic class holds that a violation gets the message and keeps the failure as its cause.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, `com.spartanlabs.testing.integration.build.jvm`, in `build-jvm-library`. · Path: `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt`, whose KDoc takes in the limit. · Test: `with isolated projects, a root library with a project below it is told what to do`. The sample is `SampleProject.multiProject(PluginSource.Injected, \"sample\", LibrarySamples.script(), mapOf(\"plain\" to \"\"))`:",
              "hash": "a0491efa05cf"
            }
          },
          {
            "text": "It holds that the failure comes back as it is with isolated projects off, with no project below, and with the cause that two library projects below one another give.",
            "ref": "plan.md#4-regression-test",
            "excerpt": {
              "ref": "plan.md#4-regression-test",
              "heading": "4. Regression test",
              "paragraph": "Set and package: integration, `com.spartanlabs.testing.integration.build.jvm`, in `build-jvm-library`. · Path: `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt`, whose KDoc takes in the limit. · Test: `with isolated projects, a root library with a project below it is told what to do`. The sample is `SampleProject.multiProject(PluginSource.Injected, \"sample\", LibrarySamples.script(), mapOf(\"plain\" to \"\"))`:",
              "hash": "a0491efa05cf"
            }
          }
        ],
        "defense": "Only a real build shows what Gradle prints, so the message is read from one. When the message is given is a rule on four values, which needs no build.",
        "steps": [
          {
            "id": "integration",
            "what": "Add the two tests, and take the limit into the class's KDoc.",
            "files": [
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-jvm-library:integrationTest --tests \"*BuildFeaturesIntegrationTest\"`",
            "link": "plan.md#4-regression-test"
          },
          {
            "id": "deterministic",
            "what": "Add the class on the function.",
            "files": [
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/ValidatorFailureDeterministicTest.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`",
            "link": "plan.md#4-regression-test"
          }
        ],
        "tests": [
          "integration — `BuildFeaturesIntegrationTest`, two new tests: a root library and a library below the root, each with a plain project below it",
          "deterministic — `ValidatorFailureDeterministicTest`, new: when the message is given, and when the failure comes back as it is"
        ],
        "risks": [
          "The integration tests read Gradle's own words, so a Gradle release that words the violation otherwise fails them."
        ],
        "source": "plan.md §4, §5",
        "link": "plan.md#4-regression-test"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/ValidatorFailureDeterministicTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/RefusalsGatingTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ValidatorFailureComponentTest.kt"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "The integration test of a root library was added to `BuildFeaturesIntegrationTest`. It failed before the fix and passes after it, and it finds Gradle's own message in the output too.",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-27 (UTC).",
              "hash": "2e195004d112"
            }
          },
          {
            "state": "as-planned",
            "text": "The same test runs `help` with isolated projects off, and with them on where Gradle is told to ignore the violations. Both builds pass.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "as-planned",
            "text": "The integration test of a library below the root, `:core` with a plain `:core:extra`, was added to the same class, which now has three tests. It too failed before the fix and passes after it.",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-27 (UTC).",
              "hash": "2e195004d112"
            }
          },
          {
            "state": "amended",
            "text": "`ValidatorFailureDeterministicTest` was added, with six tests. A violation gets the message and keeps the failure as its cause, also where the violation is the failure itself or lies several causes deep. Two classes beyond the plan hold that the refusal names the project and that the plugin itself throws the message with its cause.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Two test classes the plan does not list (section 4), so the change holds four, where section 6 has two. · `ValidatorFailureComponentTest`, of the component set, applies the plugin to an in-memory root project with a project below it, with build features given by hand and a stand-in for Gradle's refusal. It holds what `apply` throws, with no nested build: the violation with the message, and, with isolated projects off or for another failure of the validator, the failure with nothing of the plugin's added. · `RefusalsGatingTest`, of the gating set, calls `explainValidatorFailure` for a …",
              "hash": "7ef3b73735d0"
            }
          },
          {
            "state": "amended",
            "text": "The deterministic class holds the three cases in which the failure comes back as it is. Two component tests beyond the plan hold that the plugin itself throws any other failure on as it is, and does the same with a violation where isolated projects are off, its cause kept.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Two test classes the plan does not list (section 4), so the change holds four, where section 6 has two. · `ValidatorFailureComponentTest`, of the component set, applies the plugin to an in-memory root project with a project below it, with build features given by hand and a stand-in for Gradle's refusal. It holds what `apply` throws, with no nested build: the violation with the message, and, with isolated projects off or for another failure of the validator, the failure with nothing of the plugin's added. · `RefusalsGatingTest`, of the gating set, calls `explainValidatorFailure` for a …",
              "hash": "7ef3b73735d0"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "`RefusalsGatingTest` is a new class in the gating set, with one test, which the plan does not list: the refusal names the project.",
            "why": "Quality Review 1 found that the change had no gating test.",
            "when": "Quality Review 1 fixes",
            "ref": "4e4994a",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`ValidatorFailureComponentTest` is a new class in the component set, with two tests, which the plan does not list: the plugin itself throws the message with its cause, and throws any other failure on as it is.",
            "why": "Quality Review 1 found no fast test of the plugin's own failure path.",
            "when": "Quality Review 1 fixes",
            "ref": "4e4994a",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`ValidatorFailureDeterministicTest` has two cases more than the plan lists: the violation as the failure itself, and the violation three causes deep.",
            "why": "Quality Review 1 found the causes of a failure tested at one depth alone.",
            "when": "Quality Review 1 fixes",
            "ref": "4e4994a",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`ValidatorFailureComponentTest` has a third test, which the plan does not list: with isolated projects off, the plugin itself throws the same failure on as it is, and keeps its cause.",
            "why": "Quality Review 2 found that no test applies the plugin with isolated projects off and the same violation thrown.",
            "when": "Quality Review 2 fixes",
            "ref": "4e4994a",
            "link": "final-implementation.md#deviations"
          }
        ],
        "commits": [
          "4e4994a",
          "36e04f0"
        ]
      }
    },
    {
      "id": "readme",
      "group": "Documents",
      "name": "The README's account of a root library",
      "system": "jvm-library-plugin",
      "where": "`README.md`, The JVM library plugin",
      "gap": {
        "kind": "bug",
        "summary": "The README promises what fails under isolated projects. It says that a library in the root project with a plain project below it works, with no condition. Its two limits of the validator do not include this one.",
        "evidence": [
          "`README.md:290-293` — the limits, and the sentence on a root library"
        ],
        "source": "#37",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37"
      },
      "options": [
        {
          "id": "in-the-two-limits",
          "name": "Say it in the item on the validator's two limits",
          "verdict": "accepted",
          "summary": "The sentence that promises a root library gains its condition, and the item says what to do.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README says that a library in the root project with a plain project below it, and `ignoredProjects` with it, holds only without isolated projects.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          },
          {
            "text": "It says that with them the plugin fails in any project that has a project below it, whatever that one applies, and that `ignoredProjects` does not help.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          },
          {
            "text": "It gives both ways out: the library in a module of its own with no project below it, or isolated projects off.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          }
        ],
        "defense": "The item promises today what fails under isolated projects. A library that reads it before it lays out its modules does not meet the failure.",
        "steps": [
          {
            "id": "item",
            "what": "Extend the item on the validator's two limits.",
            "files": [
              "README.md"
            ],
            "link": "plan.md#documents-and-the-version"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §1, §3",
        "link": "plan.md#documents-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "README.md"
        ],
        "commits": [
          "0526fb6"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "The README's item on the validator's two limits says that a library in the root project with a plain project below it, and `ignoredProjects` with it, works only without isolated projects.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "as-planned",
            "text": "It says that with them the plugin fails in any project that has a project below it, whatever that one applies, and that `ignoredProjects` does not help.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "as-planned",
            "text": "It gives both ways out: the library in a module of its own with no project below it, or isolated projects off.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The changelog's entry for this limit",
      "system": "jvm-library-plugin",
      "where": "`CHANGELOG.md`, [1.0.1]",
      "gap": {
        "kind": "missing",
        "summary": "The changelog says nothing of this limit. The section of 1.0.1, the release that waits for this fix, holds four fixes, none on the JVM library plugin.",
        "evidence": [
          "`CHANGELOG.md:19-30` — `### Fixed` of 1.0.1 and its four entries (#73, #63, #46, #57)",
          "`gradle.properties:6` — `version=1.0.1`"
        ],
        "source": "#65, architecture §10.2",
        "link": "../../../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies"
      },
      "options": [
        {
          "id": "in-1-0-1",
          "name": "An entry under `### Fixed` of 1.0.1",
          "verdict": "accepted",
          "summary": "The fix joins the section of the release that is set and not yet out.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3, §6"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Under `### Fixed` of `1.0.1` the changelog says that the plugin, which fails with isolated projects in a project that has projects below it, now says why and what to do.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          },
          {
            "text": "No version line moves: `gradle.properties` names `1.0.1` already, and it is not published.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          }
        ],
        "defense": "The entry says that the failure stays and only its message is new, so nobody reads it as the end of the limit.",
        "steps": [
          {
            "id": "entry",
            "what": "Write the entry.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#documents-and-the-version"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §3, §6",
        "link": "plan.md#documents-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "commits": [
          "0526fb6"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "Under `### Fixed` of `## [1.0.1]` the changelog says that the plugin, which fails with isolated projects in a project that has projects below it, now says why and what to do.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          },
          {
            "state": "as-planned",
            "text": "No version line moved. The fix goes out with `1.0.1`, which Maven Central does not serve yet.",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The failure (section 3). `BuildJvmLibraryPlugin` takes `BuildFeatures` by injection and applies the validator after its other plugins, in `applyValidator`. Where that fails, it throws what `explainValidatorFailure`, in `ValidatorFailure.kt`, gives. With isolated projects on, a project below, and an `InvalidUserCodeException` as the failure or one of its causes, that is a `GradleScriptException` with the plan's message and the failure as its cause; otherwise it is the failure itself. A build that passes reads neither the feature nor the child projects. The API dump is unchanged. · The tests …",
              "hash": "d53a9082f3c6"
            }
          }
        ]
      }
    },
    {
      "id": "landed-record",
      "group": "Documents",
      "name": "The record of the unit that built the plugin",
      "system": "jvm-library-plugin",
      "where": "`plan.md` and `consequences.md` of #7",
      "gap": {
        "kind": "debt",
        "summary": "The plugin's own record says that such a library works. Its plan says so twice, in the current state and among the risks, and neither place names isolated projects as an exception. Its known gaps cover only library projects below one another.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.md:253` — section 2, the root library works",
          "`docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.md:3545` — section 10, the same",
          "`docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md:207-209` — the known gap, on library projects alone"
        ],
        "source": "#7, plan §2 and §10; consequences §8",
        "link": "../consequences.md#8-known-gaps"
      },
      "options": [
        {
          "id": "add-to-the-record",
          "name": "Add to #7's consequences once the fix is built",
          "verdict": "accepted",
          "summary": "A known gap, a note on the plan's statement and a follow-up, each naming this fix. #7's plan stays as it landed.",
          "link": "plan.md#documents-and-the-version",
          "source": "plan.md §3"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Once the fix is built, #7's consequences take the limit as a known gap.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          },
          {
            "text": "They say that the statement of #7's plan on a library in the root project with a plain project below it holds only without isolated projects.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          },
          {
            "text": "They take as a follow-up that #19 removes the message and its tests with the validator.",
            "ref": "plan.md#documents-and-the-version",
            "label": "§3, Documents and the version",
            "excerpt": {
              "ref": "plan.md#documents-and-the-version",
              "heading": "Documents and the version",
              "paragraph": "`README.md`, the bullet \"Two limits, both of the validator\" of \"The JVM library plugin\" (`:290-300`): that a library in the root project with a plain project below it works holds only without isolated projects. After \"leaves the lower project out of the check\" (`:293`) it adds: \"Both hold without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no project below it, or turn isolated projects off.\" · `CHANGELOG.md`, `## [1.0.1]`, …",
              "hash": "4bae6bd5e525"
            }
          }
        ],
        "defense": "The record of the plugin is where a later change to it looks, #19 first among them.",
        "steps": [
          {
            "id": "entries",
            "what": "Write the three entries once the fix is built.",
            "files": [
              "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md"
            ],
            "link": "plan.md#documents-and-the-version"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §1, §3",
        "link": "plan.md#documents-and-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md"
        ],
        "commits": [
          "0526fb6"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "Section 8 of #7's record has the limit as a known gap: with isolated projects the plugin cannot be applied to a project that has projects below it.",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "Library projects below one another do not work. `:core` and `:core:extra`, both with the plugin, fail while the build is configured, with the validator's message. Modules side by side work. The README says so, and [#19][i19] ends it. · A floor above 22 needs a line in the library's script. Without it the compile passes and `apiBuild` fails with \"Unsupported class file major version\", because the validator reads class files with a version of ASM that knows Java up to 22. The README has the line, and [#19][i19] ends the need for it. · A misspelled marker leaves nothing out, without a word. A …",
              "hash": "cca3331ca502"
            }
          },
          {
            "state": "as-planned",
            "text": "A correction there says that what #7's plan states of a library in the root project with a plain project below it holds only without isolated projects.",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "Library projects below one another do not work. `:core` and `:core:extra`, both with the plugin, fail while the build is configured, with the validator's message. Modules side by side work. The README says so, and [#19][i19] ends it. · A floor above 22 needs a line in the library's script. Without it the compile passes and `apiBuild` fails with \"Unsupported class file major version\", because the validator reads class files with a version of ASM that knows Java up to 22. The README has the line, and [#19][i19] ends the need for it. · A misspelled marker leaves nothing out, without a word. A …",
              "hash": "cca3331ca502"
            }
          },
          {
            "state": "as-planned",
            "text": "Section 7 of the record has the follow-up for #19: the message and its tests go with the validator, and #37 then closes.",
            "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The other follow-ups of `plan.md` section 13 are the two limits of the validator, which [#19][i19] ends (section 8), and two that this unit carries on, R-30's sentence and the plugin-test job's time (section 6).",
              "hash": "895bc28c8e30"
            }
          }
        ]
      }
    },
    {
      "id": "validator-reach",
      "group": "Left for later",
      "name": "The validator's reach into the projects below",
      "system": "jvm-library-plugin",
      "where": "the binary-compatibility validator, which the plugin applies",
      "gap": {
        "kind": "debt",
        "summary": "The cause is in the validator, and only another tool ends it. #19 moves the check to the Kotlin plugin's own ABI validation. It waits for a Kotlin release that offers that validation without an opt-in. Until then a root library with a project below it cannot be built with isolated projects on.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.md:251-252` — the validator configures the project it is applied in and every project below it",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:1088-1089` — #19 closes the rest of this issue"
        ],
        "source": "#19; #65, architecture §10.3",
        "link": "../../../65-roadmap-after-1-0-0/architecture.md#103-what-waits-and-for-what"
      },
      "options": [
        {
          "id": "leave-to-19",
          "name": "Leave the limit to #19",
          "verdict": "accepted",
          "summary": "The plugin goes on applying the validator, and only the message of the failure changes until #19 replaces it.",
          "link": "plan.md#5-risks-and-edge-cases",
          "source": "plan.md §5, §6"
        },
        {
          "id": "ignored-projects",
          "name": "Leave the lower projects out with the validator's `ignoredProjects`",
          "verdict": "declined",
          "summary": "The validator's own setting for a project it should not check.",
          "why": "The validator has reached the lower project before a script can set it, so the build fails all the same.",
          "link": "plan.md#2-root-cause",
          "source": "plan.md §2"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The limit stays until #19 takes the validator away; this fix changes the message alone.",
            "ref": "plan.md#5-risks-and-edge-cases",
            "excerpt": {
              "ref": "plan.md#5-risks-and-edge-cases",
              "heading": "5. Risks and edge cases",
              "paragraph": "The message rests on Gradle refusing the access as the plugin is applied, as 9.7.1 does. Where Gradle defers the violations, in its diagnostics mode and on 8.14.9, which is older than the framework is tested on, the build ends as today, with Gradle's list of them; on 8.14.9 the warn mode still passes. A later Gradle that defers them, or throws another type, brings back today's message, and the integration tests then fail. · A script that applies the validator itself, ahead of this plugin, fails as the validator is applied, with Gradle's message alone. · The limit stays. Only the message …",
              "hash": "ad28e53c13f1"
            }
          },
          {
            "text": "#37 stays open after this change, and #19 ends it.",
            "ref": "plan.md#6-version-control",
            "excerpt": {
              "ref": "plan.md#6-version-control",
              "heading": "6. Version control",
              "paragraph": "Branch: `fix/issue-37-isolated-projects-root-library`, base `main`. · One `fix:` change, scoped `build-jvm-library`: the two sources, the two test classes, `README.md`, `CHANGELOG.md` and this plan. Maven Central does not serve `1.0.1` yet, so the change rides it. · The issue stays open: the pull request refers to it (`Refs #37`) and does not close it, since [#19][i19] ends the limit.",
              "hash": "55846a0eddce"
            }
          }
        ],
        "defense": "The validator configures every project below its own as it is applied, and no setting reaches it in time. Only another tool ends that.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until then a library in a project with projects below it cannot be built with isolated projects on, unless Gradle is told to ignore the violations."
        ],
        "source": "plan.md §2, §5, §6",
        "link": "plan.md#5-risks-and-edge-cases"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md"
        ],
        "commits": [
          "4e4994a",
          "0526fb6"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "The limit stays. The change gives the failure its message and leaves the validator as it was.",
            "ref": "../consequences.md#8-known-gaps",
            "excerpt": {
              "ref": "../consequences.md#8-known-gaps",
              "heading": "8. Known gaps",
              "paragraph": "Library projects below one another do not work. `:core` and `:core:extra`, both with the plugin, fail while the build is configured, with the validator's message. Modules side by side work. The README says so, and [#19][i19] ends it. · A floor above 22 needs a line in the library's script. Without it the compile passes and `apiBuild` fails with \"Unsupported class file major version\", because the validator reads class files with a version of ASM that knows Java up to 22. The README has the line, and [#19][i19] ends the need for it. · A misspelled marker leaves nothing out, without a word. A …",
              "hash": "cca3331ca502"
            }
          },
          {
            "state": "as-planned",
            "text": "#37 stays open, and its rest waits for #19.",
            "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "../consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The other follow-ups of `plan.md` section 13 are the two limits of the validator, which [#19][i19] ends (section 8), and two that this unit carries on, R-30's sentence and the plugin-test job's time (section 6).",
              "hash": "895bc28c8e30"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "With isolated projects on, a library in a project that has projects below it still fails while it is configured. From `1.0.1` on the failure names the project, says why and gives both ways out. No build that passes today fails, and no setting, task name or API changes. This is the interim part of #37: the limit itself remains, and the issue stays open until #19 ends it.",
    "release": {
      "bump": "none",
      "rides": "1.0.1",
      "note": "`gradle.properties` named `1.0.1` already, so no version line moved"
    },
    "none": null,
    "downstream": [
      {
        "who": "Libraries built with isolated projects, in a project that has projects below it",
        "kind": "consumer",
        "system": null,
        "effect": "additive",
        "summary": "The build fails as before. Its failure now carries the plugin's message, with Gradle's own as the cause. Gradle's message still stands alone where Gradle defers the violations, as in its diagnostics mode, and where a script applies the validator ahead of the plugin.",
        "link": "../consequences.md#8-known-gaps"
      },
      {
        "who": "Every other library built with the framework",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "Nothing changes, also where Gradle is told to ignore the violations of isolated projects. Any other failure of the validator is thrown on as it is.",
        "link": "final-implementation.md#acceptance"
      }
    ],
    "adaptation": [
      {
        "who": "Libraries that meet the failure",
        "need": "optional",
        "system": null,
        "summary": "To build with isolated projects, move the library into a module of its own with no project below it; otherwise turn isolated projects off. For two library projects one below the other only the first helps: without isolated projects they fail too, on a limit of the validator the README states. Neither limit is new, and #19 ends both.",
        "link": "../consequences.md#8-known-gaps"
      },
      {
        "who": "Every other library built with the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to adopt.",
        "link": "final-implementation.md#acceptance"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "final-implementation.md; #7's consequences.md §7, §8; plan.md §1, §3, §5, §6",
    "link": "final-implementation.md#as-built",
    "changes": [
      {
        "entry": "adaptation.0",
        "what": "Turning isolated projects off is no way out for two library projects one below the other: they then fail on the validator's other limit. The known gaps now say so.",
        "why": "The plan gave both ways out without that case. It was written down when the limit was recorded in #7's known gaps.",
        "when": "Document",
        "ref": "0526fb6",
        "link": "../consequences.md#8-known-gaps"
      }
    ],
    "dump": {
      "computed": {
        "base": "f72c54b",
        "merge": "e2f198c",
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
    "base": "origin/main",
    "updated": "2026-12-27T06:25:43Z",
    "added": [
      {
        "class": "ValidatorFailureDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/ValidatorFailureDeterministicTest.kt",
        "tests": 6,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "root-library",
          "root-library-test"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      },
      {
        "class": "RefusalsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/RefusalsGatingTest.kt",
        "tests": 1,
        "rows": [
          "root-library-test"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      },
      {
        "class": "ValidatorFailureComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ValidatorFailureComponentTest.kt",
        "tests": 3,
        "rows": [
          "root-library-test"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      }
    ],
    "amended": [
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt",
        "tests": 3,
        "stage": "fix",
        "rows": [
          "root-library",
          "root-library-test"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      },
      {
        "class": "ApiValidationIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      },
      {
        "class": "CompilationIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      },
      {
        "class": "FrameworkVersionIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      },
      {
        "class": "InvalidSettingIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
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
          "pass": 3,
          "at": "2026-12-27T06:25:43Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-base": {
          "gating": 5,
          "component": 6,
          "integration": 7,
          "deterministic": 1
        },
        "build-catalog": {
          "gating": 5
        },
        "build-logic": {
          "gating": 11,
          "component": 13,
          "integration": 2,
          "deterministic": 6,
          "nonfunctional": 2
        },
        "markers-core": {
          "gating": 3,
          "component": 1,
          "e2e": 2
        },
        "test-harness": {
          "gating": 4,
          "component": 14,
          "integration": 7,
          "deterministic": 14,
          "nonfunctional": 10
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 19,
      "title": "The Kotlin Gradle plugin's own ABI validation",
      "note": "It ends the limit with the validator, removes the message and its tests, and closes #37 (plan.md §3, §6)."
    }
  ],
  "documents": [
    {
      "label": "The roadmap's units, in order",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is in unit 5, `first-fixes`, with #63 and #73"
    },
    {
      "label": "The releases the order implies",
      "path": "../../../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies",
      "note": "the unit is one fix release, 1.0.1"
    },
    {
      "label": "The plan that built the binary-compatibility check",
      "path": "../plan.md#58-the-binary-compatibility-check",
      "note": "#7, whose work this fixes"
    },
    {
      "label": "The plugin's known gaps",
      "path": "../consequences.md#8-known-gaps",
      "note": "#7's record: library projects below one another, and what else the plugin does not do"
    }
  ],
  "notes": {},
  "issueBoards": {
    "1": "../../dashboard.html",
    "7": "../dashboard.html",
    "46": "../../5-ci/46-nested-builds-maven-central-429/dashboard.html",
    "57": "../../3-repository-build/57-own-release-guard/dashboard.html",
    "63": "../../9-published-output-checks/63-umbrella-missing-module-folder/dashboard.html",
    "65": "../../../65-roadmap-after-1-0-0/dashboard.html",
    "73": "../../9-published-output-checks/73-java-floor-versioned-classes/dashboard.html"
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
