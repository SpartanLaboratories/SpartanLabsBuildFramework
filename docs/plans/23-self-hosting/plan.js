/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 23,
  "slug": "23-self-hosting",
  "folder": "docs/plans/23-self-hosting",
  "kind": "issue",
  "title": "The latest release builds two of the framework's own modules",
  "issueTitle": "test-harness and acceptance-tests built by the latest release",
  "function": "Until now `build-logic` builds every module of this repository, so nothing here uses the framework as Maven Central serves it. This change has the framework's latest release build the two modules that are never published, `test-harness` and `acceptance-tests`, through its JVM library plugin, applied as the README tells a library to. The settings name the release once, at one exact version, and Dependabot may move that version. `build-logic` builds every other module and takes nothing from a release. Everything the two modules' tests check today is still checked, and no published file and no version changes. The change also marks, in the older documents, what the release of 2026-12-24 settled. It is follow-up F10 of the framework's design, #1, and a unit of the roadmap, #65.",
  "status": "built",
  "sized": "2026-12-26T01:04:40Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-23-self-hosting",
  "baseline": {
    "ref": "main",
    "sha": "c60fbcfb0710c4a1b5a2541010d76f10a8b9ace3",
    "date": "2026-12-25"
  },
  "asBuilt": {
    "sha": "c9b3b6aebef5d44871065e3739eae297e5d45912",
    "merge": "c9b3b6aebef5d44871065e3739eae297e5d45912",
    "pr": 81,
    "date": "2026-12-26",
    "at": "2026-12-26T05:40:44Z",
    "footprint": {
      "computed": {
        "base": "c60fbcf",
        "merge": "c9b3b6a",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 75,
        "add": 35899,
        "del": 2844,
        "byKind": {
          "tests": {
            "files": 7,
            "add": 306,
            "del": 46
          },
          "dump": {
            "files": 1,
            "add": 0,
            "del": 0
          },
          "build": {
            "files": 6,
            "add": 102,
            "del": 53
          },
          "documents": {
            "files": 16,
            "add": 3907,
            "del": 31
          },
          "boards": {
            "files": 45,
            "add": 31584,
            "del": 2714
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 59,
          "add": 35431,
          "del": 2731,
          "kinds": {
            "documents": 3864,
            "boards": 34298
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 26,
              "add": 33783,
              "del": 2053,
              "kinds": {
                "documents": 3864,
                "boards": 31972
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/23-self-hosting/",
                  "files": 7,
                  "add": 22976,
                  "del": 0,
                  "kinds": {
                    "documents": 3765,
                    "boards": 19211
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/23-self-hosting/superseded/",
                      "files": 1,
                      "add": 1619,
                      "del": 0,
                      "kinds": {
                        "documents": 1619
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/65-roadmap-after-1-0-0/",
                  "files": 5,
                  "add": 4909,
                  "del": 1035,
                  "kinds": {
                    "documents": 18,
                    "boards": 5926
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 11,
                  "add": 3626,
                  "del": 510,
                  "kinds": {
                    "documents": 81,
                    "boards": 4055
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/5-ci/",
                      "files": 3,
                      "add": 3559,
                      "del": 496,
                      "kinds": {
                        "boards": 4055
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/14-first-release/",
                      "files": 1,
                      "add": 11,
                      "del": 7,
                      "kinds": {
                        "documents": 18
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/",
                      "files": 1,
                      "add": 4,
                      "del": 1,
                      "kinds": {
                        "documents": 5
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/",
                      "files": 1,
                      "add": 2,
                      "del": 2,
                      "kinds": {
                        "documents": 4
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 1,
                      "add": 3,
                      "del": 1,
                      "kinds": {
                        "documents": 4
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
                      "path": "docs/plans/1-jvm-build-framework/4-test-harness/",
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
              "files": 33,
              "add": 1648,
              "del": 678,
              "kinds": {
                "boards": 2326
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/base-plugin/",
                  "files": 4,
                  "add": 296,
                  "del": 106,
                  "kinds": {
                    "boards": 402
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-harness/",
                  "files": 4,
                  "add": 248,
                  "del": 128,
                  "kinds": {
                    "boards": 376
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 4,
                  "add": 206,
                  "del": 92,
                  "kinds": {
                    "boards": 298
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 4,
                  "add": 236,
                  "del": 58,
                  "kinds": {
                    "boards": 294
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/version-catalog/",
                  "files": 4,
                  "add": 202,
                  "del": 28,
                  "kinds": {
                    "boards": 230
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 4,
                  "add": 138,
                  "del": 84,
                  "kinds": {
                    "boards": 222
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/continuous-integration/",
                  "files": 4,
                  "add": 80,
                  "del": 34,
                  "kinds": {
                    "boards": 114
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "acceptance-tests/",
          "files": 5,
          "add": 144,
          "del": 41,
          "kinds": {
            "tests": 133,
            "dump": 0,
            "build": 52
          },
          "system": "acceptance-tests",
          "children": [
            {
              "path": "acceptance-tests/src/",
              "files": 3,
              "add": 112,
              "del": 21,
              "kinds": {
                "tests": 133
              },
              "system": "acceptance-tests",
              "children": [
                {
                  "path": "acceptance-tests/src/test/",
                  "files": 3,
                  "add": 112,
                  "del": 21,
                  "kinds": {
                    "tests": 133
                  },
                  "system": "acceptance-tests",
                  "children": [
                    {
                      "path": "acceptance-tests/src/test/kotlin/",
                      "files": 3,
                      "add": 112,
                      "del": 21,
                      "kinds": {
                        "tests": 133
                      },
                      "system": "acceptance-tests"
                    }
                  ]
                }
              ]
            },
            {
              "path": "acceptance-tests/api/",
              "files": 1,
              "add": 0,
              "del": 0,
              "kinds": {
                "dump": 0
              },
              "system": "acceptance-tests"
            }
          ]
        },
        {
          "path": "test-harness/",
          "files": 3,
          "add": 131,
          "del": 34,
          "kinds": {
            "tests": 105,
            "build": 60
          },
          "system": "test-harness",
          "children": [
            {
              "path": "test-harness/src/",
              "files": 2,
              "add": 96,
              "del": 9,
              "kinds": {
                "tests": 105
              },
              "system": "test-harness",
              "children": [
                {
                  "path": "test-harness/src/test/",
                  "files": 2,
                  "add": 96,
                  "del": 9,
                  "kinds": {
                    "tests": 105
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/test/kotlin/",
                      "files": 2,
                      "add": 96,
                      "del": 9,
                      "kinds": {
                        "tests": 105
                      },
                      "system": "test-harness"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 3,
          "add": 101,
          "del": 18,
          "kinds": {
            "tests": 114,
            "build": 5
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 2,
              "add": 98,
              "del": 16,
              "kinds": {
                "tests": 114
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 2,
                  "add": 98,
                  "del": 16,
                  "kinds": {
                    "tests": 114
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 2,
                      "add": 98,
                      "del": 16,
                      "kinds": {
                        "tests": 114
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
          "add": 14,
          "del": 0,
          "kinds": {
            "build": 14
          },
          "system": "repository-build"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/23-self-hosting/dashboard.html",
          "add": 10210,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/plan.js",
          "add": 4502,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/plan.json",
          "add": 4499,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/dashboard.html",
          "add": 1638,
          "del": 348,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/plan.js",
          "add": 1628,
          "del": 342,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/plan.json",
          "add": 1628,
          "del": 342,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/plan.md",
          "add": 1816,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/superseded/plan-2026-12-25.md",
          "add": 1619,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/dashboard.html",
          "add": 1187,
          "del": 166,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/plan.js",
          "add": 1186,
          "del": 165,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/46-nested-builds-maven-central-429/plan.json",
          "add": 1186,
          "del": 165,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 760,
          "del": 170,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 756,
          "del": 169,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 756,
          "del": 169,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/index.html",
          "add": 148,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/consequences.md",
          "add": 199,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 121,
          "del": 74,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/index.html",
          "add": 124,
          "del": 64,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/content.json",
          "add": 140,
          "del": 45,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/content.json",
          "add": 114,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 103,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 118,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 95,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/23-self-hosting/final-implementation.md",
          "add": 131,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/content.json",
          "add": 107,
          "del": 21,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/acceptance-tests/content.json",
          "add": 91,
          "del": 34,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/index.html",
          "add": 101,
          "del": 14,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 69,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "add": 93,
          "del": 11,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/version-catalog/content.json",
          "add": 92,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/content.json",
          "add": 54,
          "del": 28,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 54,
          "del": 14,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/build.gradle.kts",
          "add": 35,
          "del": 25,
          "bin": false,
          "kind": "build",
          "system": "test-harness"
        },
        {
          "path": "docs/dashboards/continuous-integration/index.html",
          "add": 40,
          "del": 17,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/build.gradle.kts",
          "add": 32,
          "del": 20,
          "bin": false,
          "kind": "build",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
          "add": 41,
          "del": 11,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/dashboards/continuous-integration/content.json",
          "add": 34,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/LoggingProviderGatingTest.kt",
          "add": 43,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/architecture.md",
          "add": 41,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
          "add": 28,
          "del": 10,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
          "add": 28,
          "del": 9,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 13,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/workspace.dsl",
          "add": 11,
          "del": 10,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/14-first-release/consequences.md",
          "add": 11,
          "del": 7,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": ".github/dependabot.yml",
          "add": 14,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/base-plugin/state.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/architecture.md",
          "add": 13,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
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
          "path": "build.gradle.kts",
          "add": 9,
          "del": 3,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        }
      ],
      "rest": {
        "files": 25,
        "add": 99,
        "del": 73
      }
    }
  },
  "systems": [
    {
      "slug": "test-harness",
      "name": "Test harness",
      "status": "built",
      "board": "docs/dashboards/test-harness/index.html",
      "slot": 8
    },
    {
      "slug": "acceptance-tests",
      "name": "Acceptance tests",
      "status": "built",
      "board": "docs/dashboards/acceptance-tests/index.html",
      "slot": 9
    },
    {
      "slug": "repository-build",
      "name": "Repository build",
      "status": "built",
      "board": "docs/dashboards/repository-build/index.html",
      "slot": 1
    },
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "status": "built",
      "board": "docs/dashboards/continuous-integration/index.html",
      "slot": 10
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-26T19:43:16Z",
    "updated": "2026-12-26T19:43:16Z",
    "detail": "Landed in PR #81.",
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
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-26T03:36:47Z"
    },
    "stages": [
      {
        "id": "release",
        "name": "The release the build takes",
        "state": "done",
        "rows": [
          "release-name",
          "carried-tools",
          "dependabot",
          "gating-tests"
        ],
        "brief": "The settings name the framework's latest release, the root script loads its JVM library plugin with the tools it brings, and Dependabot may move the version.",
        "kind": "work",
        "steps": [
          {
            "id": "release-settings",
            "name": "Import the released catalog",
            "state": "done",
            "finished": "2026-12-26T02:37:20Z"
          },
          {
            "id": "release-root",
            "name": "Load the plugin and its tools",
            "state": "done",
            "finished": "2026-12-26T02:37:29Z"
          },
          {
            "id": "release-dependabot",
            "name": "Let Dependabot move the version",
            "state": "done",
            "finished": "2026-12-26T02:37:35Z"
          },
          {
            "id": "release-gating",
            "name": "Hold the three by gating tests",
            "state": "done",
            "finished": "2026-12-26T02:39:10Z"
          }
        ],
        "started": "2026-12-26T02:33:53Z",
        "finished": "2026-12-26T02:39:10Z",
        "report": "The settings import the framework's catalog at 1.0.0, the root script loads its JVM library plugin with detekt and the validator, and Dependabot may move that version alone. The build passes with all 230 tests of build-logic, four of them new."
      },
      {
        "id": "harness",
        "name": "The test harness on the release",
        "state": "done",
        "rows": [
          "test-harness-script",
          "test-sets",
          "gating-tests"
        ],
        "brief": "The release builds `test-harness`, with each of its settings kept or its change named.",
        "kind": "work",
        "steps": [
          {
            "id": "harness-script",
            "name": "Write the module's script",
            "state": "done",
            "finished": "2026-12-26T02:39:21Z"
          },
          {
            "id": "harness-gating",
            "name": "Hold the script by gating tests",
            "state": "done",
            "finished": "2026-12-26T02:39:47Z"
          }
        ],
        "started": "2026-12-26T02:39:10Z",
        "finished": "2026-12-26T02:39:47Z",
        "report": "The framework's latest release builds test-harness. Its settings are kept, or their change is named in the plan, and explicit API mode, the API check and detekt are switched off in its script. The build passes with all 304 tests of the module, two of them new."
      },
      {
        "id": "acceptance",
        "name": "The acceptance tests on the release",
        "state": "done",
        "rows": [
          "acceptance-tests-script",
          "test-sets",
          "gating-tests"
        ],
        "brief": "The release builds `acceptance-tests`, whose tests still take the framework from this source.",
        "kind": "work",
        "steps": [
          {
            "id": "acceptance-script",
            "name": "Write the module's script",
            "state": "done",
            "finished": "2026-12-26T02:39:58Z"
          },
          {
            "id": "acceptance-dump",
            "name": "Commit the empty API dump",
            "state": "done",
            "finished": "2026-12-26T02:40:07Z"
          },
          {
            "id": "acceptance-gating",
            "name": "Hold the script by gating tests",
            "state": "done",
            "finished": "2026-12-26T02:40:18Z"
          }
        ],
        "started": "2026-12-26T02:39:47Z",
        "finished": "2026-12-26T02:40:18Z",
        "report": "The framework's latest release builds acceptance-tests, whose tests still take the framework from this source. Only detekt is switched off, and the module's empty API dump is in place. The build passes with all 7 tests of the module under check, one of them new."
      },
      {
        "id": "prose",
        "name": "The contributors' guide and the changelog",
        "state": "done",
        "rows": [
          "contributors-guide"
        ],
        "brief": "The guide says which modules the latest release builds and how its version moves.",
        "kind": "work",
        "steps": [
          {
            "id": "prose-contributing",
            "name": "Write the guide's section and correct its rows",
            "state": "done",
            "finished": "2026-12-26T02:40:32Z"
          },
          {
            "id": "prose-changelog",
            "name": "Write the changelog's entry",
            "state": "done",
            "finished": "2026-12-26T02:41:01Z"
          }
        ],
        "started": "2026-12-26T02:40:18Z",
        "finished": "2026-12-26T02:41:01Z",
        "report": "The contributors' guide says which modules the latest release builds, how its version moves and which tools load once for the whole build, and the changelog has the entry of this change."
      },
      {
        "id": "marks",
        "name": "The marks on the older documents",
        "state": "done",
        "rows": [
          "older-documents"
        ],
        "brief": "The older documents say what the first release settled and where the release is named.",
        "kind": "work",
        "steps": [
          {
            "id": "marks-design",
            "name": "Mark the framework's design",
            "state": "done",
            "finished": "2026-12-26T02:41:18Z"
          },
          {
            "id": "marks-units",
            "name": "Mark the units' consequences",
            "state": "done",
            "finished": "2026-12-26T02:41:18Z"
          },
          {
            "id": "marks-roadmap",
            "name": "Mark the roadmap",
            "state": "done",
            "finished": "2026-12-26T02:41:18Z"
          }
        ],
        "started": "2026-12-26T02:41:01Z",
        "finished": "2026-12-26T02:41:20Z",
        "report": "Ten older documents carry 30 dated marks: what the release of 2026-12-24 settled, where the release is named, and which rows are closed. The roadmap's unit reads as landed. Every link of the marked documents resolves."
      },
      {
        "id": "verification",
        "name": "The verification",
        "state": "done",
        "rows": [],
        "brief": "Both modules pass every test on the release, and no published file has changed.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "./gradlew build",
            "state": "done",
            "finished": "2026-12-26T02:41:46Z"
          },
          {
            "id": "verify-docs",
            "name": "The API reference",
            "state": "done",
            "finished": "2026-12-26T02:42:17Z"
          },
          {
            "id": "verify-nested",
            "name": "The nested-build sets of both modules",
            "state": "done",
            "finished": "2026-12-26T02:57:37Z"
          },
          {
            "id": "verify-published",
            "name": "The published files, compared",
            "state": "done",
            "finished": "2026-12-26T02:42:43Z"
          },
          {
            "id": "verify-fault",
            "name": "A named set without a test fails",
            "state": "done",
            "finished": "2026-12-26T02:44:21Z"
          }
        ],
        "started": "2026-12-26T02:41:20Z",
        "finished": "2026-12-26T02:57:48Z",
        "report": "The build, the API reference and the nested-build sets of both modules pass: 304, 50 and 34 tests in test-harness, 7, 72 and 3 in acceptance-tests, none failed or skipped. The five published modules give the same 41 files as before. A named set without a test fails, as does each other fault put in on purpose.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 2,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 2's findings",
          "state": "done",
          "started": "2026-12-26T04:13:16Z",
          "finished": "2026-12-26T04:15:42Z",
          "report": "The documents say exactly which steps Dependabot does not make, and the two older places have their marks. The tests pass."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-26T19:43:16Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T01:04:40Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-26T01:04:40Z",
          "ended": "2026-12-26T01:12:12Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-26T01:04:40Z"
          },
          "detail": "The two unpublished modules move onto the released JVM library plugin. The carried-over settings of the test harness and the rows only a release could settle are part of the work."
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T01:12:12Z",
          "ended": "2026-12-26T02:33:53Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-26T02:31:52Z"
          },
          "detail": "The consequences are recorded: no published file changes, the framework's latest release builds two of this repository's modules from now on, and six follow-ups are listed, first the conventions those two modules still switch off.",
          "plan": {
            "state": "writing",
            "since": "2026-12-26T01:12:12Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-26T01:12:12Z",
                "finished": "2026-12-26T02:18:45Z",
                "report": "The plan is drafted whole: the exact text of every changed file, each setting of the test harness kept or its change named, the marks on ten older documents, the tests, the runs and the stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-26T02:18:45Z",
                "finished": "2026-12-26T02:25:54Z",
                "report": "The plan is accepted: its text gives exactly the change that was tried, the whole build passes after each of its first three stages, and the check added one more gating test, that build-logic takes nothing from a release.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-26T02:25:54Z",
                "finished": "2026-12-26T02:31:52Z",
                "report": "The consequences are recorded: no published file changes, the framework's latest release builds two of this repository's modules from now on, and six follow-ups are listed, first the conventions those two modules still switch off."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-26T02:31:52Z",
                "finished": "2026-12-26T02:33:53Z",
                "report": "The plan is accepted: the whole change was tried in a copy of the repository, where every check passed and no published file changed."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T02:33:53Z",
          "ended": "2026-12-26T02:33:53Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T02:33:53Z"
          },
          "detail": "The plan is accepted: the whole change was tried in a copy of the repository, where every check passed and no published file changed.",
          "branch": "feat/issue-23-self-hosting"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T02:33:53Z",
          "ended": "2026-12-26T02:58:51Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T02:57:48Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The build, the API reference and the nested-build sets of both modules pass: 304, 50 and 34 tests in test-harness, 7, 72 and 3 in acceptance-tests, none failed or skipped. The five published modules give the same 41 files as before. A named set without a test fails, as does each other fault put in on purpose.",
          "stages": [
            {
              "id": "release",
              "name": "The release the build takes",
              "state": "done",
              "rows": [
                "release-name",
                "carried-tools",
                "dependabot",
                "gating-tests"
              ],
              "brief": "The settings name the framework's latest release, the root script loads its JVM library plugin with the tools it brings, and Dependabot moves the version.",
              "kind": "work",
              "steps": [
                {
                  "id": "release-settings",
                  "name": "Import the released catalog",
                  "state": "done",
                  "finished": "2026-12-26T02:37:20Z"
                },
                {
                  "id": "release-root",
                  "name": "Load the plugin and its tools",
                  "state": "done",
                  "finished": "2026-12-26T02:37:29Z"
                },
                {
                  "id": "release-dependabot",
                  "name": "Let Dependabot move the version",
                  "state": "done",
                  "finished": "2026-12-26T02:37:35Z"
                },
                {
                  "id": "release-gating",
                  "name": "Hold the three by gating tests",
                  "state": "done",
                  "finished": "2026-12-26T02:39:10Z"
                }
              ],
              "started": "2026-12-26T02:33:53Z",
              "finished": "2026-12-26T02:39:10Z",
              "report": "The settings import the framework's catalog at 1.0.0, the root script loads its JVM library plugin with detekt and the validator, and Dependabot may move that version alone. The build passes with all 230 tests of build-logic, four of them new."
            },
            {
              "id": "harness",
              "name": "The test harness on the release",
              "state": "done",
              "rows": [
                "test-harness-script",
                "test-sets",
                "gating-tests"
              ],
              "brief": "The release builds `test-harness`, with each of its settings kept or its change named.",
              "kind": "work",
              "steps": [
                {
                  "id": "harness-script",
                  "name": "Write the module's script",
                  "state": "done",
                  "finished": "2026-12-26T02:39:21Z"
                },
                {
                  "id": "harness-gating",
                  "name": "Hold the script by gating tests",
                  "state": "done",
                  "finished": "2026-12-26T02:39:47Z"
                }
              ],
              "started": "2026-12-26T02:39:10Z",
              "finished": "2026-12-26T02:39:47Z",
              "report": "The framework's latest release builds test-harness. Its settings are kept, or their change is named in the plan, and explicit API mode, the API check and detekt are switched off in its script. The build passes with all 304 tests of the module, two of them new."
            },
            {
              "id": "acceptance",
              "name": "The acceptance tests on the release",
              "state": "done",
              "rows": [
                "acceptance-tests-script",
                "test-sets",
                "gating-tests"
              ],
              "brief": "The release builds `acceptance-tests`, whose tests still take the framework from this source.",
              "kind": "work",
              "steps": [
                {
                  "id": "acceptance-script",
                  "name": "Write the module's script",
                  "state": "done",
                  "finished": "2026-12-26T02:39:58Z"
                },
                {
                  "id": "acceptance-dump",
                  "name": "Commit the empty API dump",
                  "state": "done",
                  "finished": "2026-12-26T02:40:07Z"
                },
                {
                  "id": "acceptance-gating",
                  "name": "Hold the script by gating tests",
                  "state": "done",
                  "finished": "2026-12-26T02:40:18Z"
                }
              ],
              "started": "2026-12-26T02:39:47Z",
              "finished": "2026-12-26T02:40:18Z",
              "report": "The framework's latest release builds acceptance-tests, whose tests still take the framework from this source. Only detekt is switched off, and the module's empty API dump is in place. The build passes with all 7 tests of the module under check, one of them new."
            },
            {
              "id": "prose",
              "name": "The contributors' guide and the changelog",
              "state": "done",
              "rows": [
                "contributors-guide"
              ],
              "brief": "The guide says which modules the latest release builds and how its version moves.",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-contributing",
                  "name": "Write the guide's section and correct its rows",
                  "state": "done",
                  "finished": "2026-12-26T02:40:32Z"
                },
                {
                  "id": "prose-changelog",
                  "name": "Write the changelog's entry",
                  "state": "done",
                  "finished": "2026-12-26T02:41:01Z"
                }
              ],
              "started": "2026-12-26T02:40:18Z",
              "finished": "2026-12-26T02:41:01Z",
              "report": "The contributors' guide says which modules the latest release builds, how its version moves and which tools load once for the whole build, and the changelog has the entry of this change."
            },
            {
              "id": "marks",
              "name": "The marks on the older documents",
              "state": "done",
              "rows": [
                "older-documents"
              ],
              "brief": "The older documents say what the first release settled and where the release is named.",
              "kind": "work",
              "steps": [
                {
                  "id": "marks-design",
                  "name": "Mark the framework's design",
                  "state": "done",
                  "finished": "2026-12-26T02:41:18Z"
                },
                {
                  "id": "marks-units",
                  "name": "Mark the units' consequences",
                  "state": "done",
                  "finished": "2026-12-26T02:41:18Z"
                },
                {
                  "id": "marks-roadmap",
                  "name": "Mark the roadmap",
                  "state": "done",
                  "finished": "2026-12-26T02:41:18Z"
                }
              ],
              "started": "2026-12-26T02:41:01Z",
              "finished": "2026-12-26T02:41:20Z",
              "report": "Ten older documents carry 30 dated marks: what the release of 2026-12-24 settled, where the release is named, and which rows are closed. The roadmap's unit reads as landed. Every link of the marked documents resolves."
            },
            {
              "id": "verification",
              "name": "The verification",
              "state": "done",
              "rows": [],
              "brief": "Both modules pass every test on the release, and no published file has changed.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "./gradlew build",
                  "state": "done",
                  "finished": "2026-12-26T02:41:46Z"
                },
                {
                  "id": "verify-docs",
                  "name": "The API reference",
                  "state": "done",
                  "finished": "2026-12-26T02:42:17Z"
                },
                {
                  "id": "verify-nested",
                  "name": "The nested-build sets of both modules",
                  "state": "done",
                  "finished": "2026-12-26T02:57:37Z"
                },
                {
                  "id": "verify-published",
                  "name": "The published files, compared",
                  "state": "done",
                  "finished": "2026-12-26T02:42:43Z"
                },
                {
                  "id": "verify-fault",
                  "name": "A named set without a test fails",
                  "state": "done",
                  "finished": "2026-12-26T02:44:21Z"
                }
              ],
              "started": "2026-12-26T02:41:20Z",
              "finished": "2026-12-26T02:57:48Z",
              "report": "The build, the API reference and the nested-build sets of both modules pass: 304, 50 and 34 tests in test-harness, 7, 72 and 3 in acceptance-tests, none failed or skipped. The five published modules give the same 41 files as before. A named set without a test fails, as does each other fault put in on purpose.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T02:58:51Z",
          "ended": "2026-12-26T03:36:47Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T02:58:51Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T03:36:47Z",
              "findings": {
                "test": 6,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-26T04:01:27Z",
          "ended": "2026-12-26T04:13:16Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T04:01:27Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T04:13:16Z",
              "findings": {
                "test": 0,
                "code": 3
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/949b5d33/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-26T03:36:47Z",
          "ended": "2026-12-26T04:01:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T04:01:27Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "Every setting the two scripts now carry themselves is held by a gating test, and the guide says which releases are taken by hand. The build passes.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T03:36:47Z",
                "finished": "2026-12-26T04:00:00Z",
                "report": "The plan says which releases Dependabot does not offer and what the new gating tests hold."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T03:36:47Z",
                "finished": "2026-12-26T04:01:27Z",
                "report": "Every setting the two scripts now carry themselves is held by a gating test, and the guide says which releases are taken by hand. The build passes."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-26T04:01:27Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T03:36:47Z",
              "findings": {
                "test": 6,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-26T04:13:16Z",
          "ended": "2026-12-26T04:15:42Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T04:15:42Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The documents say exactly which steps Dependabot does not make, and the two older places have their marks. The tests pass.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-26T04:13:16Z",
                "finished": "2026-12-26T04:15:42Z",
                "report": "The documents say exactly which steps Dependabot does not make, and the two older places have their marks. The tests pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T04:13:16Z",
              "findings": {
                "test": 0,
                "code": 3
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/949b5d33/tests/index.html"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-26T04:15:42Z",
          "ended": "2026-12-26T05:27:33Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "document",
            "at": "2026-12-26T05:23:39Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "The comments read against the standard",
                "state": "done",
                "started": "2026-12-26T04:15:42Z",
                "finished": "2026-12-26T04:28:49Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "The comments corrected",
                "state": "done",
                "started": "2026-12-26T04:28:49Z",
                "finished": "2026-12-26T04:47:49Z"
              },
              {
                "id": "dokka-check",
                "name": "The API reference made",
                "state": "done",
                "finished": "2026-12-26T04:47:49Z"
              },
              {
                "id": "reconcile-plan",
                "name": "The plan's documents brought to the build",
                "state": "done",
                "started": "2026-12-26T04:47:49Z",
                "finished": "2026-12-26T05:06:06Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-26T05:06:06Z"
              },
              {
                "id": "state-boards",
                "name": "The state boards",
                "state": "done",
                "started": "2026-12-26T05:06:06Z",
                "finished": "2026-12-26T05:22:04Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-26T05:22:04Z",
                "finished": "2026-12-26T05:23:39Z"
              }
            ]
          }
        }
      ],
      "merge": [
        {
          "since": "2026-12-26T05:27:33Z",
          "ended": "2026-12-26T19:43:16Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-26T05:27:33Z",
            "note": "merging PR #81"
          },
          "detail": "Merge: merging it in PR #81."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T03:36:47Z",
        "findings": {
          "test": 6,
          "code": 2
        },
        "severity": {
          "minor": 4,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "23-self-hosting/ca070e8d/tests/index.html"
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T04:13:16Z",
        "findings": {
          "test": 0,
          "code": 3
        },
        "severity": {
          "minor": 3,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "23-self-hosting/949b5d33/tests/index.html"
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
          "name": "The comments read against the standard",
          "state": "done",
          "started": "2026-12-26T04:15:42Z",
          "finished": "2026-12-26T04:28:49Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "The comments corrected",
          "state": "done",
          "started": "2026-12-26T04:28:49Z",
          "finished": "2026-12-26T04:47:49Z"
        },
        {
          "id": "dokka-check",
          "name": "The API reference made",
          "state": "done",
          "finished": "2026-12-26T04:47:49Z"
        },
        {
          "id": "reconcile-plan",
          "name": "The plan's documents brought to the build",
          "state": "done",
          "started": "2026-12-26T04:47:49Z",
          "finished": "2026-12-26T05:06:06Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-26T05:06:06Z"
        },
        {
          "id": "state-boards",
          "name": "The state boards",
          "state": "done",
          "started": "2026-12-26T05:06:06Z",
          "finished": "2026-12-26T05:22:04Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T05:22:04Z",
          "finished": "2026-12-26T05:23:39Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "no research of its own: the gaps from plan.md §2 and §8.2, the roadmap's findings and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "no architecture step: the options from plan.md §4 to §9 and the roadmap's findings on this build"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-26",
      "ref": "PR #81",
      "note": "merged as c9b3b6a"
    }
  ],
  "trail": [
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted whole: the exact text of every changed file, each setting of the test harness kept or its change named, the marks on ten older documents, the tests, the runs and the stages."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: its text gives exactly the change that was tried, the whole build passes after each of its first three stages, and the check added one more gating test, that build-logic takes nothing from a release."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are recorded: no published file changes, the framework's latest release builds two of this repository's modules from now on, and six follow-ups are listed, first the conventions those two modules still switch off."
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
      "label": "Branch `feat/issue-23-self-hosting` cut; implementation starts at release"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "release done; harness current: The test harness on the release"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "harness done; acceptance current: The acceptance tests on the release"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "acceptance done; prose current: The contributors' guide and the changelog"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "prose done; marks current: The marks on the older documents"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "marks done; verification current: The verification"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: changes requested, 8 findings (4 minor, 4 other; 6 test, 2 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Plan re-pass for Quality Review 1's findings | Fixes for Quality Review 1's findings"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: changes requested, 3 findings (3 minor; 3 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction of Quality Review 2: Fixes for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The documentation check current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The comments corrected current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The plan's documents brought to the build current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The state boards current"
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
      "label": "Merge: merging it in PR #81",
      "ref": "PR #81"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landed in PR #81, merge c9b3b6a",
      "ref": "PR #81"
    }
  ],
  "rows": [
    {
      "id": "release-name",
      "group": "Code",
      "name": "What names the release",
      "system": "repository-build",
      "where": "settings.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in this build names a release of the framework. The settings import one catalog beside Gradle's own, `buildLibs`, and every convention comes from `build-logic`. A fault in the artifacts Maven Central serves would first show in a library's build.",
        "evidence": [
          "`settings.gradle.kts:16-18`: one catalog, `buildLibs`, beside Gradle's default `libs`",
          "`settings.gradle.kts:1-3`: the header says that the modules' conventions come from the included `build-logic`",
          "`README.md:26-31`: how the README has a library import the released catalog, as `spartan`"
        ],
        "source": "plan.md §2.1, §5.1",
        "link": "plan.md#51-what-names-the-release"
      },
      "options": [
        {
          "id": "settings-import",
          "name": "The released catalog imported in the settings, as `spartan`",
          "verdict": "accepted",
          "summary": "The way the README gives a library, at one exact version. The catalog's entries carry the plugins' versions, so one line names the release for every plugin of the framework this build applies.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "build-catalog-file",
          "name": "An entry in `gradle/build.versions.toml`",
          "verdict": "declined",
          "why": "GitHub refuses Dependabot's change to a catalog file that the settings declare, so nothing would move the version.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "libs-catalog-file",
          "name": "An entry in `gradle/libs.versions.toml`",
          "verdict": "declined",
          "why": "`build-catalog` publishes every entry of that file.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "root-plugins-block",
          "name": "A version for each plugin in the root script's `plugins` block",
          "verdict": "declined",
          "why": "It works, with a version for each plugin and no alias in the modules, where the import names the release once.",
          "source": "the roadmap's findings on this build, §5",
          "link": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#5-what-can-name-the-release"
        },
        {
          "id": "version-range",
          "name": "A range or `+` as the version",
          "verdict": "declined",
          "why": "One commit would build with different releases on different days.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "own-version",
          "name": "The `version` of `gradle.properties`",
          "verdict": "declined",
          "why": "It names what this source is and moves at a release. The two are equal only because nothing has been released since `1.0.0`.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The settings import the framework's published catalog as `spartan`, and that one line names the release for every plugin of the framework this build applies.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "ac7363db2490"
            }
          },
          {
            "text": "The version is one exact release, never a range or `+`.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "ac7363db2490"
            }
          },
          {
            "text": "It is not the `version` of `gradle.properties`, and no test ties the two together or names `1.0.0`.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "ac7363db2490"
            }
          },
          {
            "text": "`build-logic` takes nothing from a release and always builds without one.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "fa46440dcec5"
            }
          }
        ],
        "defense": "The repository's own build, its settings alone. One line names the release, the way the README gives a library, so every plugin of the framework this build applies follows it. A mistake in it shows at once: a version Maven Central does not serve fails every build at its start.",
        "steps": [
          {
            "id": "release-settings",
            "what": "Import the released catalog as `spartan` in the settings.",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "a version Maven Central does not serve fails the build at its start",
            "link": "plan.md#61-settingsgradlekts"
          },
          {
            "id": "release-settings-test",
            "what": "Hold the import to one exact release, and `build-logic` to nothing of one.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "the catalog at `1.+` fails the test",
            "link": "plan.md#67-build-logics-tests"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`: the settings import the catalog of one exact release as `spartan`, and `build-logic` takes nothing from a release"
        ],
        "risks": [
          "A release is taken up late, so a fix or a new setting of the framework reaches the two modules one release late.",
          "The release's version and the `version` of `gradle.properties` are read as one. The comment in the settings and `CONTRIBUTING.md` tell them apart."
        ],
        "source": "plan.md §5.1, §6.1, §10",
        "link": "plan.md#51-what-names-the-release"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The settings import `io.github.spartanlaboratories:build-catalog:1.0.0` as the catalog `spartan`, and no other file of the build names the release.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The version is the one exact release `1.0.0`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "`gradle.properties` is unchanged. The test asks for one exact release version, and names neither `1.0.0` nor the `version` of that file.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "`build-logic` takes nothing from a release, and a gating test holds that.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ],
        "files": [
          "settings.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
        ],
        "changes": [
          {
            "what": "The header of the settings says that the two modules take their JVM library conventions from the release and their nested-build convention from `build-logic`.",
            "why": "The plan's comment gave the release all of their conventions. No statement of the script differs.",
            "when": "Document step",
            "ref": "720237e",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "carried-tools",
      "group": "Code",
      "name": "One copy of each tool the release carries",
      "system": "repository-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "risk",
        "summary": "The root script loads the Kotlin plugin and Dokka alone, so detekt and the binary-compatibility validator reach the modules through `build-logic`. Gradle gives every module the copy the root script loads and hides the one a convention brings, and the release's plugin brings both tools.",
        "evidence": [
          "`build.gradle.kts:6-12`: the root's block, the Kotlin plugin and Dokka",
          "`build-logic/build.gradle.kts:29-30`: detekt and the validator on `build-logic`'s class path",
          "measured with the release's plugin on the root script alone and a newer detekt in `gradle/libs.versions.toml`: every module that has detekt gets the release's older one"
        ],
        "source": "plan.md §5.2",
        "link": "plan.md#52-one-copy-of-each-carried-tool"
      },
      "options": [
        {
          "id": "root-names-both",
          "name": "detekt and the validator named in the root script too",
          "verdict": "accepted",
          "summary": "From this build's own catalog, with `apply false`, beside the release's plugin. Gradle then loads the newer of the two versions, so a tool moved in the file moves for every module at once, as today.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-one-copy-of-each-carried-tool"
        },
        {
          "id": "release-plugin-alone",
          "name": "The release's plugin alone on the root script",
          "verdict": "declined",
          "why": "Every module, the plugin modules and `markers-core` included, would get the release's detekt and validator, and a newer version in `gradle/libs.versions.toml` would do nothing.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-one-copy-of-each-carried-tool"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The root script requests the release's JVM library plugin with `apply false`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "fa46440dcec5"
            }
          },
          {
            "text": "It also names detekt and the binary-compatibility validator from this build's own catalog, with `apply false`, as it already names the Kotlin plugin.",
            "ref": "plan.md#52-one-copy-of-each-carried-tool",
            "excerpt": {
              "ref": "plan.md#52-one-copy-of-each-carried-tool",
              "heading": "5.2 One copy of each carried tool",
              "paragraph": "Gradle gives each module a script class loader whose parent is the root script's. A class the parent has is taken from there. What the root's `plugins {}` block resolves therefore serves every module, and the copy a `build-logic` convention brings to a module is hidden behind it. Within the root's block the usual rule for one class path holds: of two versions the newer wins (`self-hosting-gradle-mechanics.md`, F4). · Today the root names the Kotlin plugin and Dokka, so detekt and the validator come from `build-logic`, at the versions of `gradle/libs.versions.toml`. With the release's plugin …",
              "hash": "3752698c0e1e"
            }
          },
          {
            "text": "A tool moved in `gradle/libs.versions.toml` moves for every module at once, and a version below the release's does nothing.",
            "ref": "plan.md#52-one-copy-of-each-carried-tool",
            "excerpt": {
              "ref": "plan.md#52-one-copy-of-each-carried-tool",
              "heading": "5.2 One copy of each carried tool",
              "paragraph": "Gradle gives each module a script class loader whose parent is the root script's. A class the parent has is taken from there. What the root's `plugins {}` block resolves therefore serves every module, and the copy a `build-logic` convention brings to a module is hidden behind it. Within the root's block the usual rule for one class path holds: of two versions the newer wins (`self-hosting-gradle-mechanics.md`, F4). · Today the root names the Kotlin plugin and Dokka, so detekt and the validator come from `build-logic`, at the versions of `gradle/libs.versions.toml`. With the release's plugin …",
              "hash": "3752698c0e1e"
            }
          }
        ],
        "defense": "Gradle gives every module the copy of a tool that the root script loads, and the release's plugin brings detekt and the validator there. Named beside it from this build's own catalog, the newer of the two versions loads, so a tool still moves for the whole build in one file.",
        "steps": [
          {
            "id": "release-root",
            "what": "Request the release's plugin, detekt and the validator on the root script, none applied.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "with a newer detekt in `gradle/libs.versions.toml`, every module that has detekt gets the newer one",
            "link": "plan.md#62-buildgradlekts"
          },
          {
            "id": "release-root-test",
            "what": "Hold the root's `plugins` block line by line.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "the root script without detekt's line fails the test",
            "link": "plan.md#67-build-logics-tests"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`: the root script loads the release's plugin with the tools it carries, and applies none of them"
        ],
        "risks": [
          "Someone drops the two tools' lines as unused. The gating test and the comment beside them answer it.",
          "A tool set back in `gradle/libs.versions.toml` below the release's version has no effect, and nothing says so."
        ],
        "source": "plan.md §5.2, §6.2, §10",
        "link": "plan.md#52-one-copy-of-each-carried-tool"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The root script requests the release's JVM library plugin with `apply false`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "Beside it stand detekt and the binary-compatibility validator, from `gradle/libs.versions.toml`, with `apply false`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The whole build loads one copy of each tool, the newer of this build's version and the release's.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ],
        "files": [
          "build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
        ]
      }
    },
    {
      "id": "test-harness-script",
      "group": "Code",
      "name": "The test harness on the release",
      "system": "test-harness",
      "where": "test-harness/build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` builds the harness, not a release. The framework's JVM library plugin holds a module to more than the harness meets: explicit API mode, a committed API dump and detekt. The harness also has settings of its own that a new script must carry over.",
        "evidence": [
          "`test-harness/build.gradle.kts:18-22`: the three conventions of `build-logic`",
          "`test-harness/build.gradle.kts:24-42`: Java 17 and API version 2.4, through Kotlin's and Java's own blocks",
          "on `1.0.0` with nothing switched off: 20 declarations with no visibility, no API dump and 344 detekt findings"
        ],
        "source": "plan.md §2.3, §7",
        "link": "plan.md#23-what-the-two-modules-meet-of-it"
      },
      "options": [
        {
          "id": "three-switched-off",
          "name": "The release's plugin, with those three conventions switched off in the script",
          "verdict": "accepted",
          "summary": "Each goes off through the tool's own setting or task, in one region that says why. The nested-build convention stays, and each setting the harness has today is kept or its change is named.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        },
        {
          "id": "detekt-configuration",
          "name": "A detekt configuration of the module's own",
          "verdict": "declined",
          "why": "It would list what no one acts on, and would have to be kept valid against each new detekt.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module applies the release's JVM library plugin by catalog alias first, and `buildframework.nested-build-tests` second.",
            "ref": "plan.md#63-test-harnessbuildgradlekts",
            "excerpt": {
              "ref": "plan.md#63-test-harnessbuildgradlekts",
              "heading": "6.3 `test-harness/build.gradle.kts`",
              "paragraph": "From the top of the file to the end of the region \"test sets\" it becomes the following. The three regions after it, the files the samples copy, the files the gating tests read and the planted variables, stay as they are.",
              "hash": "ef13dbb964f3"
            }
          },
          {
            "text": "The script switches off explicit API mode, the API check and detekt, each through the tool's own setting or task.",
            "ref": "plan.md#54-what-the-sources-do-not-meet",
            "excerpt": {
              "ref": "plan.md#54-what-the-sources-do-not-meet",
              "heading": "5.4 What the sources do not meet",
              "paragraph": "`test-harness` switches off three conventions: explicit API mode (`kotlin { explicitApi = ExplicitApiMode.Disabled }`), the API check (`apiValidation { validationDisabled = true }`) and detekt (every `Detekt` task disabled). `acceptance-tests` switches off detekt alone. Each goes through the tool's own setting or task, in one region of the script that says why. The README names the first as the way to turn the mode off. · `acceptance-tests` keeps explicit API mode and the API check, which cost it nothing: it has no main source. `apiCheck` needs the empty dump `api/acceptance-tests.api`, …",
              "hash": "da1dcd7eae13"
            }
          },
          {
            "text": "Java 17 and Kotlin API version 2.4 stay, set in `spartanBuild`.",
            "ref": "plan.md#53-what-each-module-takes-and-from-where",
            "excerpt": {
              "ref": "plan.md#53-what-each-module-takes-and-from-where",
              "heading": "5.3 What each module takes, and from where",
              "paragraph": "The release's plugin is applied first and the convention second. The convention configures its three tasks by name, whichever plugin registers them (`buildframework.nested-build-tests.gradle.kts:6-9`). · The configurations of both modules were compared before and after: the class paths, their attributes, and each named set's filter, system properties, timeout, launcher and failure on no match are the same. The differences are those that section 7 names. · `java-library` adds a class-folder variant, so the modules that test with the harness compile against its class folder and no longer its …",
              "hash": "c07505ecacfe"
            }
          },
          {
            "text": "Each setting the test harness has today is kept, or its change is named.",
            "ref": "plan.md#7-the-harnesss-settings-carried-over",
            "excerpt": {
              "ref": "plan.md#7-the-harnesss-settings-carried-over",
              "heading": "7. The harness's settings, carried over",
              "paragraph": "Section 12 of the harness's plan lists what the module's script must carry over.",
              "hash": "7fb99d287824"
            }
          }
        ],
        "defense": "The harness is never published, and `1.0.0` gives it what `build-logic` gave. What its sources do not meet goes off in one region of its script that says why, so this change edits none of them.",
        "steps": [
          {
            "id": "harness-script",
            "what": "Put the module on the release's plugin, with its own settings carried over.",
            "files": [
              "test-harness/build.gradle.kts"
            ],
            "check": "every set of the module passes with the tests it had",
            "link": "plan.md#63-test-harnessbuildgradlekts"
          },
          {
            "id": "harness-gating",
            "what": "Hold the script by gating tests.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt"
            ],
            "check": "the two plugin lines in the other order fail the test",
            "link": "plan.md#68-test-harnesss-tests"
          }
        ],
        "tests": [
          "gating — `HarnessModuleGatingTest`, new: the script applies the release's plugin, then the nested-build convention, and nothing that publishes"
        ],
        "risks": [
          "A change to the framework's plugins reaches the module only with the release that holds it, so a break shows in the change that takes that release up."
        ],
        "source": "plan.md §5.3, §5.4, §7, §10",
        "link": "plan.md#63-test-harnessbuildgradlekts"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The module applies `alias(spartan.plugins.build.jvm.library)`, then `buildframework.nested-build-tests`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The script switches off explicit API mode, the API check and detekt, each through the tool's own setting or task.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The block `spartanBuild` sets Java 17 and Kotlin's API version 2.4.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "Each setting the harness had is kept, or its change is named in the plan. The script declares the standard library itself.",
            "state": "as-planned",
            "ref": "plan.md#7-the-harnesss-settings-carried-over",
            "excerpt": {
              "ref": "plan.md#7-the-harnesss-settings-carried-over",
              "heading": "7. The harness's settings, carried over",
              "paragraph": "Section 12 of the harness's plan lists what the module's script must carry over.",
              "hash": "7fb99d287824"
            }
          }
        ],
        "files": [
          "test-harness/build.gradle.kts",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt"
        ],
        "changes": [
          {
            "what": "The script's comments say what the plugin does and what the script changes about it: the plugin leaves `test` to run every set, and the script narrows it.",
            "why": "The comment says more exactly what holds there than the plan's block. No statement of the script differs.",
            "when": "Document step",
            "ref": "720237e",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "acceptance-tests-script",
      "group": "Code",
      "name": "The acceptance tests on the release",
      "system": "acceptance-tests",
      "where": "acceptance-tests/build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` builds this module too. On the framework's plugin it meets explicit API mode, since it has no main source, but has no API dump and does not meet detekt. The plugin also adds logback to the tests' run time, where the harness already brings Gradle's own slf4j provider.",
        "evidence": [
          "`acceptance-tests/build.gradle.kts:19-23`: the three conventions of `build-logic`",
          "on `1.0.0` with nothing switched off: no API dump and 57 detekt findings",
          "`build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt:67-77`: the plugin adds logback to the tests' run time"
        ],
        "source": "plan.md §2.3",
        "link": "plan.md#23-what-the-two-modules-meet-of-it"
      },
      "options": [
        {
          "id": "detekt-switched-off",
          "name": "The release's plugin, with detekt alone switched off",
          "verdict": "accepted",
          "summary": "Explicit API mode and the API check stay on, with an empty API dump committed. logback is left out of the tests' run time, so they log as today.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        },
        {
          "id": "all-three-switched-off",
          "name": "Explicit API mode and the API check off as well, as in `test-harness`",
          "verdict": "declined",
          "why": "Both cost the module nothing, since it has no main source.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module applies the release's JVM library plugin by catalog alias first, and `buildframework.nested-build-tests` second.",
            "ref": "plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump",
            "excerpt": {
              "ref": "plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump",
              "heading": "6.4 `acceptance-tests/build.gradle.kts` and its API dump",
              "paragraph": "From the top of the file to the end of the region \"tests\" it becomes the following. The regions after it (the four publications, the README, the files the gating tests read) stay. New file `acceptance-tests/api/acceptance-tests.api`, empty: `./gradlew :acceptance-tests:apiDump` writes it.",
              "hash": "f6969b0b696c"
            }
          },
          {
            "text": "The script switches off detekt alone.",
            "ref": "plan.md#54-what-the-sources-do-not-meet",
            "excerpt": {
              "ref": "plan.md#54-what-the-sources-do-not-meet",
              "heading": "5.4 What the sources do not meet",
              "paragraph": "`test-harness` switches off three conventions: explicit API mode (`kotlin { explicitApi = ExplicitApiMode.Disabled }`), the API check (`apiValidation { validationDisabled = true }`) and detekt (every `Detekt` task disabled). `acceptance-tests` switches off detekt alone. Each goes through the tool's own setting or task, in one region of the script that says why. The README names the first as the way to turn the mode off. · `acceptance-tests` keeps explicit API mode and the API check, which cost it nothing: it has no main source. `apiCheck` needs the empty dump `api/acceptance-tests.api`, …",
              "hash": "da1dcd7eae13"
            }
          },
          {
            "text": "Explicit API mode and the API check, which the release's plugin brings, are left on, so the empty dump `api/acceptance-tests.api` is committed.",
            "ref": "plan.md#54-what-the-sources-do-not-meet",
            "excerpt": {
              "ref": "plan.md#54-what-the-sources-do-not-meet",
              "heading": "5.4 What the sources do not meet",
              "paragraph": "`test-harness` switches off three conventions: explicit API mode (`kotlin { explicitApi = ExplicitApiMode.Disabled }`), the API check (`apiValidation { validationDisabled = true }`) and detekt (every `Detekt` task disabled). `acceptance-tests` switches off detekt alone. Each goes through the tool's own setting or task, in one region of the script that says why. The README names the first as the way to turn the mode off. · `acceptance-tests` keeps explicit API mode and the API check, which cost it nothing: it has no main source. `apiCheck` needs the empty dump `api/acceptance-tests.api`, …",
              "hash": "da1dcd7eae13"
            }
          },
          {
            "text": "The script leaves logback out of the run time, so the module's tests log through Gradle's own slf4j provider, as today.",
            "ref": "plan.md#53-what-each-module-takes-and-from-where",
            "excerpt": {
              "ref": "plan.md#53-what-each-module-takes-and-from-where",
              "heading": "5.3 What each module takes, and from where",
              "paragraph": "The release's plugin is applied first and the convention second. The convention configures its three tasks by name, whichever plugin registers them (`buildframework.nested-build-tests.gradle.kts:6-9`). · The configurations of both modules were compared before and after: the class paths, their attributes, and each named set's filter, system properties, timeout, launcher and failure on no match are the same. The differences are those that section 7 names. · `java-library` adds a class-folder variant, so the modules that test with the harness compile against its class folder and no longer its …",
              "hash": "c07505ecacfe"
            }
          }
        ],
        "defense": "The module is never published either, and has no main source, so two of the three conventions cost it nothing and stay on. The release builds the module, while its tests still take the framework from the source beside it.",
        "steps": [
          {
            "id": "acceptance-script",
            "what": "Put the module on the release's plugin, with detekt off and logback left out of the tests' run time.",
            "files": [
              "acceptance-tests/build.gradle.kts"
            ],
            "check": "every set of the module passes with the tests it had",
            "link": "plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump"
          },
          {
            "id": "acceptance-dump",
            "what": "Commit the empty API dump.",
            "files": [
              "acceptance-tests/api/acceptance-tests.api"
            ],
            "check": "without the dump `:acceptance-tests:apiCheck` fails",
            "link": "plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump"
          },
          {
            "id": "acceptance-gating",
            "what": "Hold the script by gating tests.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt"
            ],
            "check": "the Maven publish plugin applied in the script fails the test",
            "link": "plan.md#69-acceptance-tests-tests"
          }
        ],
        "tests": [
          "gating — `AcceptanceModuleGatingTest`, changed: the script applies the release's plugin, then the nested-build convention, and nothing that publishes"
        ],
        "risks": [
          "Beside the harness's slf4j provider, logback would give the tests two. The script leaves it out."
        ],
        "source": "plan.md §5.3, §5.4, §10",
        "link": "plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The module applies `alias(spartan.plugins.build.jvm.library)`, then `buildframework.nested-build-tests`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The script switches off detekt alone.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "Explicit API mode and the API check are on, and the empty dump `api/acceptance-tests.api` is committed.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The script leaves logback out of the tests' run time, so they log through Gradle's own slf4j provider.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ],
        "files": [
          "acceptance-tests/build.gradle.kts",
          "acceptance-tests/api/acceptance-tests.api",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/LoggingProviderGatingTest.kt"
        ],
        "changes": [
          {
            "what": "The script's comments say that the module itself is Java 17, and not the harness alone.",
            "why": "The comment says more exactly what holds there than the plan's block. No statement of the script differs.",
            "when": "Document step",
            "ref": "720237e",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "test-sets",
      "group": "Code",
      "name": "The test sets of the two scripts",
      "system": "test-harness",
      "where": "the test-set lines of both scripts",
      "gap": {
        "kind": "risk",
        "summary": "The release's plugin treats test sets otherwise than `build-logic` does. It registers a task for each of the organization's seven sets, lets one without tests pass, and leaves `test` without a filter. A named set that lost its tests would go unnoticed, and `check` would start nested builds.",
        "evidence": [
          "`test-harness/build.gradle.kts:71`, `acceptance-tests/build.gradle.kts:44`: today each module declares its sets, and `test` runs none that starts nested builds",
          "`build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt:33-48`: the plugin's seven tasks, each of which passes when it selects no test"
        ],
        "source": "plan.md §2.2, §5.5",
        "link": "plan.md#55-the-test-sets"
      },
      "options": [
        {
          "id": "named-sets",
          "name": "The sets named in each script, with two statements",
          "verdict": "accepted",
          "summary": "The value `testSets` names the sets the module has. One statement makes a named set fail when it selects no test, and the other has `test` select only the named sets that start no nested build.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-test-sets"
        },
        {
          "id": "test-sets-convention",
          "name": "`buildframework.test-sets` kept beside the release's plugin",
          "verdict": "declined",
          "why": "Both register the same task names.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-test-sets"
        },
        {
          "id": "shared-helper",
          "name": "A helper in `build-logic` for the two statements",
          "verdict": "declined",
          "why": "It would serve two modules. #79, which moves four more, is the place to weigh one.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-test-sets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The value `testSets` in each script names the sets the module has.",
            "ref": "plan.md#55-the-test-sets",
            "excerpt": {
              "ref": "plan.md#55-the-test-sets",
              "heading": "5.5 The test sets",
              "paragraph": "The value `testSets` in each script names the sets the module has. Two statements make it count: each named set's task fails when it selects no test, as a set declared through `buildframework.test-sets` does today; and `test` selects the named sets that start no nested build, so `check` stays free of them. `TestSet` and `selectedByTest` are `build-logic`'s own (`TestSet.kt:15`, `:58-59`), which the nested-build convention brings to the script. · A script that named none of the gating, component and deterministic sets would leave `test` without a filter, and `test` would run everything. Both …",
              "hash": "a92391cad0ef"
            }
          },
          {
            "text": "Each named set's task fails when it selects no test.",
            "ref": "plan.md#55-the-test-sets",
            "excerpt": {
              "ref": "plan.md#55-the-test-sets",
              "heading": "5.5 The test sets",
              "paragraph": "The value `testSets` in each script names the sets the module has. Two statements make it count: each named set's task fails when it selects no test, as a set declared through `buildframework.test-sets` does today; and `test` selects the named sets that start no nested build, so `check` stays free of them. `TestSet` and `selectedByTest` are `build-logic`'s own (`TestSet.kt:15`, `:58-59`), which the nested-build convention brings to the script. · A script that named none of the gating, component and deterministic sets would leave `test` without a filter, and `test` would run everything. Both …",
              "hash": "a92391cad0ef"
            }
          },
          {
            "text": "`test` selects the named sets that start no nested build, so `check` stays free of nested builds.",
            "ref": "plan.md#55-the-test-sets",
            "excerpt": {
              "ref": "plan.md#55-the-test-sets",
              "heading": "5.5 The test sets",
              "paragraph": "The value `testSets` in each script names the sets the module has. Two statements make it count: each named set's task fails when it selects no test, as a set declared through `buildframework.test-sets` does today; and `test` selects the named sets that start no nested build, so `check` stays free of them. `TestSet` and `selectedByTest` are `build-logic`'s own (`TestSet.kt:15`, `:58-59`), which the nested-build convention brings to the script. · A script that named none of the gating, component and deterministic sets would leave `test` without a filter, and `test` would run everything. Both …",
              "hash": "a92391cad0ef"
            }
          }
        ],
        "defense": "The release's plugin lets a set without tests pass and has `test` run every set. Two statements in each script give back what this repository's own convention held, and the convention itself cannot stay beside the plugin, since both register the same task names.",
        "steps": [
          {
            "id": "sets-statements",
            "what": "Name the module's sets in each script, with the two statements that make the names count.",
            "files": [
              "test-harness/build.gradle.kts",
              "acceptance-tests/build.gradle.kts"
            ],
            "check": "a set named without a test fails its task",
            "link": "plan.md#55-the-test-sets"
          },
          {
            "id": "sets-gating",
            "what": "Hold the names to the set folders, and the two statements to the scripts.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt"
            ],
            "check": "a set folder the script does not name fails the test",
            "link": "plan.md#91-the-tests"
          }
        ],
        "tests": [
          "gating — `TestSetsGatingTest` of each module, changed: the named sets are exactly the set folders, a named set fails without a test, and `test` runs the named sets that start no nested build"
        ],
        "risks": [
          "A set the module does not have now has a task that passes without a test.",
          "A set folder added or taken away needs two edits. The test fails until both match."
        ],
        "source": "plan.md §5.5, §10",
        "link": "plan.md#55-the-test-sets"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`testSets` names five sets in `test-harness` (gating, component, deterministic, integration and nonfunctional) and three in `acceptance-tests` (gating, end-to-end and nonfunctional).",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "Each named set's task fails when it selects no test. A set named without one was tried by hand and failed.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-25, on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.",
              "hash": "8099df045b6b"
            }
          },
          {
            "text": "`test` selects the named sets that start no nested build, and `check` starts none.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ],
        "files": [
          "test-harness/build.gradle.kts",
          "acceptance-tests/build.gradle.kts",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt"
        ]
      }
    },
    {
      "id": "dependabot",
      "group": "Code",
      "name": "What moves the release's version",
      "system": "repository-build",
      "where": ".github/dependabot.yml",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no Dependabot file. Once the settings name a release, nothing would move that version when Maven Central serves the next one.",
        "evidence": [
          "`.github/` holds the workflows and the script of CI's mirror, and no `dependabot.yml`",
          "two of Dependabot's changes to a catalog imported in the settings were merged in other projects, on 2026-12-23 and 2026-12-24"
        ],
        "source": "plan.md §2.1, §3; the roadmap's findings on this build, §5",
        "link": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#5-what-can-name-the-release"
      },
      "options": [
        {
          "id": "released-catalog-weekly",
          "name": "A weekly update of the released catalog alone",
          "verdict": "accepted",
          "summary": "`allow` keeps the update to that one name. Weekly is enough: the framework releases at most a few times a month, and a few days' delay costs nothing.",
          "source": "plan.md §6.5",
          "link": "plan.md#65-githubdependabotyml-new"
        },
        {
          "id": "other-dependencies",
          "name": "Dependabot for the other dependencies, the wrapper or the workflows' actions too",
          "verdict": "declined",
          "why": "Every other version of this build moves by hand. Moving the actions' pins is left to a later change of the file.",
          "source": "plan.md §4, §6.5; consequences.md §7",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A new Dependabot file lets the version of the imported catalog move, and nothing else.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "fa46440dcec5"
            }
          },
          {
            "text": "It offers no step that adds, changes or drops a letter at the end of the version: from `1.0.0` not `1.0.0a`, and from `1.0.0a` not `1.0.0b` or `1.0.1`, but `1.0.1a` and `1.1.0a`.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "ac7363db2490"
            }
          },
          {
            "text": "Such a step is made by hand.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "ac7363db2490"
            }
          },
          {
            "text": "It looks once a week, since a few days' delay costs nothing.",
            "ref": "plan.md#65-githubdependabotyml-new",
            "excerpt": {
              "ref": "plan.md#65-githubdependabotyml-new",
              "heading": "6.5 `.github/dependabot.yml`, new",
              "paragraph": "The interval is weekly because the framework releases at most a few times a month, and a few days' delay costs nothing. `allow` keeps the update to the one name, although Dependabot reads every catalog and script of the build. Dependabot's security updates are switched off for this repository, so nothing but this update opens a pull request. The prefix gives the commit the type its change has. The comment says which moves are made by hand (5.1).",
              "hash": "993629e59331"
            }
          },
          {
            "text": "Its commits take the type `build`.",
            "ref": "plan.md#65-githubdependabotyml-new",
            "excerpt": {
              "ref": "plan.md#65-githubdependabotyml-new",
              "heading": "6.5 `.github/dependabot.yml`, new",
              "paragraph": "The interval is weekly because the framework releases at most a few times a month, and a few days' delay costs nothing. `allow` keeps the update to the one name, although Dependabot reads every catalog and script of the build. Dependabot's security updates are switched off for this repository, so nothing but this update opens a pull request. The prefix gives the commit the type its change has. The comment says which moves are made by hand (5.1).",
              "hash": "993629e59331"
            }
          }
        ],
        "defense": "Without it nothing would move the version once Maven Central serves the next release. The file is kept to that one name, since every other version of this build moves by hand.",
        "steps": [
          {
            "id": "release-dependabot",
            "what": "Write the Dependabot file, with the released catalog as the one name it allows.",
            "files": [
              ".github/dependabot.yml"
            ],
            "check": "a second name under `allow` fails the gating test",
            "link": "plan.md#65-githubdependabotyml-new"
          },
          {
            "id": "release-dependabot-input",
            "what": "Make the file an input of `build-logic`'s tests.",
            "files": [
              "build-logic/build.gradle.kts"
            ],
            "check": "a changed file reruns the tests that read it",
            "link": "plan.md#66-build-logicbuildgradlekts"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`: the Dependabot file, whole"
        ],
        "risks": [
          "Dependabot has not run here. If it cannot read a version the settings import, the version moves by hand.",
          "Nothing reports a release that Dependabot passes over."
        ],
        "source": "plan.md §3, §5.1, §6.5, §10",
        "link": "plan.md#65-githubdependabotyml-new"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`.github/dependabot.yml` allows `io.github.spartanlaboratories:build-catalog` and nothing else.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The file's comment names the steps Dependabot does not offer. That is read in Dependabot's source; it has not run here yet.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The file's comment and `CONTRIBUTING.md` say that such a step is made by hand.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "Its interval is `weekly`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "Its commits have the prefix `build`.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ],
        "files": [
          ".github/dependabot.yml",
          "build-logic/build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "CONTRIBUTING.md"
        ],
        "changes": [
          {
            "what": "The file's comment names the version whose letter it means, the release's.",
            "why": "The comment says more exactly what holds there than the plan's block. No setting of the file differs.",
            "when": "Document step",
            "ref": "720237e",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "gating-tests",
      "group": "Tests",
      "name": "The gating tests that read the scripts",
      "system": "repository-build",
      "where": "build-logic, test-harness and acceptance-tests, gating sets",
      "gap": {
        "kind": "debt",
        "summary": "The gating tests hold the build scripts to today's text. Three classes look for the three conventions or for `testSets { declare(...) }`, so they fail on the new scripts. None says which release the settings name, what the root script loads or what Dependabot may move.",
        "evidence": [
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt:32-42`: the three conventions, in order",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt:22`, and its counterpart in `acceptance-tests`: the declared sets",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:163-170`: of the settings' catalogs, `buildLibs` alone"
        ],
        "source": "plan.md §2.1, §9.1",
        "link": "plan.md#91-the-tests"
      },
      "options": [
        {
          "id": "same-rules-new-text",
          "name": "The same rules on the new text, and new tests for the release",
          "verdict": "accepted",
          "summary": "No check is lost. New tests hold the settings to one exact release, `build-logic` to nothing of a release, the root's `plugins` block line by line, the Dependabot file whole, and the harness's script to its two plugins.",
          "source": "plan.md §9.1",
          "link": "plan.md#91-the-tests"
        },
        {
          "id": "nested-build-on-the-release",
          "name": "A nested build that applies the released plugin from Maven Central",
          "verdict": "declined",
          "why": "It would test the release, not this source. The two modules' own sets already run on the release.",
          "source": "plan.md §9.1",
          "link": "plan.md#91-the-tests"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The changed tests hold the new scripts to what they held the old ones to, so no check is lost.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "Four new tests in `build-logic` hold the settings to the catalog of one exact release, `build-logic` to nothing of a release, the root's `plugins` block line by line, and the Dependabot file whole.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "A new test in each of the two modules holds that a named set fails without a test, and that `test` runs the named sets that start no nested build.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "A new test in `test-harness` holds its script to the release's plugin, then the nested-build convention, and nothing that publishes.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "No other set gets a test, since the change is build scripts and the two modules' own sets run on the release.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          }
        ],
        "defense": "The build scripts are what this change is, and the gating set is where this repository holds its scripts. No other set gains anything: the two modules' own sets run on the release already.",
        "steps": [
          {
            "id": "gating-changed",
            "what": "Bring the three classes that read the old scripts to the new text.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt"
            ],
            "check": "each class holds the rule it held",
            "link": "plan.md#91-the-tests"
          },
          {
            "id": "gating-new",
            "what": "Add the tests of the release's name, the root's block, the Dependabot file and the harness's script.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt"
            ],
            "check": "each fault put in on purpose fails its test",
            "link": "plan.md#94-faults-put-in-on-purpose"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`, `HarnessModuleGatingTest`, `AcceptanceModuleGatingTest` and both `TestSetsGatingTest` classes"
        ],
        "risks": [
          "The tests read most of the two scripts as text, so they hold that a statement stands there, not what it does."
        ],
        "source": "plan.md §9.1, §9.4; consequences.md §8",
        "link": "plan.md#91-the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The changed tests hold the two scripts to what they held them to before. The standard library's line, which a convention's own test held, is held by a test of each module.",
            "state": "amended",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "Five new tests in `build-logic` hold the settings to the catalog of one exact release, `build-logic` to nothing of a release, the root's `plugins` block line by line, the Dependabot file whole, and its line among the inputs of the tests that read it.",
            "state": "amended",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "A new test in each of the two modules holds that a named set fails without a test, and that `test` runs the named sets that start no nested build.",
            "state": "as-planned",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "A test in each of the two modules holds its script to the release's plugin, then the nested-build convention, and nothing that publishes. New tests in both hold Java 17 and Kotlin's API version 2.4, and a new class in `acceptance-tests` holds that its tests log through Gradle's own slf4j provider.",
            "state": "amended",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules' Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.",
              "hash": "677757f49958"
            }
          },
          {
            "text": "No other set got a test. `./gradlew build` passes with 940 tests: `build-logic` 231, `test-harness` 306, `acceptance-tests` 11, `build-base` 56, `build-jvm-library` 68, `build-publishing` 231, `build-catalog` 18 and `markers-core` 19.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on 2026-12-25, on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.",
              "hash": "8099df045b6b"
            }
          }
        ],
        "files": [
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/LoggingProviderGatingTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
          "build-logic/build.gradle.kts"
        ],
        "changes": [
          {
            "what": "A fifth new test in `build-logic` holds the Dependabot file among the inputs of the tests that read it.",
            "why": "A change to a file that is no input would not rerun the test that reads it.",
            "when": "Quality Review 1 fixes",
            "ref": "55e2942",
            "link": "plan.md#91-the-tests"
          },
          {
            "what": "The test of the settings also fails when a version of the released catalog is overridden where they import it.",
            "why": "An override would build with another version than the release's.",
            "when": "Quality Review 1 fixes",
            "ref": "55e2942",
            "link": "plan.md#94-faults-put-in-on-purpose"
          },
          {
            "what": "Two new tests in each of the two modules hold Java 17, read from a class file, and Kotlin's API version 2.4 with the standard library's line.",
            "why": "Each could go wrong in a script while the module's other tests in `check` still passed.",
            "when": "Quality Review 1 fixes",
            "ref": "55e2942",
            "link": "plan.md#53-what-each-module-takes-and-from-where"
          },
          {
            "what": "A new class, `LoggingProviderGatingTest`, holds in the test JVM of `acceptance-tests` that slf4j finds Gradle's provider alone.",
            "why": "A run time with logback in it would fail no other test in `check`.",
            "when": "Quality Review 1 fixes",
            "ref": "55e2942",
            "link": "plan.md#53-what-each-module-takes-and-from-where"
          },
          {
            "what": "Four gating test classes say what a reading stands for, such as one class file for every class of the module.",
            "why": "The comments say more exactly what holds there than the plan's blocks. No assertion differs.",
            "when": "Document step",
            "ref": "720237e",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "contributors-guide",
      "group": "Documents",
      "name": "The contributors' guide and the changelog",
      "system": "repository-build",
      "where": "CONTRIBUTING.md, CHANGELOG.md",
      "gap": {
        "kind": "debt",
        "summary": "The contributors' guide says or implies that `build-logic` builds the two modules. Nothing says how this repository moves to a new release of the framework.",
        "evidence": [
          "`CONTRIBUTING.md:141`: `buildframework.kotlin-jvm` is for an unpublished Kotlin/JVM module",
          "`CONTRIBUTING.md:270-273`: `acceptance-tests` applies the three conventions",
          "`CHANGELOG.md:9-14`: the unreleased section says nothing of who builds the two modules"
        ],
        "source": "plan.md §2.1, §8.1",
        "link": "plan.md#81-what-moves"
      },
      "options": [
        {
          "id": "guide-section",
          "name": "A section on the modules the latest release builds",
          "verdict": "accepted",
          "summary": "It says where the release is named, how its version moves, how each tool loads and what the two scripts switch off. The places that said otherwise are corrected, and the changelog takes an entry.",
          "source": "plan.md §6.10",
          "link": "plan.md#610-contributingmd-and-changelogmd"
        },
        {
          "id": "readme-edited",
          "name": "The README edited too",
          "verdict": "declined",
          "why": "It describes the framework for a library and says nothing of who builds these two modules.",
          "source": "plan.md §6.11",
          "link": "plan.md#611-what-does-not-change"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CONTRIBUTING.md` gains a section on the modules the latest release builds, and the places that said otherwise are corrected.",
            "ref": "plan.md#81-what-moves",
            "excerpt": {
              "ref": "plan.md#81-what-moves",
              "heading": "8.1 What moves",
              "paragraph": "The older documents get the marks of 8.3. No API reference changes (level 2), and the README stays.",
              "hash": "99e7d0fc1c7e"
            }
          },
          {
            "text": "`CHANGELOG.md` takes an entry under a `Changed` group.",
            "ref": "plan.md#610-contributingmd-and-changelogmd",
            "excerpt": {
              "ref": "plan.md#610-contributingmd-and-changelogmd",
              "heading": "6.10 `CONTRIBUTING.md` and `CHANGELOG.md`",
              "paragraph": "`CONTRIBUTING.md`:",
              "hash": "4e4831dae049"
            }
          },
          {
            "text": "The README stays as it is.",
            "ref": "plan.md#611-what-does-not-change",
            "excerpt": {
              "ref": "plan.md#611-what-does-not-change",
              "heading": "6.11 What does not change",
              "paragraph": "Both catalog files, `gradle.properties` and the wrapper. · Every file under `build-logic/src/main`, and `build-logic`'s settings. · The four framework modules, `markers-core` and `markers-core-commoncheck`. · Every workflow and the mirror's init script. · The README, which describes the framework for a library and says nothing of who builds these two modules. · The project site.",
              "hash": "142385ab4900"
            }
          }
        ],
        "defense": "The guide is where a contributor reads who builds what, so it takes the change. The README describes the framework for a library and says nothing of these two modules.",
        "steps": [
          {
            "id": "prose-contributing",
            "what": "Write the guide's section and correct the places that said otherwise.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the guide says which modules the latest release builds and how its version moves",
            "link": "plan.md#610-contributingmd-and-changelogmd"
          },
          {
            "id": "prose-changelog",
            "what": "Write the changelog's entry.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the entry stands under `## [Unreleased]`",
            "link": "plan.md#610-contributingmd-and-changelogmd"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §6.10, §8.1",
        "link": "plan.md#81-what-moves"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`CONTRIBUTING.md` has the section \"The modules the latest release builds\", which also names the steps of the version Dependabot does not offer. The places that said otherwise are corrected.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "`CHANGELOG.md` has the entry of this change under `## [Unreleased]`, in a `Changed` group.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The README is unchanged.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ],
        "files": [
          "CONTRIBUTING.md",
          "CHANGELOG.md"
        ],
        "changes": [
          {
            "what": "The section says that a step which adds, changes or drops the letter at the end of the version is made by hand.",
            "why": "Dependabot offers no such step, and the plan as first accepted did not say so.",
            "when": "Quality Review 1 fixes",
            "ref": "a264202",
            "link": "plan.md#51-what-names-the-release"
          }
        ]
      }
    },
    {
      "id": "older-documents",
      "group": "Documents",
      "name": "The marks on the older documents",
      "system": "repository-build",
      "where": "ten documents of the framework's design and the roadmap",
      "gap": {
        "kind": "debt",
        "summary": "Older documents hold open points that the release of 2026-12-24 has settled, such as whether Maven Central accepts the plugin markers and the catalog. Others put the release's version in the second catalog file, where it will not stand.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/architecture.md:207`: that Maven Central accepts the plugin markers and the catalog is still an assumption",
          "`docs/plans/1-jvm-build-framework/architecture.md:254-257`: the release pinned in the second catalog file",
          "Maven Central serves nine version folders at `1.0.0` with the 32 files the first release planned, each signed, read on 2026-12-26"
        ],
        "source": "plan.md §8.2, §8.3",
        "link": "plan.md#82-what-maven-central-serves-for-100"
      },
      "options": [
        {
          "id": "dated-marks",
          "name": "A dated mark at each place, and no other edit",
          "verdict": "accepted",
          "summary": "Each mark says what the release settled or where the version stands, with a link to the evidence. They are written once the change is built.",
          "source": "plan.md §8.3",
          "link": "plan.md#83-marks-on-the-older-documents"
        },
        {
          "id": "unit-plans-marked",
          "name": "The landed units' plans marked too",
          "verdict": "declined",
          "why": "Their `consequences.md` holds the row.",
          "source": "plan.md §8.3",
          "link": "plan.md#83-marks-on-the-older-documents"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each place the plan lists gets its mark and no other edit, once the change is built.",
            "ref": "plan.md#83-marks-on-the-older-documents",
            "excerpt": {
              "ref": "plan.md#83-marks-on-the-older-documents",
              "heading": "8.3 Marks on the older documents",
              "paragraph": "Each place below gets its mark and no other edit, once the change is built. `<date>` is the day the mark is written. A callout stands under the text it corrects, with that text's indentation, after a blank line under a paragraph and directly under a bullet. A row takes its text at the end of its last cell, after a full stop, which is added where the cell has none. Landed unit plans get no mark: their `consequences.md` holds the row.",
              "hash": "3585e7427593"
            }
          },
          {
            "text": "The marks on what the release settled rest on what Maven Central serves for `1.0.0`, read on 2026-12-26 (UTC).",
            "ref": "plan.md#82-what-maven-central-serves-for-100",
            "excerpt": {
              "ref": "plan.md#82-what-maven-central-serves-for-100",
              "heading": "8.2 What Maven Central serves for `1.0.0`",
              "paragraph": "The evidence for the marks, read on 2026-12-26 (UTC) from `https://repo1.maven.org/maven2/io/github/spartanlaboratories/`:",
              "hash": "c794dd9b282c"
            }
          },
          {
            "text": "The landed units' plans get no mark, since their `consequences.md` holds the row.",
            "ref": "plan.md#83-marks-on-the-older-documents",
            "excerpt": {
              "ref": "plan.md#83-marks-on-the-older-documents",
              "heading": "8.3 Marks on the older documents",
              "paragraph": "Each place below gets its mark and no other edit, once the change is built. `<date>` is the day the mark is written. A callout stands under the text it corrects, with that text's indentation, after a blank line under a paragraph and directly under a bullet. A row takes its text at the end of its last cell, after a full stop, which is added where the cell has none. Landed unit plans get no mark: their `consequences.md` holds the row.",
              "hash": "3585e7427593"
            }
          }
        ],
        "defense": "The open points of the older documents are closed where they stand, with the evidence, so a reader of the design does not take a settled assumption for an open one. A mark leaves the text it corrects as it was.",
        "steps": [
          {
            "id": "marks-design",
            "what": "Mark the framework's design and its consequences.",
            "files": [
              "docs/plans/1-jvm-build-framework/architecture.md",
              "docs/plans/1-jvm-build-framework/consequences.md"
            ],
            "check": "every link of the marked documents resolves",
            "link": "plan.md#83-marks-on-the-older-documents"
          },
          {
            "id": "marks-units",
            "what": "Mark the landed units' consequences.",
            "files": [
              "docs/plans/1-jvm-build-framework/"
            ],
            "check": "each row the release settled is closed with its evidence",
            "link": "plan.md#83-marks-on-the-older-documents"
          },
          {
            "id": "marks-roadmap",
            "what": "Mark the roadmap and give its unit as landed.",
            "files": [
              "docs/plans/65-roadmap-after-1-0-0/architecture.md",
              "docs/plans/65-roadmap-after-1-0-0/consequences.md"
            ],
            "check": "the roadmap's table of units gives this one as landed",
            "link": "plan.md#83-marks-on-the-older-documents"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §8.2, §8.3",
        "link": "plan.md#83-marks-on-the-older-documents"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "Ten older documents have the 32 marks the plan now lists, dated 2026-12-25, and no other edit. The roadmap's table of units gives this one as landed.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The marks on what the release settled rest on what Maven Central serves for `1.0.0`: nine version folders with the 32 files planned, each signed.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          },
          {
            "text": "The landed units' plans have no mark.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ],
        "files": [
          "docs/plans/1-jvm-build-framework/architecture.md",
          "docs/plans/1-jvm-build-framework/consequences.md",
          "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "docs/plans/1-jvm-build-framework/4-test-harness/consequences.md",
          "docs/plans/1-jvm-build-framework/10-published-version-catalog/consequences.md",
          "docs/plans/1-jvm-build-framework/11-markers/consequences.md",
          "docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md",
          "docs/plans/1-jvm-build-framework/14-first-release/consequences.md",
          "docs/plans/65-roadmap-after-1-0-0/architecture.md",
          "docs/plans/65-roadmap-after-1-0-0/consequences.md"
        ],
        "changes": [
          {
            "what": "Two more places have a mark, 32 in all: what configures the two modules, in section 6.1 of the framework's design, and what the roadmap assumes of Dependabot.",
            "why": "Both said other than the build shows.",
            "when": "Quality Review 2 fixes",
            "ref": "a264202",
            "link": "plan.md#83-marks-on-the-older-documents"
          }
        ]
      }
    },
    {
      "id": "workflows",
      "group": "Left for later",
      "name": "The workflows",
      "system": "continuous-integration",
      "where": ".github/workflows",
      "gap": {
        "kind": "risk",
        "summary": "With a release named in the settings, no build of this repository starts without it. Each workflow would have to resolve the catalog and the plugin: CI behind its mirror of Maven Central, the release rehearsal and the Pages workflow from Maven Central itself.",
        "evidence": [
          "`.github/workflows/ci.yml:47-48`: the script that puts the mirror first, then the build",
          "`.github/workflows/pages.yml:42`: the site's build, with no mirror before it",
          "`.github/workflows/release.yml:24-27`: a pull request rehearses a release only when it changes the workflow or `gradle.properties`"
        ],
        "source": "plan.md §5.6",
        "link": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow"
      },
      "options": [
        {
          "id": "no-edit",
          "name": "Every workflow stays as it is",
          "verdict": "accepted",
          "summary": "CI's script already orders the settings' repositories, which the catalog import resolves from: a build with an empty Gradle home asked the mirror for all of it. The other two take the release from Maven Central, as they take every other plugin.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow"
        },
        {
          "id": "pages-mirror",
          "name": "A mirror for the Pages workflow in this change",
          "verdict": "declined",
          "why": "#74 holds it. The workflow resolves the release from Maven Central as it resolves the build's other plugins.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "CI's workflow needs no edit: its init script puts the mirror first in the repositories the catalog import resolves from.",
            "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
              "heading": "5.6 CI, the release workflow and the Pages workflow",
              "paragraph": "CI (`ci.yml`) needs no edit. Its init script puts the mirror before Maven Central in the settings' plugin and dependency repositories, and the catalog import resolves from the second. A build with an empty Gradle home and that script asked the mirror for the catalog, the plugin's marker and both plugin modules, and Maven Central for none of them. · The release workflow (`release.yml`) runs on a pull request only when it changes `gradle.properties` or `release.yml` itself, and by hand. This change touches neither, and Dependabot's touches `settings.gradle.kts` alone. A pull request that moves …",
              "hash": "6ae9b9fa3773"
            }
          },
          {
            "text": "The release workflow stays as it is: the organization's workflow it calls takes the release from Maven Central, as it takes this build's other plugins.",
            "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
              "heading": "5.6 CI, the release workflow and the Pages workflow",
              "paragraph": "CI (`ci.yml`) needs no edit. Its init script puts the mirror before Maven Central in the settings' plugin and dependency repositories, and the catalog import resolves from the second. A build with an empty Gradle home and that script asked the mirror for the catalog, the plugin's marker and both plugin modules, and Maven Central for none of them. · The release workflow (`release.yml`) runs on a pull request only when it changes `gradle.properties` or `release.yml` itself, and by hand. This change touches neither, and Dependabot's touches `settings.gradle.kts` alone. A pull request that moves …",
              "hash": "6ae9b9fa3773"
            }
          },
          {
            "text": "A mirror for the Pages workflow is left to #74.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Changing the sources of the two modules so that they meet explicit API mode, the API dump or detekt: the unit `test-modules-conventions` of the roadmap (section 10.3). · The release building any other module: the roadmap's units `self-publication` (5b, [#79][i79]) and `markers-on-a-release` (13a, [#80][i80]). · `build-logic` taking anything from a release, or a helper in it for the test-set lines of the two scripts (5.5). · A mirror for the Pages workflow ([#74][i74]), which resolves the release from Maven Central as it resolves the build's other plugins. · Dependabot for any other …",
              "hash": "15b1dc66d53a"
            }
          }
        ],
        "defense": "Each workflow already resolves the build's other plugins the way it will resolve the release, so an edit would change nothing.",
        "steps": [],
        "tests": [],
        "risks": [
          "Maven Central throttles the builds outside CI's mirror, the organization's rehearsal and the Pages workflow. They ask it for four more small artifacts."
        ],
        "source": "plan.md §5.6, §10",
        "link": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "CI's workflow and its init script are unchanged. CI's first run on this change is still to come.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The follow-ups of `plan.md` section 13, and what else is still to be done. All are open.",
              "hash": "20f33bef78cd"
            }
          },
          {
            "text": "The release workflow is unchanged, and resolves the release at the next change that moves a version.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The follow-ups of `plan.md` section 13, and what else is still to be done. All are open.",
              "hash": "20f33bef78cd"
            }
          },
          {
            "text": "The Pages workflow is unchanged, and its mirror is still #74's.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The follow-ups of `plan.md` section 13, and what else is still to be done. All are open.",
              "hash": "20f33bef78cd"
            }
          }
        ]
      }
    },
    {
      "id": "module-conventions",
      "group": "Left for later",
      "name": "The conventions the two modules do not meet",
      "system": "test-harness",
      "where": "the sources of both modules",
      "gap": {
        "kind": "debt",
        "summary": "The sources of the two modules do not meet every convention of the plugin that is to build them. The harness lacks 20 visibilities and an API dump, and detekt reports findings in both modules, almost all on line length and raw strings.",
        "evidence": [
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ModuleMetadata.kt:80-85`, and places in `PomFile.kt` and `ResolutionReport.kt` beside it: declarations with no visibility",
          "detekt on `1.0.0`: 344 findings in `test-harness`, 57 in `acceptance-tests`"
        ],
        "source": "plan.md §2.3",
        "link": "plan.md#23-what-the-two-modules-meet-of-it"
      },
      "options": [
        {
          "id": "follow-up-unit",
          "name": "A follow-up of its own",
          "verdict": "accepted",
          "summary": "The roadmap's unit `test-modules-conventions` meets them and then takes out the lines that switch the conventions off. It is due once this change has shown what the modules meet, and has no issue yet.",
          "source": "plan.md §4, §13",
          "link": "plan.md#follow-ups"
        },
        {
          "id": "sources-changed-here",
          "name": "The sources changed in this change",
          "verdict": "declined",
          "why": "This change edits no source file of either module: each switches off, in its own script, what its sources do not meet as they are.",
          "source": "plan.md §1",
          "link": "plan.md#1-requirements"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The sources of the two modules are not changed to meet explicit API mode, the API dump or detekt: that is the roadmap's unit `test-modules-conventions`.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Changing the sources of the two modules so that they meet explicit API mode, the API dump or detekt: the unit `test-modules-conventions` of the roadmap (section 10.3). · The release building any other module: the roadmap's units `self-publication` (5b, [#79][i79]) and `markers-on-a-release` (13a, [#80][i80]). · `build-logic` taking anything from a release, or a helper in it for the test-set lines of the two scripts (5.5). · A mirror for the Pages workflow ([#74][i74]), which resolves the release from Maven Central as it resolves the build's other plugins. · Dependabot for any other …",
              "hash": "15b1dc66d53a"
            }
          },
          {
            "text": "Each module switches off, in its own script, what its sources do not meet as they are.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "fa46440dcec5"
            }
          }
        ],
        "defense": "Meeting them changes the sources of both modules, which is work of its own. Switched off by name in each script, each stays visible until it is done.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4, §13",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Outside the gating set no source of either module changed. The unit `test-modules-conventions` has no issue yet.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "The follow-ups of `plan.md` section 13, and what else is still to be done. All are open.",
              "hash": "20f33bef78cd"
            }
          },
          {
            "text": "`test-harness` switches off explicit API mode, the API check and detekt, and `acceptance-tests` detekt alone.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ]
      }
    },
    {
      "id": "other-modules",
      "group": "Left for later",
      "name": "The other modules on a release",
      "system": "repository-build",
      "where": "the published modules and build-logic",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` builds and publishes the framework's own four modules and `markers-core`. No release can take over their publication yet, and none configures a multiplatform module, which `markers-core` is.",
        "evidence": [
          "`build-base/build.gradle.kts:12-15`, `build-catalog/build.gradle.kts:18-20`: the conventions, the publication's among them",
          "`markers-core/build.gradle.kts:13-16`: the markers' own conventions"
        ],
        "source": "plan.md §4; consequences.md §3",
        "link": "consequences.md#3-adoption"
      },
      "options": [
        {
          "id": "later-units",
          "name": "#79 and #80, each once a release can build its modules",
          "verdict": "accepted",
          "summary": "#79 takes the framework's four modules and #80 the markers. The two test modules go first: they publish nothing, and `1.0.0` gives them what `build-logic` gave.",
          "source": "plan.md §4; consequences.md §3",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "plugin-modules-now",
          "name": "The plugin modules and the catalog's tests on `1.0.0` now",
          "verdict": "declined",
          "why": "Their scripts change once, together with their publication, which no release can take yet.",
          "source": "consequences.md §3",
          "link": "consequences.md#3-adoption"
        },
        {
          "id": "build-logic-on-a-release",
          "name": "`build-logic` on a release too",
          "verdict": "declined",
          "why": "It has to build whatever a release does.",
          "source": "consequences.md §3",
          "link": "consequences.md#3-adoption"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The release builds no other module here: that is the work of the roadmap's units `self-publication` (#79) and `markers-on-a-release` (#80).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Changing the sources of the two modules so that they meet explicit API mode, the API dump or detekt: the unit `test-modules-conventions` of the roadmap (section 10.3). · The release building any other module: the roadmap's units `self-publication` (5b, [#79][i79]) and `markers-on-a-release` (13a, [#80][i80]). · `build-logic` taking anything from a release, or a helper in it for the test-set lines of the two scripts (5.5). · A mirror for the Pages workflow ([#74][i74]), which resolves the release from Maven Central as it resolves the build's other plugins. · Dependabot for any other …",
              "hash": "15b1dc66d53a"
            }
          },
          {
            "text": "`build-logic` builds every other module.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "fa46440dcec5"
            }
          }
        ],
        "defense": "The two test modules go first because they publish nothing. The others change their scripts once, together with their publication, which no release can take yet.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4; consequences.md §3",
        "link": "consequences.md#3-adoption"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The release builds no other module of this repository.",
            "state": "as-planned",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "In the terms of R-151 (Systems — the system types and the adoption state) this repository's build is declined until this change and augmented from then on: the framework builds two modules, and `build-logic` adds what no release gives them or the others yet. What becomes of each convention is in the roadmap's section 7.1. Every module of the build, with its verdict:",
              "hash": "afd68dd8e7bb"
            }
          },
          {
            "text": "`build-logic` builds every other module, and none of its conventions changed.",
            "state": "as-planned",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`. `build-logic` builds every other module. Every statement and every test is the one the plan gives in section 6. Some comments say more than there, which is the one deviation below.",
              "hash": "f0191f59d3a2"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "No library's build sees this change: no published file changes and no version moves. This repository's own builds need the framework's latest release from now on, and fail at their start without it. A change to the framework reaches `test-harness` and `acceptance-tests` only with the release that holds it, and each later release is taken up here by a change of its own.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "a `build` change: neither version line moves and no release follows"
    },
    "none": null,
    "downstream": [
      {
        "who": "Libraries that use the framework",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "The five published modules give the same files before and after the change, and the API reference the same pages.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Every build of this repository",
        "kind": "system",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "It needs the release. The first build on a machine downloads the catalog, the plugin's marker and two plugin modules from Maven Central. `build-logic` built by itself needs none of them.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "Every module that has detekt or the validator",
        "kind": "system",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "It takes the tool from the root script, at the newer of this build's version and the release's. The two are the same today. A version set below the release's has no effect, and nothing says so.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "`test-harness`",
        "kind": "system",
        "system": "test-harness",
        "effect": "behaviour",
        "summary": "The release builds it. Its tests stay under the same tasks, and a named set still fails when it selects no test. It has a task for each of the seven sets, and one it does not name passes without a test.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`acceptance-tests`",
        "kind": "system",
        "system": "acceptance-tests",
        "effect": "behaviour",
        "summary": "The release builds the module, while its tests still take the framework from the source beside it. `check` also checks its API dump, which is empty.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The CI, release and Pages workflows",
        "kind": "system",
        "system": "continuous-integration",
        "effect": "behaviour",
        "summary": "They resolve the release as well, CI through its mirror of Maven Central and the other two from Maven Central. No workflow file changes.",
        "link": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow"
      }
    ],
    "adaptation": [
      {
        "who": "Libraries that use the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to adopt: no plugin, artifact, setting or version changes.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Whoever takes up a later release of the framework here",
        "need": "required",
        "system": "repository-build",
        "summary": "The version in the settings moves in a change of its own, by Dependabot where it offers the step and else by hand, and what the release newly reports is added by hand. A tool that a release adds to the JVM library plugin gets its line in the root script.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Whoever moves the Gradle wrapper",
        "need": "required",
        "system": "repository-build",
        "summary": "The wrapper moves only to a Gradle that the release in the settings runs on, since that release builds two modules. A Gradle that renames its slf4j provider also needs an edit of `LoggingProviderGatingTest`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Whoever adds a test set to one of the two modules, or takes one away",
        "need": "required",
        "system": "test-harness",
        "summary": "Two things change with the set's folder: `testSets` in the module's script and the list of sets in its `TestSetsGatingTest`. The test fails until both match the folders.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md §1 to §4, §8; final-implementation.md, Verification; plan.md §5.6",
    "link": "consequences.md",
    "changes": [
      {
        "entry": "adaptation.1",
        "what": "A later release is taken up by hand where Dependabot does not offer the step: one that adds, changes or drops the letter at the end of the version.",
        "why": "The plan as first accepted had Dependabot offer every release.",
        "when": "Quality Review 1 fixes",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "adaptation.2",
        "what": "A Gradle that renames its slf4j provider needs an edit of `LoggingProviderGatingTest`.",
        "why": "The new test names two internal classes of Gradle.",
        "when": "Quality Review 1 fixes",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "adaptation.3",
        "what": "A set folder added or taken away changes two things: `testSets` in the script and the list of sets in `TestSetsGatingTest`. The plan as first accepted named the script alone.",
        "why": "The test holds the folders to a list of its own as well.",
        "when": "Quality Review 1 fixes",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "dump": {
      "computed": {
        "base": "c60fbcf",
        "merge": "c9b3b6a",
        "from": "git"
      },
      "dumps": [
        {
          "path": "acceptance-tests/api/acceptance-tests.api",
          "module": "acceptance-tests",
          "changed": false,
          "before": null,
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
    "updated": "2026-12-26T04:01:27Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.gating.harness.HarnessModuleGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt",
        "tests": 3,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": null,
          "note": "in the build of 2026-12-25 on the files as they stand, after both Quality Reviews"
        },
        "rows": [
          "test-harness-script",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.build.acceptance.LoggingProviderGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/LoggingProviderGatingTest.kt",
        "tests": 2,
        "rows": [
          "acceptance-tests-script",
          "gating-tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": null,
          "note": "in the build of 2026-12-25 on the files as they stand, after both Quality Reviews"
        }
      }
    ],
    "amended": [
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 26,
        "stage": "release",
        "result": {
          "state": "passed",
          "passed": 26,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": null,
          "note": "in the build of 2026-12-25 on the files as they stand, after both Quality Reviews"
        },
        "rows": [
          "release-name",
          "carried-tools",
          "dependabot",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.harness.TestSetsGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
        "tests": 2,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "test-sets",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.build.acceptance.TestSetsGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
        "tests": 2,
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "test-sets",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.build.acceptance.AcceptanceModuleGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
        "tests": 7,
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": null,
          "note": "in the build of 2026-12-25 on the files as they stand, after both Quality Reviews"
        },
        "rows": [
          "acceptance-tests-script",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "tests": 5,
        "stage": "release",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "gating-tests"
        ]
      }
    ],
    "relevant": [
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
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
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.FileRepositoryComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.JarClassesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ModuleMetadataComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 23,
        "result": {
          "state": "passed",
          "passed": 23,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.NestedBuildComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.PomFileComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ProjectWorkspaceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 22,
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.PublishedFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.RepositoryFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ResolutionReportComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.TestReportsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ThrowawayPgpKeyComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.BuildLogicSourceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.harness.HarnessLogsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.harness.LogbackProviderSessionListenerComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.BuildOutputDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.CatalogTomlDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 22,
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.FileRepositoryDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.KotlinSnippetDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.KotlinTextDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.ModuleMetadataDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.NestedBuildDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.PluginSourceDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.PomFileDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.PublishedFilesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.ResolutionReportDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.SampleProjectDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 45,
        "result": {
          "state": "passed",
          "passed": 45,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.ThrowawayPgpKeyDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.ConventionSamplesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.build.BuildSupportGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.harness.LogbackProviderSessionListenerGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.build.NestedBuildSmokeIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 19,
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.CommonCheckConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.KotlinModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.MultiModulePublicationSigningIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.MultiplatformLibraryConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.NestedBuildNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.PluginSourceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.PomFileNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.ProjectWorkspaceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.ResolutionReportNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.SampleProjectNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.TestReportsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.ThrowawayPgpKeyNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.buildlogic.ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.buildlogic.IsolatedProjectsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.BasePluginEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.FrameworkVersionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.JvmLibraryConventionEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.LibraryConventionEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.LibraryConventionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.LibraryReleaseEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.MarkerArtifactsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.PluginModuleFilesEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.PublishedCatalogEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.ReadmeSnippetsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.RootScriptsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.acceptance.ConfigurationCacheAndIsolatedProjectsNonFunctionalTest",
        "module": "acceptance-tests",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      }
    ]
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "`test-modules-conventions`: the conventions the two modules switch off",
      "note": "The harness's 20 visibilities and its API dump, and detekt's findings in both modules. The lines that switch the conventions off then go. It has no issue yet; the roadmap makes it due with this change. Not decided: whether it is filed now, or once #71 has settled what a module that holds only tests takes (consequences.md §7)."
    },
    {
      "name": "How the framework numbers its own bug-fix releases",
      "note": "With a higher last number alone, or with a letter too: the README allows both. With the last number alone, Dependabot offers every later release here. The framework's first bug-fix release needs the answer (consequences.md §7)."
    },
    {
      "name": "The first runs on GitHub with the import in the settings",
      "note": "CI on this change before the merge, the Pages workflow at the merge, and the release workflow at the next change that moves a version. They show that each resolves the release (consequences.md §7)."
    },
    {
      "name": "The move to the next release of the framework",
      "note": "The version in the settings moves with the first release after this change, by Dependabot where it offers the step and else by hand. That move shows whether a later release runs on this build. The first change Dependabot opens shows whether it can make one (consequences.md §7, §9)."
    },
    {
      "name": "A look at what Dependabot monitors, right after the merge",
      "note": "The repository's dependency graph lists the files Dependabot reads. The settings script among them shows that the file works before a release needs it (consequences.md §7)."
    },
    {
      "issue": 79,
      "title": "The framework's own modules built and published by its latest release",
      "note": "It also weighs one definition for the two test-set statements that both scripts repeat, as it gives four more modules the same need (consequences.md §7)."
    },
    {
      "name": "The workflows' action pins moved by the same Dependabot file",
      "note": "A later change to that file. It has no issue: no move of a library needs it (consequences.md §7)."
    },
    {
      "issue": 74,
      "title": "The Pages workflow still resolves from Maven Central alone, so Central's HTTP 429 can fail a site deploy",
      "note": "The Pages workflow asks Maven Central for four more small artifacts with this change (consequences.md §5, §7)."
    }
  ],
  "documents": [
    {
      "label": "The roadmap's section on this repository's own build",
      "path": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build",
      "note": "the design this change follows: what each release can take over, and what names it"
    },
    {
      "label": "The roadmap's findings on this build",
      "path": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md",
      "note": "what was tried on `1.0.0`, and what can name the release"
    },
    {
      "label": "The framework's design",
      "path": "../1-jvm-build-framework/architecture.md#4-non-goals",
      "note": "follow-up F10, which this issue carries out"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The Verdict of \"What moves the release's version\" said that the Dependabot file moves the version of the imported catalog. The file lets it move: Dependabot offers no step that adds, changes or drops a letter at the end of the version, and such a step is made by hand. The first statement is corrected and two are added, as the plan now says in sections 1 and 5.1; the file's settings are the ones first planned. The function's sentence on Dependabot is corrected the same way.",
        "when": "2026-12-26"
      },
      {
        "what": "An implementation stage's report of 2026-12-26 02:39:10 UTC is reworded in the report that closed release: Dependabot does not offer every later version, so the file lets the version move and does not move it by itself. The passage now reads \"Dependabot may move that version alone\".",
        "when": "2026-12-26",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-26T02:39:10Z",
          "from": "sha256:36d4a828f6c3",
          "to": "sha256:45b3b4b9beb6"
        }
      }
    ]
  },
  "issueBoards": {
    "1": "../1-jvm-build-framework/dashboard.html",
    "65": "../65-roadmap-after-1-0-0/dashboard.html"
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "test-harness": "../../dashboards/test-harness/index.html",
      "acceptance-tests": "../../dashboards/acceptance-tests/index.html",
      "repository-build": "../../dashboards/repository-build/index.html",
      "continuous-integration": "../../dashboards/continuous-integration/index.html"
    }
  }
}
);
