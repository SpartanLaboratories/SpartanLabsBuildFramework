/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 6,
  "slug": "6-base-plugin",
  "folder": "docs/plans/1-jvm-build-framework/6-base-plugin",
  "kind": "issue",
  "title": "The base plugin",
  "issueTitle": "The base plugin",
  "function": "Adds the module `build-base` and its plugin `io.github.spartanlaboratories.build.base`, the base the framework's other plugins build on: the settings root `spartanBuild`, holding the settings that describe a library whichever Kotlin target it has; the toolchain as a convention; detekt with the framework's baseline first, a library's own file last, and each compilation's type-resolving task on `check`; the named test sets and their test dependencies, which a target plugin reaches through a seam behind the framework's own opt-in marker; and constants generated from the catalog, with the framework's own version. Every plugin and task logs through Gradle's logger. Its tests by set settle whether detekt's rule fires on Kotlin 2.5 sources and whether the Kotlin Gradle plugin 2.5.0 runs under TestKit on Gradle 9.7.1. Nothing is published, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-13T16:31:08Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-6-base-plugin",
  "baseline": {
    "ref": "main",
    "sha": "0bc78d2ca01f9e273f40d3cafd58a18ebfd3a7ce",
    "date": "2026-12-13"
  },
  "asBuilt": {
    "sha": "46303221491ab93b8e743a926ad48eae0091726d",
    "merge": "46303221491ab93b8e743a926ad48eae0091726d",
    "pr": 30,
    "date": "2026-12-13",
    "at": "2026-12-13T22:40:34Z",
    "footprint": {
      "computed": {
        "base": "0bc78d2",
        "merge": "4630322",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 76,
        "add": 40220,
        "del": 4262,
        "byKind": {
          "code": {
            "files": 13,
            "add": 573,
            "del": 0
          },
          "tests": {
            "files": 27,
            "add": 1837,
            "del": 13
          },
          "dump": {
            "files": 1,
            "add": 27,
            "del": 0
          },
          "build": {
            "files": 9,
            "add": 239,
            "del": 5
          },
          "documents": {
            "files": 10,
            "add": 8764,
            "del": 9
          },
          "boards": {
            "files": 16,
            "add": 28780,
            "del": 4235
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 23,
          "add": 37466,
          "del": 4236,
          "kinds": {
            "documents": 8687,
            "boards": 33015
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 37297,
              "del": 4161,
              "kinds": {
                "documents": 8687,
                "boards": 32771
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 16,
                  "add": 36322,
                  "del": 4002,
                  "kinds": {
                    "documents": 8687,
                    "boards": 31637
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/6-base-plugin/",
                      "files": 7,
                      "add": 26514,
                      "del": 0,
                      "kinds": {
                        "documents": 8660,
                        "boards": 17854
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/5-ci/",
                      "files": 3,
                      "add": 3754,
                      "del": 1702,
                      "kinds": {
                        "boards": 5456
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/4-test-harness/",
                      "files": 1,
                      "add": 4,
                      "del": 0,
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
              "files": 4,
              "add": 169,
              "del": 75,
              "kinds": {
                "boards": 244
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-base/",
          "files": 36,
          "add": 2352,
          "del": 0,
          "kinds": {
            "code": 573,
            "tests": 1651,
            "dump": 27,
            "build": 101
          },
          "system": "base-plugin",
          "children": [
            {
              "path": "build-base/src/",
              "files": 34,
              "add": 2224,
              "del": 0,
              "kinds": {
                "code": 573,
                "tests": 1651
              },
              "system": "base-plugin",
              "children": [
                {
                  "path": "build-base/src/test/",
                  "files": 21,
                  "add": 1651,
                  "del": 0,
                  "kinds": {
                    "tests": 1651
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/test/kotlin/",
                      "files": 21,
                      "add": 1651,
                      "del": 0,
                      "kinds": {
                        "tests": 1651
                      },
                      "system": "base-plugin"
                    }
                  ]
                },
                {
                  "path": "build-base/src/main/",
                  "files": 13,
                  "add": 573,
                  "del": 0,
                  "kinds": {
                    "code": 573
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/main/kotlin/",
                      "files": 12,
                      "add": 569,
                      "del": 0,
                      "kinds": {
                        "code": 569
                      },
                      "system": "base-plugin"
                    },
                    {
                      "path": "build-base/src/main/resources/",
                      "files": 1,
                      "add": 4,
                      "del": 0,
                      "kinds": {
                        "code": 4
                      },
                      "system": "base-plugin"
                    }
                  ]
                }
              ]
            },
            {
              "path": "build-base/api/",
              "files": 1,
              "add": 27,
              "del": 0,
              "kinds": {
                "dump": 27
              },
              "system": "base-plugin"
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 9,
          "add": 301,
          "del": 12,
          "kinds": {
            "tests": 187,
            "build": 126
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 8,
              "add": 298,
              "del": 10,
              "kinds": {
                "tests": 187,
                "build": 121
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 4,
                  "add": 179,
                  "del": 8,
                  "kinds": {
                    "tests": 187
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 4,
                      "add": 179,
                      "del": 8,
                      "kinds": {
                        "tests": 187
                      },
                      "system": "repository-build"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 4,
                  "add": 119,
                  "del": 2,
                  "kinds": {
                    "build": 121
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 4,
                      "add": 119,
                      "del": 2,
                      "kinds": {
                        "build": 121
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
          "files": 3,
          "add": 18,
          "del": 5,
          "kinds": {
            "tests": 12,
            "build": 11
          },
          "system": "test-harness",
          "children": [
            {
              "path": "test-harness/src/",
              "files": 2,
              "add": 7,
              "del": 5,
              "kinds": {
                "tests": 12
              },
              "system": "test-harness",
              "children": [
                {
                  "path": "test-harness/src/test/",
                  "files": 2,
                  "add": 7,
                  "del": 5,
                  "kinds": {
                    "tests": 12
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/test/kotlin/",
                      "files": 2,
                      "add": 7,
                      "del": 5,
                      "kinds": {
                        "tests": 12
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
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/dashboard.html",
          "add": 9703,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/plan.md",
          "add": 4285,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/plan.js",
          "add": 4077,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/plan.json",
          "add": 4074,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/superseded/plan-2026-12-13.md",
          "add": 3992,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 2038,
          "del": 795,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 1995,
          "del": 752,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 1995,
          "del": 752,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/dashboard.html",
          "add": 1252,
          "del": 568,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/plan.js",
          "add": 1251,
          "del": 567,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/5-ci/plan.json",
          "add": 1251,
          "del": 567,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 325,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 325,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 325,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/consequences.md",
          "add": 239,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 143,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt",
          "add": 171,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt",
          "add": 167,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
          "add": 144,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/final-implementation.md",
          "add": 144,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/support/base/BaseSamples.kt",
          "add": 140,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/DetektLayeringIntegrationTest.kt",
          "add": 127,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
          "add": 113,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/build.gradle.kts",
          "add": 101,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt",
          "add": 93,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/CatalogNotationsDeterministicTest.kt",
          "add": 92,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/TestSetDeterministicTest.kt",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/MultiplatformIntegrationTest.kt",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/StaticAnalysisIntegrationTest.kt",
          "add": 81,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt",
          "add": 80,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/TestSetSelectionIntegrationTest.kt",
          "add": 78,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt",
          "add": 77,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/GenerateBuildVersions.kt",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt",
          "add": 73,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/TestSet.kt",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/ModuleWithoutKotlinIntegrationTest.kt",
          "add": 65,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/GenerateBuildVersionsComponentTest.kt",
          "add": 58,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt",
          "add": 56,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/CompilationAnalysis.kt",
          "add": 52,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "README.md",
          "add": 46,
          "del": 5,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/support/base/InMemoryProjects.kt",
          "add": 49,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt",
          "add": 48,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildFeaturesIntegrationTest.kt",
          "add": 44,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt",
          "add": 40,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/WriteDetektBaselineConfig.kt",
          "add": 35,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildFrameworkComponentTest.kt",
          "add": 34,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/TestSetsSettings.kt",
          "add": 32,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/CatalogNotations.kt",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 27,
          "del": 3,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 26,
        "add": 298,
        "del": 41
      }
    }
  },
  "systems": [
    {
      "slug": "base-plugin",
      "name": "Base plugin",
      "slot": 3,
      "top": "Base plugin",
      "status": "built",
      "board": "docs/dashboards/base-plugin/index.html"
    },
    {
      "slug": "repository-build",
      "name": "Repository build",
      "slot": 1,
      "top": "Repository build",
      "status": "built",
      "board": "docs/dashboards/repository-build/index.html"
    },
    {
      "slug": "test-harness",
      "name": "Test harness",
      "slot": 8,
      "top": "Test harness",
      "status": "built",
      "board": "docs/dashboards/test-harness/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-13T22:40:34Z",
    "updated": "2026-12-13T22:40:34Z",
    "detail": "Landed in PR #30.",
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
      "since": "2026-12-13T20:01:39Z"
    },
    "stages": [
      {
        "id": "build-logic",
        "name": "Shared build logic",
        "state": "done",
        "rows": [
          "generated-constants",
          "target-seam",
          "module-wiring"
        ],
        "brief": "A plugin module gets its run-time constants and its carried plugins' coordinates from build-logic, its API dump leaves out experimental members, and its tests can depend on the harness.",
        "kind": "work",
        "steps": [
          {
            "id": "generator",
            "name": "Write GenerateBuildVersions",
            "state": "done",
            "finished": "2026-12-13T19:33:13Z"
          },
          {
            "id": "notations",
            "name": "Write the catalog helpers",
            "state": "done",
            "finished": "2026-12-13T19:33:23Z"
          },
          {
            "id": "marker",
            "name": "Leave the opt-in marker's members out of the dump",
            "state": "done",
            "finished": "2026-12-13T19:33:28Z"
          },
          {
            "id": "harness",
            "name": "Compile the harness for Java 17",
            "state": "done",
            "finished": "2026-12-13T19:33:34Z"
          },
          {
            "id": "tests",
            "name": "Write and extend the component tests",
            "state": "done",
            "finished": "2026-12-13T19:34:52Z"
          }
        ],
        "ref": "plan.md#stage-build-logic",
        "started": "2026-12-13T19:32:21Z",
        "finished": "2026-12-13T19:34:52Z",
        "report": "build-logic has the task type that generates a plugin module's run-time constants, the two catalog helpers and the opt-in marker's name, and the plugin-module convention leaves what the marker marks out of the API dump. The harness is compiled for Java 17. ./gradlew :build-logic:check :test-harness:check passed: 115 tests in build-logic and 234 in test-harness, none failed or skipped."
      },
      {
        "id": "module",
        "name": "Module and settings",
        "state": "done",
        "rows": [
          "module-wiring",
          "settings-root",
          "toolchain",
          "generated-constants",
          "detekt-baseline",
          "target-seam",
          "logging",
          "base-plugin-tests"
        ],
        "brief": "build-base is in the build, registers spartanBuild with its defaults, sets the toolchain convention and holds its generated constants.",
        "kind": "work",
        "steps": [
          {
            "id": "include",
            "name": "Add the module, its script and the detekt configuration",
            "state": "done",
            "finished": "2026-12-13T19:35:09Z"
          },
          {
            "id": "aggregate",
            "name": "Add the module to the API reference",
            "state": "done",
            "finished": "2026-12-13T19:35:15Z"
          },
          {
            "id": "settings",
            "name": "Write the settings types, the annotations and the version accessor",
            "state": "done",
            "finished": "2026-12-13T19:35:20Z"
          },
          {
            "id": "plugin",
            "name": "Write the plugin",
            "state": "done",
            "finished": "2026-12-13T19:35:27Z"
          },
          {
            "id": "dump",
            "name": "Write the API dump",
            "state": "done",
            "finished": "2026-12-13T19:35:45Z"
          },
          {
            "id": "tests",
            "name": "Write the gating and component tests",
            "state": "done",
            "finished": "2026-12-13T19:36:13Z"
          }
        ],
        "ref": "plan.md#stage-module",
        "started": "2026-12-13T19:34:52Z",
        "finished": "2026-12-13T19:36:13Z",
        "report": "build-base is a project of the build and a member of the API reference. It registers spartanBuild with its defaults, makes the toolchain setting the default of Gradle's own and holds its generated constants. ./gradlew :build-base:apiDump wrote the API dump, and ./gradlew :build-base:check :build-logic:check passed: 15 tests in build-base and 116 in build-logic, none failed or skipped."
      },
      {
        "id": "detekt",
        "name": "detekt",
        "state": "done",
        "rows": [
          "detekt-baseline",
          "detekt-check",
          "logging",
          "base-plugin-tests"
        ],
        "brief": "detekt comes with the Kotlin plugin, reads the framework's configuration under the library's, and check runs each compilation's analysis.",
        "kind": "work",
        "steps": [
          {
            "id": "task",
            "name": "Write the configuration's task",
            "state": "done",
            "finished": "2026-12-13T19:36:27Z"
          },
          {
            "id": "convention",
            "name": "Apply and configure detekt",
            "state": "done",
            "finished": "2026-12-13T19:36:32Z"
          },
          {
            "id": "check",
            "name": "Join each compilation's analysis to check",
            "state": "done",
            "finished": "2026-12-13T19:36:43Z"
          },
          {
            "id": "tests",
            "name": "Write the component and integration tests",
            "state": "done",
            "finished": "2026-12-13T19:38:00Z"
          }
        ],
        "ref": "plan.md#stage-detekt",
        "started": "2026-12-13T19:36:13Z",
        "finished": "2026-12-13T19:38:00Z",
        "report": "detekt comes with the module's Kotlin plugin, reads the framework's configuration under the library's own, and check depends on the type-resolving analysis of each JVM compilation. ./gradlew :build-base:check passed with 25 tests, and ./gradlew :build-base:integrationTest passed with 10 in 51 seconds, the seeded violation among them; none failed or skipped."
      },
      {
        "id": "test-sets",
        "name": "Test sets and seam",
        "state": "done",
        "rows": [
          "test-sets",
          "target-seam",
          "logging",
          "base-plugin-tests"
        ],
        "brief": "A plugin that brings a Kotlin target registers the seven set tasks and the test dependencies through one opt-in seam.",
        "kind": "work",
        "steps": [
          {
            "id": "sets",
            "name": "Write the named test sets",
            "state": "done",
            "finished": "2026-12-13T19:38:13Z"
          },
          {
            "id": "seam",
            "name": "Write the target seam",
            "state": "done",
            "finished": "2026-12-13T19:38:22Z"
          },
          {
            "id": "tests",
            "name": "Write the deterministic, component, gating and integration tests",
            "state": "done",
            "finished": "2026-12-13T19:39:49Z"
          }
        ],
        "ref": "plan.md#stage-test-sets",
        "started": "2026-12-13T19:38:00Z",
        "finished": "2026-12-13T19:39:49Z",
        "report": "The seven named test sets and the opt-in target seam are in place: one call registers the set tasks over a Kotlin target's tests and another adds the test dependencies. ./gradlew :build-base:check passed with 44 tests, and ./gradlew :build-base:integrationTest passed with 20 in 61 seconds; none failed or skipped."
      },
      {
        "id": "prose",
        "name": "Prose",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, CONTRIBUTING, the CHANGELOG and two comments of the harness's tests say what the unit adds.",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "Write the README's part",
            "state": "done",
            "finished": "2026-12-13T19:40:10Z"
          },
          {
            "id": "contributing",
            "name": "Write CONTRIBUTING's part",
            "state": "done",
            "finished": "2026-12-13T19:40:21Z"
          },
          {
            "id": "changelog",
            "name": "Write the CHANGELOG entry",
            "state": "done",
            "finished": "2026-12-13T19:40:32Z"
          },
          {
            "id": "comments",
            "name": "Correct the two stale comments",
            "state": "done",
            "finished": "2026-12-13T19:40:40Z"
          }
        ],
        "ref": "plan.md#stage-prose",
        "started": "2026-12-13T19:39:49Z",
        "finished": "2026-12-13T19:40:41Z",
        "report": "The README has the base plugin's section and its corrected sentences, CONTRIBUTING says what a plugin module is and applies, the CHANGELOG has its entry under Unreleased, and the two comments of the harness's tests say that the sample has no detekt configuration. Nothing was run for this stage."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "base-plugin-tests"
        ],
        "brief": "The whole build, the nested-build sets and the API reference have run and their outcomes are recorded.",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "Run ./gradlew build",
            "state": "done",
            "finished": "2026-12-13T19:41:03Z"
          },
          {
            "id": "nested-builds",
            "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
            "state": "done",
            "finished": "2026-12-13T19:46:36Z"
          },
          {
            "id": "api-reference",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages for a version",
            "state": "done",
            "finished": "2026-12-13T19:47:13Z"
          },
          {
            "id": "record",
            "name": "Record the outcomes",
            "state": "done",
            "finished": "2026-12-13T19:47:46Z"
          }
        ],
        "ref": "plan.md#stage-verification",
        "started": "2026-12-13T19:40:41Z",
        "finished": "2026-12-13T19:47:46Z",
        "report": "The whole build, the nested-build sets and the API reference passed. ./gradlew build passed with 116 tests in build-logic, 234 in test-harness and 44 in build-base. ./gradlew integrationTest e2eTest nonfunctionalTest --continue passed from an empty TestKit home in 4 minutes 2 seconds with 78 tests, and filled the home with 1.24 GB. ./gradlew dokkaGeneratePublicationHtml rendered build-base's pages, and none of them shows a version. The two numbers of the README and CONTRIBUTING follow the measured run.",
        "result": "passed"
      },
      {
        "id": "detekt-defaults",
        "name": "detekt's defaults",
        "state": "done",
        "rows": [
          "detekt-baseline",
          "base-plugin-tests",
          "generated-constants",
          "prose"
        ],
        "brief": "detekt's own task writes detekt's default configuration to a file that no analysis reads, a module below the root is shown to read the root's detekt file, and the catalog helpers have their tests.",
        "steps": [
          {
            "id": "task",
            "name": "Give detekt's own configuration task its file, with its tests"
          },
          {
            "id": "root-file",
            "name": "Show a module below the root reading the root's file"
          },
          {
            "id": "helpers",
            "name": "Test the catalog helpers and bring the sets' descriptions up to date"
          },
          {
            "id": "readme",
            "name": "Say in the README what the library's file needs and where detekt's defaults are written"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes"
          }
        ],
        "ref": "plan.md#stage-detekt-defaults",
        "started": "2026-12-13T20:34:42Z",
        "finished": "2026-12-13T20:39:10Z",
        "report": "detekt's configuration task writes to a file of its own that no analysis reads, a module below the root is shown to read the root's detekt file, and the catalog helpers have their tests. `check` runs 119 tests in build-logic, 234 in test-harness and 49 in build-base; the nested sets run 21 in build-base and 58 in test-harness. All pass."
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "Add four minor test assertions",
          "state": "done",
          "started": "2026-12-13T21:03:23Z",
          "finished": "2026-12-13T21:09:14Z",
          "report": "The four assertions are in, and each fails when the code it guards is broken. build-base has 52 tests on `check`; all 484 tests of the three modules pass, freshly run."
        }
      ]
    },
    "open": [
      {
        "text": "Where detekt's detektGenerateConfig task writes in a library that has no configuration file of its own, and what the generated file does to the framework's rule.",
        "raised": "Quality Review 1",
        "ref": "../../../../build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt:33",
        "shownOpen": "2026-12-13T20:01:39Z",
        "resolved": "2026-12-13T20:34:42Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-13T22:40:34Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-13T16:31:08Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-13T16:31:08Z",
          "ended": "2026-12-13T17:17:21Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-13T16:31:08Z"
          },
          "detail": "Sized; the interview starts."
        }
      ],
      "plan": [
        {
          "since": "2026-12-13T17:17:21Z",
          "ended": "2026-12-13T18:50:28Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-13T18:48:35Z"
          },
          "detail": "The consequences document records what the first published module changes in this repository, seven things every later plugin module is bound to, what each later unit meets, which follow-ups of the landed units close here, five follow-ups and four known gaps.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-13T17:17:21Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-13T17:17:21Z",
                "finished": "2026-12-13T17:38:16Z",
                "report": "The design's slice holds against the code on main, and trial builds settled assumptions A2, A7, U7 and A1; three details differ from the design: the settings types take an internal constructor because Gradle refuses a protected one, detekt is applied together with the module's Kotlin plugin because it cannot load without it, and the test harness moves to Java 17 so a plugin module can depend on it."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-13T17:38:16Z",
                "finished": "2026-12-13T18:23:23Z",
                "report": "The plan is drafted in full: the module's design, every file it adds or changes, its 64 tests by set, the prose and six stages, with the whole build, the nested-build sets and the API reference passing in a trial of its sources."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-13T18:23:23Z",
                "finished": "2026-12-13T18:39:29Z",
                "report": "The plan holds against the design, the landed units and the nine acceptance criteria: its stages were built in order on a clean copy of the branch and each ended green, with 44 tests on check and 20 in the nested-build set, and the rule for a library's root script was corrected to say that a root that names the base plugin names the Kotlin plugin too.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-13T18:39:29Z",
                "finished": "2026-12-13T18:48:35Z",
                "report": "The consequences document records what the first published module changes in this repository, seven things every later plugin module is bound to, what each later unit meets, which follow-ups of the landed units close here, five follow-ups and four known gaps."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-13T18:48:35Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "detekt cannot be applied in a module with no Kotlin plugin. How does the base plugin apply it?",
              "options": [
                "With the module's Kotlin plugin, with a dated note in the design's section 6.3",
                "Always, the base plugin carrying the Kotlin plugin as a dependency",
                "With the module's Kotlin plugin, the design's text left as it is"
              ],
              "answer": null,
              "asked": "2026-12-13T18:50:28Z",
              "answered": "2026-12-13T19:30:48Z"
            },
            {
              "text": "The test harness is now compiled for Java 17, and its as-built record lists Java 21. What is done with the record?",
              "options": [
                "A dated note says the harness is now compiled for Java 17",
                "The record is left as it is"
              ],
              "answer": null,
              "asked": "2026-12-13T18:50:28Z",
              "answered": "2026-12-13T19:30:48Z"
            }
          ]
        },
        {
          "since": "2026-12-13T19:30:48Z",
          "ended": "2026-12-13T19:30:48Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-13T19:30:48Z"
          },
          "detail": "detekt is applied with the module's Kotlin plugin, with a dated note in the design's section 6.3, and the test harness's record gets a dated note on Java 17.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-13T17:17:21Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-13T17:17:21Z",
                "finished": "2026-12-13T17:38:16Z",
                "report": "The design's slice holds against the code on main, and trial builds settled assumptions A2, A7, U7 and A1; three details differ from the design: the settings types take an internal constructor because Gradle refuses a protected one, detekt is applied together with the module's Kotlin plugin because it cannot load without it, and the test harness moves to Java 17 so a plugin module can depend on it."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-13T17:38:16Z",
                "finished": "2026-12-13T18:23:23Z",
                "report": "The plan is drafted in full: the module's design, every file it adds or changes, its 64 tests by set, the prose and six stages, with the whole build, the nested-build sets and the API reference passing in a trial of its sources."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-13T18:23:23Z",
                "finished": "2026-12-13T18:39:29Z",
                "report": "The plan holds against the design, the landed units and the nine acceptance criteria: its stages were built in order on a clean copy of the branch and each ended green, with 44 tests on check and 20 in the nested-build set, and the rule for a library's root script was corrected to say that a root that names the base plugin names the Kotlin plugin too.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-13T18:39:29Z",
                "finished": "2026-12-13T18:48:35Z",
                "report": "The consequences document records what the first published module changes in this repository, seven things every later plugin module is bound to, what each later unit meets, which follow-ups of the landed units close here, five follow-ups and four known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-13T18:48:35Z",
                "finished": "2026-12-13T19:30:48Z",
                "report": "The plan and its consequences are complete, with no open point: six stages, each tried in a scratch copy of the branch."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-13T19:30:48Z",
          "ended": "2026-12-13T19:32:21Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-13T19:30:48Z"
          },
          "detail": "The plan and its consequences are complete, with no open point: six stages, each tried in a scratch copy of the branch.",
          "branch": "feat/issue-6-base-plugin"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-13T19:32:21Z",
          "ended": "2026-12-13T19:48:23Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T19:47:46Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The whole build, the nested-build sets and the API reference passed. ./gradlew build passed with 116 tests in build-logic, 234 in test-harness and 44 in build-base. ./gradlew integrationTest e2eTest nonfunctionalTest --continue passed from an empty TestKit home in 4 minutes 2 seconds with 78 tests, and filled the home with 1.24 GB. ./gradlew dokkaGeneratePublicationHtml rendered build-base's pages, and none of them shows a version. The two numbers of the README and CONTRIBUTING follow the measured run.",
          "stages": [
            {
              "id": "build-logic",
              "name": "Shared build logic",
              "state": "done",
              "rows": [
                "generated-constants",
                "target-seam",
                "module-wiring"
              ],
              "brief": "A plugin module gets its run-time constants and its carried plugins' coordinates from build-logic, its API dump leaves out experimental members, and its tests can depend on the harness.",
              "kind": "work",
              "steps": [
                {
                  "id": "generator",
                  "name": "Write GenerateBuildVersions",
                  "state": "done",
                  "finished": "2026-12-13T19:33:13Z"
                },
                {
                  "id": "notations",
                  "name": "Write the catalog helpers",
                  "state": "done",
                  "finished": "2026-12-13T19:33:23Z"
                },
                {
                  "id": "marker",
                  "name": "Leave the opt-in marker's members out of the dump",
                  "state": "done",
                  "finished": "2026-12-13T19:33:28Z"
                },
                {
                  "id": "harness",
                  "name": "Compile the harness for Java 17",
                  "state": "done",
                  "finished": "2026-12-13T19:33:34Z"
                },
                {
                  "id": "tests",
                  "name": "Write and extend the component tests",
                  "state": "done",
                  "finished": "2026-12-13T19:34:52Z"
                }
              ],
              "ref": "plan.md#stage-build-logic",
              "started": "2026-12-13T19:32:21Z",
              "finished": "2026-12-13T19:34:52Z",
              "report": "build-logic has the task type that generates a plugin module's run-time constants, the two catalog helpers and the opt-in marker's name, and the plugin-module convention leaves what the marker marks out of the API dump. The harness is compiled for Java 17. ./gradlew :build-logic:check :test-harness:check passed: 115 tests in build-logic and 234 in test-harness, none failed or skipped."
            },
            {
              "id": "module",
              "name": "Module and settings",
              "state": "done",
              "rows": [
                "module-wiring",
                "settings-root",
                "toolchain",
                "generated-constants",
                "detekt-baseline",
                "target-seam",
                "logging",
                "base-plugin-tests"
              ],
              "brief": "build-base is in the build, registers spartanBuild with its defaults, sets the toolchain convention and holds its generated constants.",
              "kind": "work",
              "steps": [
                {
                  "id": "include",
                  "name": "Add the module, its script and the detekt configuration",
                  "state": "done",
                  "finished": "2026-12-13T19:35:09Z"
                },
                {
                  "id": "aggregate",
                  "name": "Add the module to the API reference",
                  "state": "done",
                  "finished": "2026-12-13T19:35:15Z"
                },
                {
                  "id": "settings",
                  "name": "Write the settings types, the annotations and the version accessor",
                  "state": "done",
                  "finished": "2026-12-13T19:35:20Z"
                },
                {
                  "id": "plugin",
                  "name": "Write the plugin",
                  "state": "done",
                  "finished": "2026-12-13T19:35:27Z"
                },
                {
                  "id": "dump",
                  "name": "Write the API dump",
                  "state": "done",
                  "finished": "2026-12-13T19:35:45Z"
                },
                {
                  "id": "tests",
                  "name": "Write the gating and component tests",
                  "state": "done",
                  "finished": "2026-12-13T19:36:13Z"
                }
              ],
              "ref": "plan.md#stage-module",
              "started": "2026-12-13T19:34:52Z",
              "finished": "2026-12-13T19:36:13Z",
              "report": "build-base is a project of the build and a member of the API reference. It registers spartanBuild with its defaults, makes the toolchain setting the default of Gradle's own and holds its generated constants. ./gradlew :build-base:apiDump wrote the API dump, and ./gradlew :build-base:check :build-logic:check passed: 15 tests in build-base and 116 in build-logic, none failed or skipped."
            },
            {
              "id": "detekt",
              "name": "detekt",
              "state": "done",
              "rows": [
                "detekt-baseline",
                "detekt-check",
                "logging",
                "base-plugin-tests"
              ],
              "brief": "detekt comes with the Kotlin plugin, reads the framework's configuration under the library's, and check runs each compilation's analysis.",
              "kind": "work",
              "steps": [
                {
                  "id": "task",
                  "name": "Write the configuration's task",
                  "state": "done",
                  "finished": "2026-12-13T19:36:27Z"
                },
                {
                  "id": "convention",
                  "name": "Apply and configure detekt",
                  "state": "done",
                  "finished": "2026-12-13T19:36:32Z"
                },
                {
                  "id": "check",
                  "name": "Join each compilation's analysis to check",
                  "state": "done",
                  "finished": "2026-12-13T19:36:43Z"
                },
                {
                  "id": "tests",
                  "name": "Write the component and integration tests",
                  "state": "done",
                  "finished": "2026-12-13T19:38:00Z"
                }
              ],
              "ref": "plan.md#stage-detekt",
              "started": "2026-12-13T19:36:13Z",
              "finished": "2026-12-13T19:38:00Z",
              "report": "detekt comes with the module's Kotlin plugin, reads the framework's configuration under the library's own, and check depends on the type-resolving analysis of each JVM compilation. ./gradlew :build-base:check passed with 25 tests, and ./gradlew :build-base:integrationTest passed with 10 in 51 seconds, the seeded violation among them; none failed or skipped."
            },
            {
              "id": "test-sets",
              "name": "Test sets and seam",
              "state": "done",
              "rows": [
                "test-sets",
                "target-seam",
                "logging",
                "base-plugin-tests"
              ],
              "brief": "A plugin that brings a Kotlin target registers the seven set tasks and the test dependencies through one opt-in seam.",
              "kind": "work",
              "steps": [
                {
                  "id": "sets",
                  "name": "Write the named test sets",
                  "state": "done",
                  "finished": "2026-12-13T19:38:13Z"
                },
                {
                  "id": "seam",
                  "name": "Write the target seam",
                  "state": "done",
                  "finished": "2026-12-13T19:38:22Z"
                },
                {
                  "id": "tests",
                  "name": "Write the deterministic, component, gating and integration tests",
                  "state": "done",
                  "finished": "2026-12-13T19:39:49Z"
                }
              ],
              "ref": "plan.md#stage-test-sets",
              "started": "2026-12-13T19:38:00Z",
              "finished": "2026-12-13T19:39:49Z",
              "report": "The seven named test sets and the opt-in target seam are in place: one call registers the set tasks over a Kotlin target's tests and another adds the test dependencies. ./gradlew :build-base:check passed with 44 tests, and ./gradlew :build-base:integrationTest passed with 20 in 61 seconds; none failed or skipped."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, CONTRIBUTING, the CHANGELOG and two comments of the harness's tests say what the unit adds.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-13T19:40:10Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-13T19:40:21Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-13T19:40:32Z"
                },
                {
                  "id": "comments",
                  "name": "Correct the two stale comments",
                  "state": "done",
                  "finished": "2026-12-13T19:40:40Z"
                }
              ],
              "ref": "plan.md#stage-prose",
              "started": "2026-12-13T19:39:49Z",
              "finished": "2026-12-13T19:40:41Z",
              "report": "The README has the base plugin's section and its corrected sentences, CONTRIBUTING says what a plugin module is and applies, the CHANGELOG has its entry under Unreleased, and the two comments of the harness's tests say that the sample has no detekt configuration. Nothing was run for this stage."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "base-plugin-tests"
              ],
              "brief": "The whole build, the nested-build sets and the API reference have run and their outcomes are recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-13T19:41:03Z"
                },
                {
                  "id": "nested-builds",
                  "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
                  "state": "done",
                  "finished": "2026-12-13T19:46:36Z"
                },
                {
                  "id": "api-reference",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages for a version",
                  "state": "done",
                  "finished": "2026-12-13T19:47:13Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes",
                  "state": "done",
                  "finished": "2026-12-13T19:47:46Z"
                }
              ],
              "ref": "plan.md#stage-verification",
              "started": "2026-12-13T19:40:41Z",
              "finished": "2026-12-13T19:47:46Z",
              "report": "The whole build, the nested-build sets and the API reference passed. ./gradlew build passed with 116 tests in build-logic, 234 in test-harness and 44 in build-base. ./gradlew integrationTest e2eTest nonfunctionalTest --continue passed from an empty TestKit home in 4 minutes 2 seconds with 78 tests, and filled the home with 1.24 GB. ./gradlew dokkaGeneratePublicationHtml rendered build-base's pages, and none of them shows a version. The two numbers of the README and CONTRIBUTING follow the measured run.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-13T19:48:23Z",
          "ended": "2026-12-13T20:01:39Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T19:48:23Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T20:01:39Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "severity": {
                "minor": 6,
                "other": 3
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/6-base-plugin/ca070e8d/tests/index.html",
              "note": "Changes requested on 9 findings, 8 on the tests and 1 on the code, 6 of them minor. They touch eight Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the settings root `spartanBuild`, the toolchain convention, the generated constants, `build-base` and its plugin in the build, the named test sets and their dependencies, and the module's tests by set. On the tests, eight promises are tested in only one of their shapes. In the code, detekt's own task that generates a library's configuration, `detektGenerateConfig`, writes to the framework's generated file instead of the library's; where it writes in a library with no configuration file of its own is left open for the plan. The test check ran every test of the three modules, and all 472 passed. The plan is re-passed on the configuration task, the submodule test and the catalog helpers' test, six small test gaps are closed beside it, then comes what the revised plan settles, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-13T20:39:10Z",
          "ended": "2026-12-13T20:49:21Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T20:39:10Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T20:49:21Z",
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
              "reportCopy": "1-jvm-build-framework/6-base-plugin/949b5d33/tests/index.html",
              "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch four Rows: detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The nine findings of Quality Review 1 are closed. Two assertions are still missing: that the analysis runs on `check` for a multiplatform module's JVM target with a name of its own, and that each set's task carries its own set's description. The test check ran every test of the three modules, freshly, and all 481 passed. Two component tests are sharpened, with no change to the production code, then comes Quality Review 3."
            }
          ]
        },
        {
          "since": "2026-12-13T20:51:51Z",
          "ended": "2026-12-13T21:03:23Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-13T20:51:51Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T21:03:23Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/6-base-plugin/dda89436/tests/index.html",
              "note": "Changes requested on 4 findings, all on the tests, all 4 minor. They touch five Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The code has no finding. Four assertions are missing: that a compilation added late to a multiplatform target has its analysis on `check`, that JUnit's version list is added as a platform, that two detekt tasks carry their descriptions, and that a package name with a digit or an underscore is accepted. The test check ran every test of the three modules, freshly, and all 482 passed. The four assertions are added to existing tests on the spot, with no change to the production code, and no further Quality Review follows."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-13T20:01:39Z",
          "ended": "2026-12-13T20:39:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T20:39:10Z",
            "note": "3 of 3 stages done"
          },
          "detail": "detekt's configuration task writes to a file of its own that no analysis reads, a module below the root is shown to read the root's detekt file, and the catalog helpers have their tests. `check` runs 119 tests in build-logic, 234 in test-harness and 49 in build-base; the nested sets run 21 in build-base and 58 in test-harness. All pass.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan the configuration task, the submodule test and the catalog helpers' test",
                "state": "done",
                "started": "2026-12-13T20:01:39Z",
                "finished": "2026-12-13T20:34:42Z",
                "report": "The six small test gaps are closed. The plan now gives detekt's configuration task a file of its own in the build directory, which no analysis reads, and that change is being built with the last tests."
              },
              {
                "name": "Close six small test gaps",
                "state": "done",
                "started": "2026-12-13T20:01:39Z",
                "finished": "2026-12-13T20:34:42Z",
                "report": "The six small test gaps are closed. The plan now gives detekt's configuration task a file of its own in the build directory, which no analysis reads, and that change is being built with the last tests."
              },
              {
                "name": "Build what the revised plan settles",
                "state": "done",
                "started": "2026-12-13T20:34:42Z",
                "finished": "2026-12-13T20:39:10Z",
                "report": "detekt's configuration task writes to a file of its own that no analysis reads, a module below the root is shown to read the root's detekt file, and the catalog helpers have their tests. `check` runs 119 tests in build-logic, 234 in test-harness and 49 in build-base; the nested sets run 21 in build-base and 58 in test-harness. All pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T20:01:39Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "severity": {
                "minor": 6,
                "other": 3
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/6-base-plugin/ca070e8d/tests/index.html",
              "note": "Changes requested on 9 findings, 8 on the tests and 1 on the code, 6 of them minor. They touch eight Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the settings root `spartanBuild`, the toolchain convention, the generated constants, `build-base` and its plugin in the build, the named test sets and their dependencies, and the module's tests by set. On the tests, eight promises are tested in only one of their shapes. In the code, detekt's own task that generates a library's configuration, `detektGenerateConfig`, writes to the framework's generated file instead of the library's; where it writes in a library with no configuration file of its own is left open for the plan. The test check ran every test of the three modules, and all 472 passed. The plan is re-passed on the configuration task, the submodule test and the catalog helpers' test, six small test gaps are closed beside it, then comes what the revised plan settles, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-13T20:49:21Z",
          "ended": "2026-12-13T20:51:51Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T20:51:51Z",
            "note": "1 of 1 stage done"
          },
          "detail": "A multiplatform target named `desktop` is shown to have its analyses on `check`, and each set's task is compared with its own set's description. Both tests fail when the code they guard is broken. build-base now has 50 tests on `check`; all pass.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "name": "Test a named multiplatform target and each task's description",
                "state": "done",
                "started": "2026-12-13T20:49:21Z",
                "finished": "2026-12-13T20:51:51Z",
                "report": "A multiplatform target named `desktop` is shown to have its analyses on `check`, and each set's task is compared with its own set's description. Both tests fail when the code they guard is broken. build-base now has 50 tests on `check`; all pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T20:49:21Z",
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
              "reportCopy": "1-jvm-build-framework/6-base-plugin/949b5d33/tests/index.html",
              "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch four Rows: detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The nine findings of Quality Review 1 are closed. Two assertions are still missing: that the analysis runs on `check` for a multiplatform module's JVM target with a name of its own, and that each set's task carries its own set's description. The test check ran every test of the three modules, freshly, and all 481 passed. Two component tests are sharpened, with no change to the production code, then comes Quality Review 3."
            }
          ]
        },
        {
          "since": "2026-12-13T21:03:23Z",
          "ended": "2026-12-13T21:09:14Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T21:09:14Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The four assertions are in, and each fails when the code it guards is broken. build-base has 52 tests on `check`; all 484 tests of the three modules pass, freshly run.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Add four minor test assertions",
                "state": "done",
                "started": "2026-12-13T21:03:23Z",
                "finished": "2026-12-13T21:09:14Z",
                "report": "The four assertions are in, and each fails when the code it guards is broken. build-base has 52 tests on `check`; all 484 tests of the three modules pass, freshly run."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-13",
              "at": "2026-12-13T21:03:23Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/6-base-plugin/dda89436/tests/index.html",
              "note": "Changes requested on 4 findings, all on the tests, all 4 minor. They touch five Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The code has no finding. Four assertions are missing: that a compilation added late to a multiplatform target has its analysis on `check`, that JUnit's version list is added as a platform, that two detekt tasks carry their descriptions, and that a package name with a digit or an underscore is accepted. The test check ran every test of the three modules, freshly, and all 482 passed. The four assertions are added to existing tests on the spot, with no change to the production code, and no further Quality Review follows."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-13T21:09:14Z",
          "ended": "2026-12-13T22:34:25Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-13T22:32:10Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-13T21:11:23Z",
                "finished": "2026-12-13T21:25:36Z",
                "report": "The review has 28 findings, mostly wording and missing tags. One is a contract: the test-set seam's documentation places the failure of a bad package setting at the call, while it happens when the set's task is created."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-13T21:25:36Z",
                "finished": "2026-12-13T21:57:17Z",
                "report": "The inline documentation is corrected, the tests still pass and the API reference builds with no documentation warning. The plan documents are being brought in line with the build."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-13T21:57:17Z",
                "report": "The inline documentation is corrected, the tests still pass and the API reference builds with no documentation warning. The plan documents are being brought in line with the build."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T21:57:17Z",
                "finished": "2026-12-13T22:16:18Z",
                "report": "The plan documents record the build with four deviations, and the README and CHANGELOG already describe it."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-13T22:16:18Z",
                "report": "The plan documents record the build with four deviations, and the README and CHANGELOG already describe it."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T22:17:04Z",
                "finished": "2026-12-13T22:22:15Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T22:22:15Z",
                "finished": "2026-12-13T22:32:10Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-13T22:34:25Z",
          "ended": "2026-12-13T22:35:00Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-13T22:34:25Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-13T22:35:00Z",
          "ended": "2026-12-13T22:40:34Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-13T22:41:20Z"
          },
          "detail": "Landed in PR #30."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-13",
        "at": "2026-12-13T20:01:39Z",
        "findings": {
          "test": 8,
          "code": 1
        },
        "severity": {
          "minor": 6,
          "other": 3
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/6-base-plugin/ca070e8d/tests/index.html",
        "note": "Changes requested on 9 findings, 8 on the tests and 1 on the code, 6 of them minor. They touch eight Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the settings root `spartanBuild`, the toolchain convention, the generated constants, `build-base` and its plugin in the build, the named test sets and their dependencies, and the module's tests by set. On the tests, eight promises are tested in only one of their shapes. In the code, detekt's own task that generates a library's configuration, `detektGenerateConfig`, writes to the framework's generated file instead of the library's; where it writes in a library with no configuration file of its own is left open for the plan. The test check ran every test of the three modules, and all 472 passed. The plan is re-passed on the configuration task, the submodule test and the catalog helpers' test, six small test gaps are closed beside it, then comes what the revised plan settles, then Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-13",
        "at": "2026-12-13T20:49:21Z",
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
        "reportCopy": "1-jvm-build-framework/6-base-plugin/949b5d33/tests/index.html",
        "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch four Rows: detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The nine findings of Quality Review 1 are closed. Two assertions are still missing: that the analysis runs on `check` for a multiplatform module's JVM target with a name of its own, and that each set's task carries its own set's description. The test check ran every test of the three modules, freshly, and all 481 passed. Two component tests are sharpened, with no change to the production code, then comes Quality Review 3."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-13",
        "at": "2026-12-13T21:03:23Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 4,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/6-base-plugin/dda89436/tests/index.html",
        "note": "Changes requested on 4 findings, all on the tests, all 4 minor. They touch five Rows: detekt with the framework's baseline, detekt's type-resolving tasks on `check`, the named test sets and their dependencies, the target seam and its opt-in marker, and the module's tests by set. The code has no finding. Four assertions are missing: that a compilation added late to a multiplatform target has its analysis on `check`, that JUnit's version list is added as a platform, that two detekt tasks carry their descriptions, and that a package name with a digit or an underscore is accepted. The test check ran every test of the three modules, freshly, and all 482 passed. The four assertions are added to existing tests on the spot, with no change to the production code, and no further Quality Review follows."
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
        "text": "detekt cannot be applied in a module with no Kotlin plugin. How does the base plugin apply it?",
        "options": [
          "With the module's Kotlin plugin, with a dated note in the design's section 6.3",
          "Always, the base plugin carrying the Kotlin plugin as a dependency",
          "With the module's Kotlin plugin, the design's text left as it is"
        ],
        "answer": null,
        "asked": "2026-12-13T18:50:28Z",
        "answered": "2026-12-13T19:30:48Z"
      },
      {
        "step": "plan",
        "text": "The test harness is now compiled for Java 17, and its as-built record lists Java 21. What is done with the record?",
        "options": [
          "A dated note says the harness is now compiled for Java 17",
          "The record is left as it is"
        ],
        "answer": null,
        "asked": "2026-12-13T18:50:28Z",
        "answered": "2026-12-13T19:30:48Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-13T18:50:28Z",
        "ended": "2026-12-13T19:30:48Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-13T21:11:23Z",
          "finished": "2026-12-13T21:25:36Z",
          "report": "The review has 28 findings, mostly wording and missing tags. One is a contract: the test-set seam's documentation places the failure of a bad package setting at the call, while it happens when the set's task is created."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-13T21:25:36Z",
          "finished": "2026-12-13T21:57:17Z",
          "report": "The inline documentation is corrected, the tests still pass and the API reference builds with no documentation warning. The plan documents are being brought in line with the build."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-13T21:57:17Z",
          "report": "The inline documentation is corrected, the tests still pass and the API reference builds with no documentation warning. The plan documents are being brought in line with the build."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-13T21:57:17Z",
          "finished": "2026-12-13T22:16:18Z",
          "report": "The plan documents record the build with four deviations, and the README and CHANGELOG already describe it."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-13T22:16:18Z",
          "report": "The plan documents record the build with four deviations, and the README and CHANGELOG already describe it."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-13T22:17:04Z",
          "finished": "2026-12-13T22:22:15Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-13T22:22:15Z",
          "finished": "2026-12-13T22:32:10Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-13",
      "ref": "../architecture.md#63-the-base-plugin-build-base",
      "note": "The parent's design of the base plugin and its verified research on the settings surface, detekt and testing the plugins, checked against the code at the baseline: the build includes `test-harness` alone, the baseline file the plugin-module convention lists is missing, and the test sets, their dependencies and the generated versions exist only in `build-logic`. The three landed units hand this one the baseline's path, the opt-in marker's place, the module's wiring and the first injected nested build."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit fourth in the landing order, after the repository's own build, the test harness and continuous integration, with the base plugin of its section 6.3, the seam and marker of its section 9, the alternatives its section 10 weighed, and the two assumptions it settles, A2 and A7."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-13",
      "ref": "plan.md",
      "note": "A plan in six stages, the shared build logic, the module and its settings, detekt, the test sets and the seam, the prose and a verification, with no open question. Trial builds on Gradle 9.7.1 showed A2 and A7 holding before it was written, and moved the design in two places: the settings types' constructor is `internal`, and detekt comes with the module's Kotlin plugin. The pull request's first run settles whether the tests pass on Linux and how long the plugin-test job takes."
    },
    {
      "column": "considered",
      "label": "The plan's own options",
      "date": "2026-12-13",
      "ref": "plan.md#5-design",
      "note": "The plan adds to the parent's options what its trial builds and design ruled out: the protected constructor the design named, interfaces for the nested settings, detekt applied in every module, a lookup of each analysis while configuring, a set that fails when it finds no test, the framework's version as a constant, and one package for every module's constants."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-13",
      "ref": "PR #30",
      "note": "merged as 4630322"
    }
  ],
  "trail": [
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The design's slice holds against the code on main, and trial builds settled assumptions A2, A7, U7 and A1; three details differ from the design: the settings types take an internal constructor because Gradle refuses a protected one, detekt is applied together with the module's Kotlin plugin because it cannot load without it, and the test harness moves to Java 17 so a plugin module can depend on it."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: the module's design, every file it adds or changes, its 64 tests by set, the prose and six stages, with the whole build, the nested-build sets and the API reference passing in a trial of its sources."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds against the design, the landed units and the nine acceptance criteria: its stages were built in order on a clean copy of the branch and each ended green, with 44 tests on check and 20 in the nested-build set, and the rule for a library's root script was corrected to say that a root that names the base plugin names the Kotlin plugin too."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences document records what the first published module changes in this repository, seven things every later plugin module is bound to, what each later unit meets, which follow-ups of the landed units close here, five follow-ups and four known gaps."
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (when detekt is applied in a module, and whether the test harness's record is annotated)"
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Branch `feat/issue-6-base-plugin` cut; implementation starts at build-logic"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "build-logic done; module current: Module and settings"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "module done; detekt current: detekt"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "detekt done; test-sets current: Test sets and seam"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "test-sets done; prose current: Prose"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "prose done; verification current: Verification"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 1: changes requested, 9 findings (6 minor, 3 other; 8 test, 1 code)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Plan the configuration task, the submodule test and the catalog helpers' test | Close six small test gaps"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Resolution: 2 stages done; Build what the revised plan settles current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Open point resolved: Where detekt's detektGenerateConfig task writes in a library that has no configuration file of its own, and what the generated file does to the framework's rule.",
      "ref": "../../../../build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt:33"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Resolution: 3 stages done; every stage done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (1 minor, 1 other; 2 test)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction of Quality Review 2: Test a named multiplatform target and each task's description current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Quality Review 3: changes requested, 4 findings (4 minor; 4 test)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction of Quality Review 3: Add four minor test assertions current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: 0 of 7 stages done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Landed in PR #30, merge 4630322",
      "ref": "PR #30"
    }
  ],
  "rows": [
    {
      "id": "settings-root",
      "group": "Code",
      "name": "The settings root `spartanBuild`",
      "where": "build-base/",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "No settings type describes a library. KotlinBottools holds the values that are its own as constants of its build logic, and each other library carries a drifted copy, so a library cannot set its floor, toolchain, Kotlin version, marker, test packages or detekt file without copying that logic.",
        "evidence": [
          "`settings.gradle.kts:23-24` — the build includes `test-harness` alone; no published module exists",
          "#1's `architecture.md:104-108` — KotlinBottools' `BotToolsBuild` holds its group, version, toolchain, floor, test package root and marker name as constants",
          "#1's `research/codebase-blast-radius.md` §1 — the libraries differ in floor, toolchain, Kotlin version, test package pattern, theme, default branch and organization",
          "#1's `research/README.md:640-648` — on Gradle 9.7.1, `add` on a collection property that holds only a convention discards the convention"
        ],
        "source": "../architecture.md §6.3",
        "link": "../architecture.md#63-the-base-plugin-build-base"
      },
      "options": [
        {
          "id": "one-settings-root",
          "name": "One `spartanBuild` extension of abstract settings types",
          "summary": "Gradle-managed members behind a protected constructor, every default a convention wired lazily, a Java version as an integer and a Kotlin version as a `\"major.minor\"` string; the publishing plugin attaches its blocks to it.",
          "verdict": "accepted",
          "why": "One product a library configures as one thing, with only Gradle's own types in signatures that become Stable Core.",
          "source": "../architecture.md §6.3",
          "link": "../architecture.md#63-the-base-plugin-build-base"
        },
        {
          "id": "extension-per-plugin",
          "name": "One settings extension per plugin",
          "summary": "Each plugin registers a top-level extension of its own.",
          "verdict": "declined",
          "why": "Three top-level names that share nothing, for one product a library configures as one thing.",
          "wins": "It is the fallback if assumption A4 fails (a block attached to `spartanBuild` gets no type-safe accessor).",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "gradle-properties",
          "name": "Gradle properties as the settings",
          "summary": "A library sets its values as Gradle properties the plugins read.",
          "verdict": "declined",
          "why": "They are untyped, and every name would become a Stable Core string.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "collection-default-append",
          "name": "A default list inside a collection setting, with `append` documented",
          "summary": "A collection setting carries the framework's own list, and a library extends it with `append`.",
          "verdict": "declined",
          "why": "A library that wrote `add` would silently drop the framework's list; the framework's own list stays out of the setting, which holds only the library's additions.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "protected-constructor",
          "name": "A protected constructor, as the design names it",
          "summary": "The settings types abstract, with a protected constructor as their only one, and Gradle creating each instance.",
          "verdict": "declined",
          "why": "Gradle cannot create such a type, also with `@Inject` on the constructor; an `internal` one works, stays out of the API dump and is out of reach of Kotlin code outside the module.",
          "source": "plan.md §2, §5.2",
          "link": "plan.md#52-the-settings-root"
        },
        {
          "id": "settings-interfaces",
          "name": "Interfaces for the nested settings",
          "summary": "`TestSetsSettings` and `StaticAnalysisSettings` as interfaces, as detekt's `AbstractClassCanBeInterface` would have them.",
          "verdict": "declined",
          "why": "A library could implement an interface, and a setting added later would then break it; the two stay abstract classes, with a suppression.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-settings-root"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One extension, `spartanBuild`, holds the eight settings that describe a library.",
            "ref": "plan.md#52-the-settings-root",
            "excerpt": {
              "ref": "plan.md#52-the-settings-root",
              "heading": "5.2 The settings root",
              "paragraph": "The settings are an extension, `spartanBuild`, of every project that applies the plugin. Each of the three types is an abstract class whose members are Gradle's managed properties, in the shape of the design's section 6.3.",
              "hash": "f0060ac36296"
            }
          },
          {
            "text": "Each settings type is an abstract class with an `internal` constructor, because Gradle cannot create a type whose only constructor is protected.",
            "ref": "plan.md#52-the-settings-root",
            "excerpt": {
              "ref": "plan.md#52-the-settings-root",
              "heading": "5.2 The settings root",
              "paragraph": "The settings are an extension, `spartanBuild`, of every project that applies the plugin. Each of the three types is an abstract class whose members are Gradle's managed properties, in the shape of the design's section 6.3.",
              "hash": "f0060ac36296"
            }
          },
          {
            "text": "Every default is a convention, so a script's value replaces it and unsetting the value restores it.",
            "ref": "plan.md#52-the-settings-root",
            "excerpt": {
              "ref": "plan.md#52-the-settings-root",
              "heading": "5.2 The settings root",
              "paragraph": "The settings are an extension, `spartanBuild`, of every project that applies the plugin. Each of the three types is an abstract class whose members are Gradle's managed properties, in the shape of the design's section 6.3.",
              "hash": "f0060ac36296"
            }
          },
          {
            "text": "The plugin reads no setting while it is applied.",
            "ref": "plan.md#5-design",
            "excerpt": {
              "ref": "plan.md#5-design",
              "heading": "5. Design",
              "paragraph": "The plugin reads no setting while it is applied. Each reaction is registered with `withPlugin`, so the order in which a library's plugins are applied does not change the result.",
              "hash": "fa679e8118b1"
            }
          },
          {
            "text": "The toolchain and the two test-package settings are final once read, so a value set too late fails the build.",
            "ref": "plan.md#52-the-settings-root",
            "excerpt": {
              "ref": "plan.md#52-the-settings-root",
              "heading": "5.2 The settings root",
              "paragraph": "The settings are an extension, `spartanBuild`, of every project that applies the plugin. Each of the three types is an abstract class whose members are Gradle's managed properties, in the shape of the design's section 6.3.",
              "hash": "f0060ac36296"
            }
          },
          {
            "text": "A Java release is an integer and a Kotlin version a `major.minor` string, so no third party's type enters a signature.",
            "ref": "plan.md#52-the-settings-root",
            "excerpt": {
              "ref": "plan.md#52-the-settings-root",
              "heading": "5.2 The settings root",
              "paragraph": "The settings are an extension, `spartanBuild`, of every project that applies the plugin. Each of the three types is an abstract class whose members are Gradle's managed properties, in the shape of the design's section 6.3.",
              "hash": "f0060ac36296"
            }
          }
        ],
        "defense": "One extension the framework's plugins share, with only Gradle's own types in its signatures, so a library sets the values that describe it in one block and a later setting grows the same block. Conventions keep a script's value and the framework's default apart, and the three settings the base plugin's own conventions consume fail when set too late instead of being ignored. The constructor departs from the design's: Gradle cannot create a type whose only constructor is protected, and an `internal` one keeps the type as closed.",
        "steps": [
          {
            "id": "settings",
            "what": "Write the three settings types, the DSL marker and the extension with its conventions.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildDsl.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/TestSetsSettings.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/StaticAnalysisSettings.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt"
            ],
            "check": "`./gradlew :build-base:check`: `SpartanBuildExtensionComponentTest` passes",
            "link": "plan.md#610-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt"
          },
          {
            "id": "dump",
            "what": "Write the module's committed API dump.",
            "files": [
              "build-base/api/build-base.api"
            ],
            "check": "`./gradlew :build-base:apiDump`, then `./gradlew :build-base:check` as a command of its own",
            "link": "plan.md#613-build-baseapibuild-baseapi"
          }
        ],
        "tests": [
          "component — `SpartanBuildExtensionComponentTest`, new: the extension's name, every default and the absent optional settings, the API version following the language version, the nested blocks and the root's detekt file",
          "integration — `BuildScriptIntegrationTest`, new: every setting written through the accessor in a script, and a setting of the outer block failing to compile in a nested one"
        ],
        "risks": [
          "The names, types and defaults are Stable Core once the first release freezes them; until then a change breaks nothing, and afterwards they grow only by members whose default keeps the earlier behaviour.",
          "A plugin that reads one of the other settings before the script has finished has to finalize it on read itself, or a value set later is ignored."
        ],
        "source": "plan.md §5.2, §6.7 to §6.10, §6.13, §9",
        "link": "plan.md#52-the-settings-root"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`BuildBasePlugin` registered `spartanBuild`, a `SpartanBuildExtension` with five settings and the blocks `testSets` and `staticAnalysis`, eight settings in all.",
            "state": "as-planned"
          },
          {
            "text": "The three settings types were written as abstract classes with an `internal` constructor, and the API dump holds no constructor of theirs.",
            "state": "as-planned"
          },
          {
            "text": "Every default was set as a convention: 11, 21, `\"2.5\"`, the API version following the language version, `\"com.spartanlabs.testing\"`, and the root's detekt file while it exists.",
            "state": "as-planned"
          },
          {
            "text": "The plugin read no setting while it was applied: the toolchain and detekt's files were wired through providers and plugin reactions.",
            "state": "as-planned"
          },
          {
            "text": "`javaToolchain`, `testSets.packageRoot` and `testSets.packageSuffix` were finalized on read, and a toolchain set after the read failed in `SpartanBuildExtensionComponentTest`.",
            "state": "as-planned"
          },
          {
            "text": "The Java settings were `Property<Int>` and the Kotlin versions `Property<String>`; the dump names only Gradle's `Property`, `RegularFileProperty` and `Action`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "toolchain",
      "group": "Code",
      "name": "The toolchain convention",
      "where": "build-base/",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "Nothing sets a library's toolchain from a setting. KotlinBottools writes its toolchain, language version and floor into its script, and this repository's own toolchain is a constant of its build logic that no library can reach.",
        "evidence": [
          "#1's `architecture.md:95-97` — `bottools.kotlin-library` sets the toolchain, explicit API mode, the language version and the floor (`:21-37`)",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:14-15` — `JDK_TOOLCHAIN`, 21, for this repository's own modules",
          "#1's `architecture.md:39` — the default for a library that sets nothing: Java floor 11 on a JDK 21 toolchain"
        ],
        "source": "../architecture.md §6.3",
        "link": "../architecture.md#63-the-base-plugin-build-base"
      },
      "options": [
        {
          "id": "convention-on-native",
          "name": "A convention on the value Gradle or Kotlin already holds",
          "summary": "The base plugin sets the toolchain as a convention where Gradle holds it, from the setting.",
          "verdict": "accepted",
          "why": "The native DSL still overrides it, so a library keeps its usual escape hatch.",
          "source": "../architecture.md §6.3",
          "link": "../architecture.md#63-the-base-plugin-build-base"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`spartanBuild.javaToolchain`, 21 by default, is the convention of Gradle's own toolchain property.",
            "ref": "plan.md#53-the-toolchain-convention",
            "excerpt": {
              "ref": "plan.md#53-the-toolchain-convention",
              "heading": "5.3 The toolchain convention",
              "paragraph": "`BuildBasePlugin.defaultToolchain` reacts to `java-base` and sets `java.toolchain.languageVersion.convention(settings.javaToolchain.map(JavaLanguageVersion::of))`.",
              "hash": "f4277e0d7389"
            }
          },
          {
            "text": "A script that sets Gradle's or Kotlin's own toolchain overrides it.",
            "ref": "plan.md#53-the-toolchain-convention",
            "excerpt": {
              "ref": "plan.md#53-the-toolchain-convention",
              "heading": "5.3 The toolchain convention",
              "paragraph": "`BuildBasePlugin.defaultToolchain` reacts to `java-base` and sets `java.toolchain.languageVersion.convention(settings.javaToolchain.map(JavaLanguageVersion::of))`.",
              "hash": "f4277e0d7389"
            }
          },
          {
            "text": "The convention is set in every module that applies `java-base`, whichever plugin comes first.",
            "ref": "plan.md#53-the-toolchain-convention",
            "excerpt": {
              "ref": "plan.md#53-the-toolchain-convention",
              "heading": "5.3 The toolchain convention",
              "paragraph": "`BuildBasePlugin.defaultToolchain` reacts to `java-base` and sets `java.toolchain.languageVersion.convention(settings.javaToolchain.map(JavaLanguageVersion::of))`.",
              "hash": "f4277e0d7389"
            }
          }
        ],
        "defense": "One reaction to `java-base` covers every module that has a toolchain, whichever plugin a library applies first, a multiplatform module included. A convention on Gradle's own property leaves `java { toolchain { } }` and Kotlin's `jvmToolchain` in charge wherever a library writes them.",
        "steps": [
          {
            "id": "plugin",
            "what": "Write the plugin, which registers the settings and sets the toolchain convention when `java-base` is applied.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt"
            ],
            "check": "`./gradlew :build-base:check`",
            "link": "plan.md#612-build-basesrcmainkotlincomspartanlabsbuildbuildbasepluginkt"
          }
        ],
        "tests": [
          "component — `SpartanBuildExtensionComponentTest`, new: the setting reaching Gradle's toolchain whichever plugin is applied first, Gradle's and Kotlin's own blocks winning over it, and a value set after the read failing"
        ],
        "risks": [
          "No nested build uses a second JDK, so the toolchain setting is tested in memory only; the bytecode level a library compiles to is the JVM library plugin's to test."
        ],
        "source": "plan.md §5.3, §6.12",
        "link": "plan.md#53-the-toolchain-convention"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`javaToolchain`, 21 by default, was set as the convention of `java.toolchain.languageVersion`.",
            "state": "as-planned"
          },
          {
            "text": "A toolchain set through `languageVersion` or Kotlin's `jvmToolchain` won over the setting in `SpartanBuildExtensionComponentTest`.",
            "state": "as-planned"
          },
          {
            "text": "The convention was set in the reaction to `java-base`, and reached Gradle's toolchain with `java-library` applied before or after the base plugin.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "detekt-baseline",
      "group": "Code",
      "name": "detekt with the framework's baseline",
      "where": "build-base/src/main/resources/META-INF/spartanlabs/",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The baseline file this repository's plugin-module convention already lists does not exist, and no plugin delivers the organization's detekt configuration. detekt fails a run on a listed file that is missing, so no module can apply that convention until the file arrives.",
        "evidence": [
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:28` — `DETEKT_BASELINE_PATH`, under `build-base`'s resources",
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:55-58` — the file arrives with `build-base`; detekt fails a run on a listed file that does not exist",
          "#3's `consequences.md:65-67` — the baseline exists before any module applies the plugin-module convention",
          "#1's `architecture.md:96` — KotlinBottools requires a root detekt file in each library (`:46-57`)",
          "#1's `research/README.md:750-756` — the baseline as a resource, written by a cacheable task, first in detekt's `config`, a library's `config/detekt/detekt.yml` last and only when it exists"
        ],
        "source": "#1's research/README.md, detekt",
        "link": "../research/README.md#detekt"
      },
      "options": [
        {
          "id": "resource-task",
          "name": "A shipped resource written to the build directory by a cacheable task",
          "summary": "The file holds `SuspendFunSwallowedCancellation` active over detekt's default rule set; it goes first in detekt's `config`, and a library's own file last.",
          "verdict": "accepted",
          "why": "detekt folds its files per key with the later file winning, so a library's file overrides the baseline and a file written at task time survives a configuration-cache hit.",
          "source": "#1's research/README.md, detekt",
          "link": "../research/README.md#detekt"
        },
        {
          "id": "apply-time-file",
          "name": "A file written while the plugin is applied",
          "summary": "The plugin writes the baseline to the build directory as it is applied.",
          "verdict": "declined",
          "why": "It is gone after `clean` on a configuration-cache hit.",
          "source": "#1's research/README.md, detekt",
          "link": "../research/README.md#detekt"
        },
        {
          "id": "detekt-dsl",
          "name": "Activating the rule through detekt's DSL",
          "summary": "The plugin turns the rule on in detekt's extension instead of a file.",
          "verdict": "declined",
          "why": "detekt's DSL cannot activate a rule.",
          "source": "#1's research/README.md, detekt",
          "link": "../research/README.md#detekt"
        },
        {
          "id": "config-resource",
          "name": "The command line's `--config-resource`",
          "summary": "detekt reads the baseline straight from the plugin's class path.",
          "verdict": "declined",
          "why": "detekt's Gradle plugin does not expose it.",
          "source": "#1's research/README.md, detekt",
          "link": "../research/README.md#detekt"
        },
        {
          "id": "unconditional-detekt",
          "name": "detekt applied by the base plugin in every module",
          "summary": "As the design has it: the base plugin applies detekt whatever other plugins the module has.",
          "verdict": "declined",
          "why": "detekt's plugin cannot be created where the class path has no Kotlin Gradle plugin, which `build-base` does not carry, and the publishing plugin applies the base plugin in modules that have none.",
          "source": "plan.md §2, §5.4",
          "link": "plan.md#54-detekts-configuration"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "detekt is applied with the module's Kotlin plugin, because detekt's plugin cannot be created without one on the class path.",
            "ref": "plan.md#54-detekts-configuration",
            "excerpt": {
              "ref": "plan.md#54-detekts-configuration",
              "heading": "5.4 detekt's configuration",
              "paragraph": "Why detekt comes with the Kotlin plugin. detekt's plugin names Kotlin Gradle plugin types in its own signatures and its POM does not declare that plugin, so applying it where the class path has none fails (2). `build-base` carries no Kotlin plugin, and the base plugin must not fail in a module without one: the publishing plugin applies it there too, and rejects such a module, a version catalog for one, with an error of its own. `BuildBasePlugin.analyseKotlin` therefore applies detekt in the reactions to `org.jetbrains.kotlin.jvm` and `org.jetbrains.kotlin.multiplatform`, which reach every …",
              "hash": "33a820aef9f5"
            }
          },
          {
            "text": "The framework's configuration is a resource of the module, which a cacheable task writes to the build directory.",
            "ref": "plan.md#54-detekts-configuration",
            "excerpt": {
              "ref": "plan.md#54-detekts-configuration",
              "heading": "5.4 detekt's configuration",
              "paragraph": "Why detekt comes with the Kotlin plugin. detekt's plugin names Kotlin Gradle plugin types in its own signatures and its POM does not declare that plugin, so applying it where the class path has none fails (2). `build-base` carries no Kotlin plugin, and the base plugin must not fail in a module without one: the publishing plugin applies it there too, and rejects such a module, a version catalog for one, with an error of its own. `BuildBasePlugin.analyseKotlin` therefore applies detekt in the reactions to `org.jetbrains.kotlin.jvm` and `org.jetbrains.kotlin.multiplatform`, which reach every …",
              "hash": "33a820aef9f5"
            }
          },
          {
            "text": "The library's own file is read last, after the framework's, so it wins where both set a rule.",
            "ref": "plan.md#54-detekts-configuration",
            "excerpt": {
              "ref": "plan.md#54-detekts-configuration",
              "heading": "5.4 detekt's configuration",
              "paragraph": "Why detekt comes with the Kotlin plugin. detekt's plugin names Kotlin Gradle plugin types in its own signatures and its POM does not declare that plugin, so applying it where the class path has none fails (2). `build-base` carries no Kotlin plugin, and the base plugin must not fail in a module without one: the publishing plugin applies it there too, and rejects such a module, a version catalog for one, with an error of its own. `BuildBasePlugin.analyseKotlin` therefore applies detekt in the reactions to `org.jetbrains.kotlin.jvm` and `org.jetbrains.kotlin.multiplatform`, which reach every …",
              "hash": "33a820aef9f5"
            }
          },
          {
            "text": "The library's own file is `config/detekt/detekt.yml` at the build's root while that file exists, or the one the library names.",
            "ref": "plan.md#54-detekts-configuration",
            "excerpt": {
              "ref": "plan.md#54-detekts-configuration",
              "heading": "5.4 detekt's configuration",
              "paragraph": "Why detekt comes with the Kotlin plugin. detekt's plugin names Kotlin Gradle plugin types in its own signatures and its POM does not declare that plugin, so applying it where the class path has none fails (2). `build-base` carries no Kotlin plugin, and the base plugin must not fail in a module without one: the publishing plugin applies it there too, and rejects such a module, a version catalog for one, with an error of its own. `BuildBasePlugin.analyseKotlin` therefore applies detekt in the reactions to `org.jetbrains.kotlin.jvm` and `org.jetbrains.kotlin.multiplatform`, which reach every …",
              "hash": "33a820aef9f5"
            }
          },
          {
            "text": "This repository's plugin modules are analysed with the same configuration file.",
            "ref": "plan.md#54-detekts-configuration",
            "excerpt": {
              "ref": "plan.md#54-detekts-configuration",
              "heading": "5.4 detekt's configuration",
              "paragraph": "Why detekt comes with the Kotlin plugin. detekt's plugin names Kotlin Gradle plugin types in its own signatures and its POM does not declare that plugin, so applying it where the class path has none fails (2). `build-base` carries no Kotlin plugin, and the base plugin must not fail in a module without one: the publishing plugin applies it there too, and rejects such a module, a version catalog for one, with an error of its own. `BuildBasePlugin.analyseKotlin` therefore applies detekt in the reactions to `org.jetbrains.kotlin.jvm` and `org.jetbrains.kotlin.multiplatform`, which reach every …",
              "hash": "33a820aef9f5"
            }
          }
        ],
        "defense": "detekt is applied only beside a Kotlin plugin, because its own plugin cannot be created without one, and the base plugin must still apply where a module has none. A task's output survives `clean` on a reused configuration cache where a file written while configuring would not, and detekt's merge, the later file winning rule by rule, lets a library override any rule of the framework's.",
        "steps": [
          {
            "id": "baseline",
            "what": "Add the framework's configuration, one rule over detekt's defaults, as a resource of the module.",
            "files": [
              "build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml"
            ],
            "check": "`./gradlew :build-base:check`: `DetektBaselineGatingTest` passes",
            "link": "plan.md#65-build-basesrcmainresourcesmeta-infspartanlabsdetekt-baselineyml"
          },
          {
            "id": "task",
            "what": "Write the cacheable task that writes the configuration into the build directory.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/WriteDetektBaselineConfig.kt"
            ],
            "check": "`./gradlew :build-base:check`: `WriteDetektBaselineConfigComponentTest` passes",
            "link": "plan.md#614-build-basesrcmainkotlincomspartanlabsbuildwritedetektbaselineconfigkt"
          },
          {
            "id": "convention",
            "what": "Apply and configure detekt in the reactions to the two Kotlin plugins, the framework's file first and the library's last.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt"
            ],
            "check": "`./gradlew :build-base:check`, then `./gradlew :build-base:integrationTest`",
            "link": "plan.md#615-build-basesrcmainkotlincomspartanlabsbuilddetektconventionkt"
          }
        ],
        "tests": [
          "gating — `DetektBaselineGatingTest`, new: the shipped file switches on `SuspendFunSwallowedCancellation` and sets nothing else",
          "component — `DetektConventionComponentTest` and `WriteDetektBaselineConfigComponentTest`, new: no detekt without a Kotlin plugin, detekt with either Kotlin plugin in either order, the order of the files, a named file in place of the root's, and the task writing over an earlier file",
          "integration — `DetektLayeringIntegrationTest` and `ModuleWithoutKotlinIntegrationTest`, new: the root's file read last, the framework's rule holding without it, the file written again after `clean`, a missing named file failing by its path, and no detekt task beside a plugin that brings no Kotlin"
        ],
        "risks": [
          "A library whose root script names the base plugin and not the Kotlin plugin fails while it is configured, with detekt's message, which does not name the cause; the first release's account of applying the framework states the rule, and the acceptance tests build that layout."
        ],
        "source": "plan.md §5.4, §6.5, §6.14, §6.15",
        "link": "plan.md#54-detekts-configuration"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "detekt was applied in the reactions to `org.jetbrains.kotlin.jvm` and `org.jetbrains.kotlin.multiplatform`, and a module without either got none.",
            "state": "as-planned"
          },
          {
            "text": "The configuration was the resource `detekt-baseline.yml`, which the cacheable task `writeDetektBaselineConfig` wrote to `build/spartan-build/detekt-baseline.yml`; `WriteDetektBaselineConfigComponentTest` also asserted the task's description.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The README and `CONTRIBUTING.md` name other numbers for the first nested-build run (section 8, the README's Testing and the nested-build row of `CONTRIBUTING.md`'s command table): \"about 1.2 GB\" and \"about four minutes\", not \"about 1.3 GB\" and \"about five minutes\". The plan's numbers are a trial run's, and it has them corrected when the run measures others (section 6, stage `verification`): the run from an empty TestKit home took 4 minutes 2 seconds and left 1.24 GB there. That every nested build shares one home, which the first run fills, is the design's (`../architecture.md`, section 7.3). …",
              "hash": "18df5e9027ae"
            }
          },
          {
            "text": "detekt's files were the framework's first and the library's last, over detekt's default rule set, and a rule the root's file switched off was off; detekt's own `detektGenerateConfig` was given `build/spartan-build/detekt-defaults.yml`, which no analysis reads, so it writes over neither file, and a component test asserted its description.",
            "state": "amended"
          },
          {
            "text": "`staticAnalysis.configFile` took `config/detekt/detekt.yml` under the settings directory as its convention while that file existed, and a file a setting named took its place.",
            "state": "as-planned"
          },
          {
            "text": "`buildframework.plugin-module` points detekt at the same resource by `RepositoryBuild.DETEKT_BASELINE_PATH`, so this repository's plugin modules are analysed with it.",
            "state": "as-planned"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "detekt's own task `detektGenerateConfig` gets a file of its own, `build/spartan-build/detekt-defaults.yml`, which no analysis reads; the verdict left the task writing to the last of the configuration files.",
            "why": "By default the task overwrites the framework's file in a library without one of its own, or writes a full copy of detekt's defaults into the library's file, read last, which undoes the framework's overrides; either way it could not run in one invocation with `check`.",
            "when": "Resolution, stage `detekt-defaults`",
            "link": "plan.md#54-detekts-configuration"
          },
          {
            "what": "`WriteDetektBaselineConfigComponentTest` also asserts the description of `writeDetektBaselineConfig`, and the test of detekt's default configuration in `DetektConventionComponentTest` that of `detektGenerateConfig`.",
            "why": "Quality Review 3 found no assertion that the two detekt tasks carry their descriptions. The production code is unchanged.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "detekt-check",
      "group": "Code",
      "name": "detekt's type-resolving tasks on `check`",
      "where": "build-base/",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "detekt joins only its plain `detekt` task to `check`, and that task has no classpath, so it cannot run type-resolving rules. This repository's build logic and KotlinBottools each join every compilation's own task by hand, over the JVM target's compilations.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:60-65` — each compilation's detekt task joined to `check` by name",
          "#1's `research/README.md:761-767` — the type-resolving tasks are per compilation on Kotlin/JVM and per compilation and target on multiplatform; what is guaranteed is that `check` type-resolves each compilation",
          "#1's `research/README.md:1058-1064` — the findings differed on which plugin joins them; the base plugin holds"
        ],
        "source": "../architecture.md §6.3",
        "link": "../architecture.md#63-the-base-plugin-build-base"
      },
      "options": [
        {
          "id": "react-to-kotlin-ids",
          "name": "The base plugin joins them by reacting to the Kotlin plugin ids",
          "summary": "It names no target, as detekt itself does.",
          "verdict": "accepted",
          "why": "The base plugin carries detekt, and a later target plugin then needs no detekt code.",
          "source": "../architecture.md §6.3",
          "link": "../architecture.md#63-the-base-plugin-build-base"
        },
        {
          "id": "detekt-in-jvm-plugin",
          "name": "The per-compilation wiring in the JVM library plugin, over its compilations",
          "summary": "As KotlinBottools has it.",
          "verdict": "declined",
          "why": "The multiplatform library plugin would then repeat it.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "lookup-at-configuration",
          "name": "Each compilation's analysis looked up while configuring",
          "summary": "The analysis task found when the compilation is configured, rather than by its name when the task graph is built.",
          "verdict": "declined",
          "why": "detekt may register its task after this reaction and registers none for some compilations, so such a lookup would miss the first and fail on the second.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-analysis-on-check"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`check` runs the type-resolving analysis of each JVM compilation, the ones added later included.",
            "ref": "plan.md#55-the-analysis-on-check",
            "excerpt": {
              "ref": "plan.md#55-the-analysis-on-check",
              "heading": "5.5 The analysis on check",
              "paragraph": "What detekt puts on `check`, and what it cannot find there. detekt joins its plain `detekt` task to `check`. That task has no class path, so a rule that needs types never runs in it: it passes on the seeded violation. `SuspendFunSwallowedCancellation` is such a rule. · One task for each compilation. detekt registers a type-resolving task for a compilation: `detekt<Compilation>` with the Kotlin JVM plugin (`detektMain`, `detektTest`, and the one of a source set added later) and `detekt<Compilation><Target>` with Kotlin Multiplatform (`detektMainJvm`, `detektTestJvm`). `CompilationAnalysis` …",
              "hash": "846e44bde9d8"
            }
          },
          {
            "text": "A compilation's analysis is found by the name detekt gives its task when the task graph is built, so a compilation without one adds nothing.",
            "ref": "plan.md#55-the-analysis-on-check",
            "excerpt": {
              "ref": "plan.md#55-the-analysis-on-check",
              "heading": "5.5 The analysis on check",
              "paragraph": "What detekt puts on `check`, and what it cannot find there. detekt joins its plain `detekt` task to `check`. That task has no class path, so a rule that needs types never runs in it: it passes on the seeded violation. `SuspendFunSwallowedCancellation` is such a rule. · One task for each compilation. detekt registers a type-resolving task for a compilation: `detekt<Compilation>` with the Kotlin JVM plugin (`detektMain`, `detektTest`, and the one of a source set added later) and `detekt<Compilation><Target>` with Kotlin Multiplatform (`detektMainJvm`, `detektTestJvm`). `CompilationAnalysis` …",
              "hash": "846e44bde9d8"
            }
          },
          {
            "text": "One class alone names types of the Kotlin Gradle plugin, so a module without that plugin never loads them.",
            "ref": "plan.md#55-the-analysis-on-check",
            "excerpt": {
              "ref": "plan.md#55-the-analysis-on-check",
              "heading": "5.5 The analysis on check",
              "paragraph": "What detekt puts on `check`, and what it cannot find there. detekt joins its plain `detekt` task to `check`. That task has no class path, so a rule that needs types never runs in it: it passes on the seeded violation. `SuspendFunSwallowedCancellation` is such a rule. · One task for each compilation. detekt registers a type-resolving task for a compilation: `detekt<Compilation>` with the Kotlin JVM plugin (`detektMain`, `detektTest`, and the one of a source set added later) and `detekt<Compilation><Target>` with Kotlin Multiplatform (`detektMainJvm`, `detektTestJvm`). `CompilationAnalysis` …",
              "hash": "846e44bde9d8"
            }
          }
        ],
        "defense": "The plain `detekt` task that detekt puts on `check` has no class path, so a rule that needs types never fires in it; only each compilation's own analysis catches a swallowed cancellation. A lookup by name when the task graph is built finds a task detekt registers later and adds nothing where it registers none, and keeping the Kotlin Gradle plugin's types in one class lets a module without Kotlin load the plugin.",
        "steps": [
          {
            "id": "check",
            "what": "Write `CompilationAnalysis`, which joins each JVM compilation's analysis to `check`, those of targets added later included.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/CompilationAnalysis.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt"
            ],
            "check": "`./gradlew :build-base:check`, then `./gradlew :build-base:integrationTest`",
            "link": "plan.md#616-build-basesrcmainkotlincomspartanlabsbuildcompilationanalysiskt"
          }
        ],
        "tests": [
          "component — `DetektConventionComponentTest`, new: `check` depending on `detektMain`, `detektTest` and the analysis of a source set added later, and in a multiplatform module on its JVM compilations' alone",
          "integration — `StaticAnalysisIntegrationTest` and `MultiplatformIntegrationTest`, new: the seeded violation passing the plain task and failing `check` at its compilation's analysis alone, across two modules and in common code"
        ],
        "risks": [
          "detekt is an alpha and its task names carry no promise: a rename leaves `check` with the plain task alone, without a word. The tests here fail first on a framework release, but a library that asks for a newer detekt gets no warning.",
          "JavaScript and native compilations get no analysis with types, since detekt registers none for them."
        ],
        "source": "plan.md §5.5, §6.16, §10",
        "link": "plan.md#55-the-analysis-on-check"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`CompilationAnalysis` made `check` depend on each JVM compilation's analysis, `detektMain`, `detektTest` and that of a source set added later; component tests showed that a multiplatform JVM target named `desktop` has `detektMainDesktop` and `detektTestDesktop` on `check` under its own name, and that a compilation `extra` added to that target later puts `detektExtraDesktop` on it.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The README and `CONTRIBUTING.md` name other numbers for the first nested-build run (section 8, the README's Testing and the nested-build row of `CONTRIBUTING.md`'s command table): \"about 1.2 GB\" and \"about four minutes\", not \"about 1.3 GB\" and \"about five minutes\". The plan's numbers are a trial run's, and it has them corrected when the run measures others (section 6, stage `verification`): the run from an empty TestKit home took 4 minutes 2 seconds and left 1.24 GB there. That every nested build shares one home, which the first run fills, is the design's (`../architecture.md`, section 7.3). …",
              "hash": "18df5e9027ae"
            }
          },
          {
            "text": "Each analysis was looked up among `tasks.names` by the name detekt gives it, when the task graph is built, and a compilation with none added nothing.",
            "state": "as-planned"
          },
          {
            "text": "`CompilationAnalysis` was the one class to name the Kotlin Gradle plugin's types; `BuildBasePlugin` names none.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`DetektConventionComponentTest` has one more test than the plan names: with a JVM target named `desktop`, `check` depends on `detekt`, `detektMainDesktop` and `detektTestDesktop`.",
            "why": "The plan's multiplatform test names its target `jvm`, whose name and platform are the same word, so it could not tell which of the two the analyses are named by; Quality Review 2 found that case untested. The production code is unchanged.",
            "when": "Correction of Quality Review 2",
            "link": "plan.md#component-set"
          },
          {
            "what": "`DetektConventionComponentTest` has a second test more than the plan names: a compilation `extra` added later to a multiplatform JVM target named `desktop` puts `detektExtraDesktop` on `check`.",
            "why": "The plan adds a compilation later only with the Kotlin JVM plugin, so a later compilation of a multiplatform target was untested; Quality Review 3 found the assertion missing. The production code is unchanged.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "test-sets",
      "group": "Code",
      "name": "The named test sets and their dependencies",
      "where": "build-base/",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The test sets, their task names and their test dependencies exist only in build logic. This repository's own `TestSet` and test-set convention are unpublished and give six sets a task, `uat` having none, and KotlinBottools' carry its own package suffix as a constant.",
        "evidence": [
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSet.kt:6-7` — the six sets that run under Gradle; `uat` has no task",
          "`build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts:34-41` — the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5` and the launcher, added from `BuildVersions`",
          "#1's `architecture.md:97` — KotlinBottools' test dependencies (`:61-68`) and seven test-set tasks (`:72`)",
          "#1's `architecture.md:108` — KotlinBottools' test-set packages carry the suffix `bottools`",
          "#1's `architecture.md:823` — the task names `gatingTest` to `uatTest` are Stable Core"
        ],
        "source": "../architecture.md §6.3",
        "link": "../architecture.md#63-the-base-plugin-build-base"
      },
      "options": [
        {
          "id": "base-owns-sets",
          "name": "The base plugin owns the sets; a target plugin hands over its test classes",
          "summary": "The sets, their task names, the rule that selects a set by package (a package root and an optional suffix) and the test dependencies, logback for the tests only.",
          "verdict": "accepted",
          "why": "None of it depends on the Kotlin target; only where a target's test classes are does, and the target plugin knows that.",
          "source": "../architecture.md §6.3",
          "link": "../architecture.md#63-the-base-plugin-build-base"
        },
        {
          "id": "fail-on-empty-set",
          "name": "A set's task that fails when it finds no test",
          "summary": "As this repository's own test-set convention does for its modules, where an empty set means a lost test class.",
          "verdict": "declined",
          "why": "A library has only the sets it needs, and each set's task stays in every module, so an empty set there is no lost class.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-named-test-sets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each of the seven sets has a task, `gatingTest` to `uatTest`, that runs the classes of one package and those below it.",
            "ref": "plan.md#56-the-named-test-sets",
            "excerpt": {
              "ref": "plan.md#56-the-named-test-sets",
              "heading": "5.6 The named test sets",
              "paragraph": "The enum. `TestSet` (internal) holds the seven sets: `GATING`, `COMPONENT`, `INTEGRATION`, `DETERMINISTIC`, `E2E`, `NONFUNCTIONAL` and `UAT`, each with its `id`, its description, its `taskName` (`gatingTest` to `uatTest`) and `packagePattern(root, suffix)`. The ids and task names are Stable Core (architecture section 9). · The pattern. `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`, so a set's classes include those in deeper packages. The library's own package therefore sits below the set's, as `com.spartanlabs.testing.gating.<suffix>`. · Validation is a `Result`. `packagePattern` returns …",
              "hash": "c62ccdd95baa"
            }
          },
          {
            "text": "The package is the root, the set and, where a library sets one, the library's suffix.",
            "ref": "plan.md#56-the-named-test-sets",
            "excerpt": {
              "ref": "plan.md#56-the-named-test-sets",
              "heading": "5.6 The named test sets",
              "paragraph": "The enum. `TestSet` (internal) holds the seven sets: `GATING`, `COMPONENT`, `INTEGRATION`, `DETERMINISTIC`, `E2E`, `NONFUNCTIONAL` and `UAT`, each with its `id`, its description, its `taskName` (`gatingTest` to `uatTest`) and `packagePattern(root, suffix)`. The ids and task names are Stable Core (architecture section 9). · The pattern. `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`, so a set's classes include those in deeper packages. The library's own package therefore sits below the set's, as `com.spartanlabs.testing.gating.<suffix>`. · Validation is a `Result`. `packagePattern` returns …",
              "hash": "c62ccdd95baa"
            }
          },
          {
            "text": "A package setting that is no package name fails the build when Gradle creates a set's task, with a cause that names the setting.",
            "ref": "plan.md#56-the-named-test-sets",
            "excerpt": {
              "ref": "plan.md#56-the-named-test-sets",
              "heading": "5.6 The named test sets",
              "paragraph": "The enum. `TestSet` (internal) holds the seven sets: `GATING`, `COMPONENT`, `INTEGRATION`, `DETERMINISTIC`, `E2E`, `NONFUNCTIONAL` and `UAT`, each with its `id`, its description, its `taskName` (`gatingTest` to `uatTest`) and `packagePattern(root, suffix)`. The ids and task names are Stable Core (architecture section 9). · The pattern. `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`, so a set's classes include those in deeper packages. The library's own package therefore sits below the set's, as `com.spartanlabs.testing.gating.<suffix>`. · Validation is a `Result`. `packagePattern` returns …",
              "hash": "c62ccdd95baa"
            }
          },
          {
            "text": "A set with no tests passes.",
            "ref": "plan.md#56-the-named-test-sets",
            "excerpt": {
              "ref": "plan.md#56-the-named-test-sets",
              "heading": "5.6 The named test sets",
              "paragraph": "The enum. `TestSet` (internal) holds the seven sets: `GATING`, `COMPONENT`, `INTEGRATION`, `DETERMINISTIC`, `E2E`, `NONFUNCTIONAL` and `UAT`, each with its `id`, its description, its `taskName` (`gatingTest` to `uatTest`) and `packagePattern(root, suffix)`. The ids and task names are Stable Core (architecture section 9). · The pattern. `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`, so a set's classes include those in deeper packages. The library's own package therefore sits below the set's, as `com.spartanlabs.testing.gating.<suffix>`. · Validation is a `Result`. `packagePattern` returns …",
              "hash": "c62ccdd95baa"
            }
          },
          {
            "text": "No set task is on `check`, whose `test` runs every class.",
            "ref": "plan.md#56-the-named-test-sets",
            "excerpt": {
              "ref": "plan.md#56-the-named-test-sets",
              "heading": "5.6 The named test sets",
              "paragraph": "The enum. `TestSet` (internal) holds the seven sets: `GATING`, `COMPONENT`, `INTEGRATION`, `DETERMINISTIC`, `E2E`, `NONFUNCTIONAL` and `UAT`, each with its `id`, its description, its `taskName` (`gatingTest` to `uatTest`) and `packagePattern(root, suffix)`. The ids and task names are Stable Core (architecture section 9). · The pattern. `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`, so a set's classes include those in deeper packages. The library's own package therefore sits below the set's, as `com.spartanlabs.testing.gating.<suffix>`. · Validation is a `Result`. `packagePattern` returns …",
              "hash": "c62ccdd95baa"
            }
          },
          {
            "text": "A target's tests get JUnit 5, `kotlin-test` and the launcher, with logback as their logging backend alone.",
            "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
            "excerpt": {
              "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
              "heading": "5.7 The target seam and its opt-in marker",
              "paragraph": "What a plugin that brings a Kotlin target calls on the base plugin. The base plugin does not know where a target's test classes are or what its configurations are called.",
              "hash": "f4c869df1e49"
            }
          }
        ],
        "defense": "None of the sets depends on the Kotlin target, so the base plugin owns them and their dependencies, and every library keeps the organization's seven task names. A malformed package has to fail, because an empty set passes and a pattern that selects nothing would pass for ever; the validation is a `Result` inside the module, unwrapped once at Gradle's boundary.",
        "steps": [
          {
            "id": "sets",
            "what": "Write the `TestSet` enum with its ids, task names and validated package pattern.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/TestSet.kt"
            ],
            "check": "`./gradlew :build-base:check`: `TestSetDeterministicTest` passes",
            "link": "plan.md#617-build-basesrcmainkotlincomspartanlabsbuildtestsetkt"
          }
        ],
        "tests": [
          "deterministic — `TestSetDeterministicTest`, new: the seven ids and task names, the filter of root, set and suffix, and seven malformed values each failing with its setting's name",
          "integration — `TestSetSelectionIntegrationTest`, new: a set's task running the classes below its package and suffix alone, an empty set passing and `test` running every class",
          "gating — `TestSetsGatingTest`, new: the set folders of the module's tests are exactly the sets its script declares"
        ],
        "risks": [
          "A well-formed but wrong package root selects nothing and passes; the settings cannot know a library's packages.",
          "logback is declared for the tests' runtime alone; that it resolves there is shown by the nested builds, not asserted in memory."
        ],
        "source": "plan.md §5.6, §6.17, §9",
        "link": "plan.md#56-the-named-test-sets"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`TestSet` held the seven sets, and the seam registered `gatingTest` to `uatTest`, each running the classes of its package and those below it.",
            "state": "as-planned"
          },
          {
            "text": "Each filter was the root, the set and, where the library set one, its suffix.",
            "state": "as-planned"
          },
          {
            "text": "A package setting that was no package name failed the creation of the set's task with a `GradleException` whose cause is an `InvalidUserDataException` naming the setting and its value, and `check` still ran; `TestSetDeterministicTest` also showed that a package name with digits and underscores is accepted.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The README and `CONTRIBUTING.md` name other numbers for the first nested-build run (section 8, the README's Testing and the nested-build row of `CONTRIBUTING.md`'s command table): \"about 1.2 GB\" and \"about four minutes\", not \"about 1.3 GB\" and \"about five minutes\". The plan's numbers are a trial run's, and it has them corrected when the run measures others (section 6, stage `verification`): the run from an empty TestKit home took 4 minutes 2 seconds and left 1.24 GB there. That every nested build shares one home, which the first run fills, is the design's (`../architecture.md`, section 7.3). …",
              "hash": "18df5e9027ae"
            }
          },
          {
            "text": "A set with no tests passed: no set's task fails on no matching tests.",
            "state": "as-planned"
          },
          {
            "text": "No set task was put on `check`, and `test` ran every class.",
            "state": "as-planned"
          },
          {
            "text": "`addTestDependencies` added the JUnit BOM, JUnit Jupiter and `kotlin-test-junit5` to the implementation configuration, and the launcher and logback to the runtime-only one.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`TestSetDeterministicTest` has one more test than the plan names, `a package name may have digits and underscores`.",
            "why": "The plan's tests have the names that are refused and accepted ones of letters and dots alone; Quality Review 3 found no test that a name with a digit or an underscore is accepted. The production code is unchanged.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "target-seam",
      "group": "Code",
      "name": "The target seam and its opt-in marker",
      "where": "build-base/",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "No seam exists through which a target plugin registers the test-set tasks and adds the test dependencies, and the framework has no opt-in marker of its own. This repository's plugin-module convention applies the binary-compatibility validator with no non-public marker.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:17-22` — the validator applied, with no `apiValidation` block",
          "#3's `consequences.md:66-67` — the opt-in marker joins the plugin-module convention's `apiValidation { nonPublicMarkers }`",
          "#1's `architecture.md:829` — the seam public, behind an opt-in marker `build-base` owns, Experimental until the multiplatform library plugin is built on it",
          "#1's `architecture.md:843` — the framework's own opt-in marker lives in `build-base`"
        ],
        "source": "../architecture.md §9",
        "link": "../architecture.md#9-extension-and-stability"
      },
      "options": [
        {
          "id": "experimental-seam",
          "name": "A public seam behind the framework's own opt-in marker, Experimental",
          "summary": "Register the test-set tasks for a set of test classes and a runtime classpath, and add the test dependencies to the target's test configurations.",
          "verdict": "accepted",
          "why": "It exists so another target plugin can be built on the base, and no plugin outside this repository's first target plugin has been built against it yet.",
          "source": "../architecture.md §9",
          "link": "../architecture.md#9-extension-and-stability"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The seam is two functions on `Project`, one that registers the set tasks over a target's test classes and one that adds the test dependencies to its configurations.",
            "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
            "excerpt": {
              "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
              "heading": "5.7 The target seam and its opt-in marker",
              "paragraph": "What a plugin that brings a Kotlin target calls on the base plugin. The base plugin does not know where a target's test classes are or what its configurations are called.",
              "hash": "f4c869df1e49"
            }
          },
          {
            "text": "A call without the opt-in `@ExperimentalSpartanBuildApi` does not compile.",
            "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
            "excerpt": {
              "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
              "heading": "5.7 The target seam and its opt-in marker",
              "paragraph": "What a plugin that brings a Kotlin target calls on the base plugin. The base plugin does not know where a target's test classes are or what its configurations are called.",
              "hash": "f4c869df1e49"
            }
          },
          {
            "text": "The seam stays Experimental until the multiplatform library plugin is built on it.",
            "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
            "excerpt": {
              "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
              "heading": "5.7 The target seam and its opt-in marker",
              "paragraph": "What a plugin that brings a Kotlin target calls on the base plugin. The base plugin does not know where a target's test classes are or what its configurations are called.",
              "hash": "f4c869df1e49"
            }
          },
          {
            "text": "What carries the marker is left out of every plugin module's API dump.",
            "ref": "plan.md#510-what-build-logic-and-the-harness-gain",
            "excerpt": {
              "ref": "plan.md#510-what-build-logic-and-the-harness-gain",
              "heading": "5.10 What build-logic and the harness gain",
              "paragraph": "`GenerateBuildVersions`, `marker()` and `notation()` in `build-logic`'s main sources (`com.spartanlabs.buildlogic`, 6.1 and 6.2). Every plugin module registers the task and carries its plugins by `marker()`. `build-logic/build.gradle.kts` keeps its own copies at `:16-17`, `:41-77` and `:80-85`, unchanged, because a build cannot use its own main classes in its build script. The two copies differ in what they write: `build-logic`'s object is `public` in `com.spartanlabs.buildlogic` and holds four constants, a module's is `internal` in its own package. The KDoc of the new files names the copy. …",
              "hash": "a55194fc8b08"
            }
          }
        ],
        "defense": "The base plugin cannot know where a target's test classes are or what its configurations are called, so the plugin that brings the target hands them over. The marker keeps the seam out of a library's build script and out of the API dump while only one target plugin is built on it, and a new call is an overload, so a plugin built on this version keeps compiling.",
        "steps": [
          {
            "id": "marker",
            "what": "Write the opt-in marker, and leave what carries it out of every plugin module's API dump.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/ExperimentalSpartanBuildApi.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt",
              "build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts"
            ],
            "check": "`./gradlew :build-logic:check`: `PluginModuleConventionComponentTest` passes",
            "link": "plan.md#66-build-basesrcmainkotlincomspartanlabsbuildexperimentalspartanbuildapikt"
          },
          {
            "id": "seam",
            "what": "Write the seam's two functions.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt"
            ],
            "check": "`./gradlew :build-base:check`, then `./gradlew :build-base:integrationTest`",
            "link": "plan.md#618-build-basesrcmainkotlincomspartanlabsbuildtargetseamkt"
          }
        ],
        "tests": [
          "component — `TargetSeamComponentTest`, new: each set's task, the package settings, no set on `check`, a second call, a malformed or late package setting, the base plugin missing, the test dependencies and an unknown configuration",
          "component — `PluginModuleConventionComponentTest`, one test added in `build-logic`: the validator's non-public markers are exactly the framework's marker",
          "integration — `BuildScriptIntegrationTest`, new: a call of the seam without the opt-in does not compile"
        ],
        "risks": [
          "The API dump does not guard what carries the marker, so a change to the seam or the version accessor fails no API check; `SpartanBuildFrameworkComponentTest` keeps the accessor's name and type.",
          "A library whose two plugins both call the seam fails at its first build, on the first task's name."
        ],
        "source": "plan.md §5.7, §6.6, §6.18",
        "link": "plan.md#57-the-target-seam-and-its-opt-in-marker"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The seam was written as two functions on `Project`: `registerTestSetTasks`, over a target's test classes and class path, and `addTestDependencies`, naming its two configurations; a component test compared each set task's description with that of its own `TestSet`, and asserted that the JUnit BOM is declared as a platform that is not enforced.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The README and `CONTRIBUTING.md` name other numbers for the first nested-build run (section 8, the README's Testing and the nested-build row of `CONTRIBUTING.md`'s command table): \"about 1.2 GB\" and \"about four minutes\", not \"about 1.3 GB\" and \"about five minutes\". The plan's numbers are a trial run's, and it has them corrected when the run measures others (section 6, stage `verification`): the run from an empty TestKit home took 4 minutes 2 seconds and left 1.24 GB there. That every nested build shares one home, which the first run fills, is the design's (`../architecture.md`, section 7.3). …",
              "hash": "18df5e9027ae"
            }
          },
          {
            "text": "Both carried `@ExperimentalSpartanBuildApi`, an error-level opt-in, and a script calling the seam without the opt-in failed to compile in `BuildScriptIntegrationTest`.",
            "state": "as-planned"
          },
          {
            "text": "The seam was left Experimental, behind the marker, with the multiplatform library plugin still to be built on it.",
            "state": "as-planned"
          },
          {
            "text": "What carries the marker was left out of the API dumps: `build-base`'s holds neither the seam's functions nor `SpartanBuildFramework`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`TargetSeamComponentTest` compares each set task's description with that of its `TestSet`, where the plan asserts only that the description is not blank.",
            "why": "Quality Review 2 found no test that each set's task carries its own set's description, which a description that is not blank does not show. The production code is unchanged.",
            "when": "Correction of Quality Review 2",
            "link": "plan.md#component-set"
          },
          {
            "what": "`TargetSeamComponentTest` also asserts that the JUnit BOM is declared as a platform that is not enforced.",
            "why": "Quality Review 3 found no assertion that JUnit's version list is added as a platform. The production code is unchanged.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "generated-constants",
      "group": "Code",
      "name": "The generated constants",
      "where": "build-base/",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The versions a plugin adds to a library at run time, and the framework's own version, are only in files a library's build never reads: the catalog and `gradle.properties`. This repository's build logic generates such constants for its own conventions alone, and the next two plugins need the framework's version to fail on a build that mixes versions.",
        "evidence": [
          "`gradle/libs.versions.toml:11-12` and `:22-24` — the JUnit BOM, `kotlin-test-junit5` and logback",
          "`gradle.properties:6` — the framework line's `version`, `1.0.0-SNAPSHOT`",
          "`build-logic/build.gradle.kts:36-97` — `generateBuildVersions` writes `BuildVersions` from the two catalog files, for the build logic's own conventions",
          "#1's `consequences.md:155-156` — units 5 and 6 each fail on a `build-base` of another framework version, from this unit's constants",
          "#1's `architecture.md:944` — which mechanism generates the constants is the owning unit's to settle"
        ],
        "source": "../architecture.md §6.2",
        "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
      },
      "options": [
        {
          "id": "generated-from-catalog",
          "name": "Constants of `build-base` generated from the one catalog file",
          "summary": "The run-time versions read from `gradle/libs.versions.toml` and the framework's own version compiled into the module, a test keeping them equal to the file.",
          "verdict": "accepted",
          "why": "The file stays the single source of every version the conventions use.",
          "source": "../architecture.md §6.2",
          "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
        },
        {
          "id": "catalog-in-code",
          "name": "A catalog declared in code, or versions kept in the plugins with the catalog generated from them",
          "summary": "One of the two is written by hand and the other generated from it.",
          "verdict": "declined",
          "why": "The same build cannot import a generated file in its settings, and the catalog module would have to read other projects' state, which isolated projects forbid.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "version-constant",
          "name": "The framework's version as a constant",
          "summary": "`SpartanBuildFramework.version` as a `const val`.",
          "verdict": "declined",
          "why": "A compiler copies a constant into its caller, so a plugin of another release would compare its own copy with itself.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-target-seam-and-its-opt-in-marker"
        },
        {
          "id": "shared-package",
          "name": "One package for every module's constants",
          "summary": "Each plugin module's `BuildVersions` in the same package.",
          "verdict": "declined",
          "why": "Two objects of one name in one package hide each other on a library's class path.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-generated-constants"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A task type in `build-logic` writes each plugin module's `BuildVersions` from the catalog and the project's version.",
            "ref": "plan.md#58-the-generated-constants",
            "excerpt": {
              "ref": "plan.md#58-the-generated-constants",
              "heading": "5.8 The generated constants",
              "paragraph": "A task type in `build-logic`. `GenerateBuildVersions` is a `@CacheableTask` with `packageName`, `constants` (a `MapProperty<String, String>`) and `outputDirectory`. It writes `BuildVersions.kt`, an `internal object` of string constants in the package's own directory, in the order of the constants' names so the output is stable. Every plugin module registers it; two modules share the type and not the object. · Each module's own package. The object is `internal`, which compiles to a public class. Two plugin modules on one class path with an object of one name in one package would hide each …",
              "hash": "3e362e6a1163"
            }
          },
          {
            "text": "Each module's constants are in a package of its own, because two objects of one name in one package hide each other.",
            "ref": "plan.md#58-the-generated-constants",
            "excerpt": {
              "ref": "plan.md#58-the-generated-constants",
              "heading": "5.8 The generated constants",
              "paragraph": "A task type in `build-logic`. `GenerateBuildVersions` is a `@CacheableTask` with `packageName`, `constants` (a `MapProperty<String, String>`) and `outputDirectory`. It writes `BuildVersions.kt`, an `internal object` of string constants in the package's own directory, in the order of the constants' names so the output is stable. Every plugin module registers it; two modules share the type and not the object. · Each module's own package. The object is `internal`, which compiles to a public class. Two plugin modules on one class path with an object of one name in one package would hide each …",
              "hash": "3e362e6a1163"
            }
          },
          {
            "text": "The framework's other plugins read its version through `SpartanBuildFramework.version`, a getter, because a constant would be copied into its caller.",
            "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
            "excerpt": {
              "ref": "plan.md#57-the-target-seam-and-its-opt-in-marker",
              "heading": "5.7 The target seam and its opt-in marker",
              "paragraph": "What a plugin that brings a Kotlin target calls on the base plugin. The base plugin does not know where a target's test classes are or what its configurations are called.",
              "hash": "f4c869df1e49"
            }
          },
          {
            "text": "A gating test compares the constants with the files they come from.",
            "ref": "plan.md#58-the-generated-constants",
            "excerpt": {
              "ref": "plan.md#58-the-generated-constants",
              "heading": "5.8 The generated constants",
              "paragraph": "A task type in `build-logic`. `GenerateBuildVersions` is a `@CacheableTask` with `packageName`, `constants` (a `MapProperty<String, String>`) and `outputDirectory`. It writes `BuildVersions.kt`, an `internal object` of string constants in the package's own directory, in the order of the constants' names so the output is stable. Every plugin module registers it; two modules share the type and not the object. · Each module's own package. The object is `internal`, which compiles to a public class. Two plugin modules on one class path with an object of one name in one package would hide each …",
              "hash": "3e362e6a1163"
            }
          }
        ],
        "defense": "A library's build has neither this repository's catalog files nor its `gradle.properties`, so the build reads them and hands the values to the plugin as constants. One task type in `build-logic` serves every plugin module, each writing into a package of its own, and the framework's version is read through a getter, so a plugin of another release reads the base plugin's value and not its own copy.",
        "steps": [
          {
            "id": "generator",
            "what": "Write the shared task type and the catalog helpers in `build-logic`.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/GenerateBuildVersions.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/CatalogNotations.kt"
            ],
            "check": "`./gradlew :build-logic:check :test-harness:check`",
            "link": "plan.md#61-build-logicsrcmainkotlincomspartanlabsbuildlogicgeneratebuildversionskt"
          },
          {
            "id": "constants",
            "what": "Register the task in the module's script and write the version accessor.",
            "files": [
              "build-base/build.gradle.kts",
              "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildFramework.kt"
            ],
            "check": "`./gradlew :build-base:check`: `BuildVersionsGatingTest` passes",
            "link": "plan.md#611-build-basesrcmainkotlincomspartanlabsbuildspartanbuildframeworkkt"
          }
        ],
        "tests": [
          "gating — `BuildVersionsGatingTest`, new: `FRAMEWORK` is the version line, and each notation the catalog's version written out",
          "component — `SpartanBuildFrameworkComponentTest`, new: the version read through a getter of a fixed name and type, with no field holding it",
          "component — `GenerateBuildVersionsComponentTest`, new in `build-logic`: an internal object in the module's package, its constants in the order of their names"
        ],
        "risks": [
          "`build-logic`'s own script keeps its copies of the task type and the helpers, because a build cannot use its main classes in its own script; the two copies differ in what they write."
        ],
        "source": "plan.md §5.8, §6.1, §6.2, §6.11",
        "link": "plan.md#58-the-generated-constants"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`GenerateBuildVersions` was written in `build-logic`, and `build-base`'s script registered it to write `BuildVersions` from the catalog files and the project's version.",
            "state": "as-planned"
          },
          {
            "text": "`build-base`'s constants were generated into `com.spartanlabs.build`, the module's own package.",
            "state": "as-planned"
          },
          {
            "text": "`SpartanBuildFramework.version` was written as a getter that returns `BuildVersions.FRAMEWORK`.",
            "state": "as-planned"
          },
          {
            "text": "`BuildVersionsGatingTest` compared the constants with `gradle.properties` and the catalog, and passed.",
            "state": "as-planned"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "`build-logic` gains `CatalogNotationsDeterministicTest`, a test of the catalog helpers `marker()` and `notation()`, and the descriptions of its `componentTest` and `deterministicTest` name the task and the helpers this unit adds.",
            "why": "No test called the two helpers, and the two descriptions did not say what this unit adds to their sets.",
            "when": "Resolution, stage `detekt-defaults`",
            "link": "plan.md#510-what-build-logic-and-the-harness-gain"
          }
        ]
      }
    },
    {
      "id": "logging",
      "group": "Code",
      "name": "The logging rule",
      "where": "build-base/",
      "system": "base-plugin",
      "gap": {
        "kind": "risk",
        "summary": "The organization's logging rule names kotlin-logging for all Kotlin code, and a plugin that carried a logging library would put it on every library's build classpath. This repository's build logic already logs through Gradle's logger, ahead of the sentence the rule is to gain for build logic.",
        "evidence": [
          "#1's `architecture.md:416-419` — every plugin and task logs through Gradle's own logger and carries no logging library",
          "#1's `consequences.md:112` — the logging rule gains a sentence for Gradle plugin and task code before this unit lands",
          "#3's `consequences.md:103` — until then `build-logic` logs through Gradle's logger while the rule names kotlin-logging"
        ],
        "source": "../architecture.md §6.3",
        "link": "../architecture.md#63-the-base-plugin-build-base"
      },
      "options": [
        {
          "id": "gradle-logger",
          "name": "Gradle's own logger, and no logging library",
          "summary": "Every plugin and task logs at the levels a build reads.",
          "verdict": "accepted",
          "why": "A library's build classpath gains no library, and the standard library on it stays the one Gradle pins.",
          "source": "../architecture.md §6.3",
          "link": "../architecture.md#63-the-base-plugin-build-base"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The plugin and its tasks log through Gradle's own logger, at info level.",
            "ref": "plan.md#59-logging",
            "excerpt": {
              "ref": "plan.md#59-logging",
              "heading": "5.9 Logging",
              "paragraph": "Every plugin and task logs through Gradle's own logger: `project.logger` and the task's `logger`. The module has no logging library, so a library's build class path gains none and the standard library on it stays the one Gradle pins. `PublishedPluginGatingTest` asserts that the plugin's class path holds detekt at the catalog's version and no file named for slf4j, logback, log4j, kotlin-logging or commons-logging, and that the POM's one dependency is detekt's plugin. Every event is at `info`, so a build that is not run with `--info` stays quiet, and the events are those of 7. The one expected …",
              "hash": "fa6f44d57050"
            }
          },
          {
            "text": "The module carries no logging library, which a gating test asserts of its class path and its POM.",
            "ref": "plan.md#59-logging",
            "excerpt": {
              "ref": "plan.md#59-logging",
              "heading": "5.9 Logging",
              "paragraph": "Every plugin and task logs through Gradle's own logger: `project.logger` and the task's `logger`. The module has no logging library, so a library's build class path gains none and the standard library on it stays the one Gradle pins. `PublishedPluginGatingTest` asserts that the plugin's class path holds detekt at the catalog's version and no file named for slf4j, logback, log4j, kotlin-logging or commons-logging, and that the POM's one dependency is detekt's plugin. Every event is at `info`, so a build that is not run with `--info` stays quiet, and the events are those of 7. The one expected …",
              "hash": "fa6f44d57050"
            }
          }
        ],
        "defense": "A logging library in a plugin would land on every library's build class path; Gradle's logger needs none, and the info level keeps a build quiet unless it runs with `--info`. The one expected failure reaches the library as an exception that names the setting, so it is not logged as well.",
        "steps": [
          {
            "id": "events",
            "what": "Log each lifecycle event of the plugin, the task and the seam at info level through Gradle's logger.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/WriteDetektBaselineConfig.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt"
            ],
            "check": "`./gradlew :build-base:integrationTest`: `BuildScriptIntegrationTest` finds the five info lines",
            "link": "plan.md#7-logging-events"
          }
        ],
        "tests": [
          "gating — `PublishedPluginGatingTest`, new: the POM's one dependency is detekt's plugin, the plugin's class path holds no logging library, and the plugin's id names its class",
          "integration — `BuildScriptIntegrationTest`, new: the five info lines in a nested build run with `--info`"
        ],
        "risks": [
          "The organization's logging rule names kotlin-logging for all Kotlin code until its sentence for Gradle plugin and task code lands in the organization's repository, which is to come before this unit lands."
        ],
        "source": "plan.md §5.9, §7",
        "link": "plan.md#59-logging"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The plugin, the detekt convention, its task and the seam logged their five events through Gradle's logger at info level, which `BuildScriptIntegrationTest` read in a nested build run with `--info`.",
            "state": "as-planned"
          },
          {
            "text": "The module carried no logging library, and `PublishedPluginGatingTest` asserted it of the plugin's class path and its POM.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "module-wiring",
      "group": "Code",
      "name": "`build-base` and its plugin in the build",
      "where": "settings.gradle.kts, build.gradle.kts, build-base/build.gradle.kts",
      "system": "repository-build",
      "gap": {
        "kind": "missing",
        "summary": "No published module is in the build. The settings include `test-harness` alone and the root API reference aggregates no module, so `dokkaGeneratePublicationHtml` writes no page.",
        "evidence": [
          "`settings.gradle.kts:23-24` — the unit that adds a module adds its include; only `test-harness` is included",
          "`build.gradle.kts:14` — each published Kotlin module joins the aggregate with `dokka(project(...))`; none has",
          "`README.md:22` — no published module is in the build yet, so it writes no page for now",
          "#3's `plan.md:702-711` — this unit includes `build-base`, adds it to the aggregate, sets its POM name and description, declares its plugin and its test sets",
          "#5's `consequences.md:70-72` — from `build-base` on, the API documentation job also renders each published module's own pages"
        ],
        "source": "../3-repository-build/plan.md §12",
        "link": "../3-repository-build/plan.md#12-interfaces-with-sibling-units"
      },
      "options": [
        {
          "id": "binary-plugin",
          "name": "A binary plugin in `com.spartanlabs.build`, built by `build-logic`'s four conventions",
          "summary": "The plugin-module, test-sets, nested-build-tests and publication conventions; the plugin declared under `io.github.spartanlaboratories.build.base`.",
          "verdict": "accepted",
          "why": "Its id can sit under `io.github.spartanlaboratories.build` while its code sits in `com.spartanlabs.build`, and only the plugin declared becomes a public id.",
          "source": "../architecture.md §6.3",
          "link": "../architecture.md#63-the-base-plugin-build-base"
        },
        {
          "id": "precompiled-scripts",
          "name": "Precompiled script plugins",
          "summary": "As every library's build logic is written today.",
          "verdict": "declined",
          "why": "Gradle advises against publishing them, a script's id is tied to its package and file name, and every script would become a public plugin id.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-base` is a binary plugin module, built by `build-logic`'s four conventions.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-base/build.gradle.kts` is the whole script. Its parts:",
              "hash": "dcc80a1e8c62"
            }
          },
          {
            "text": "Its one published dependency is detekt's plugin.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-base/build.gradle.kts` is the whole script. Its parts:",
              "hash": "dcc80a1e8c62"
            }
          },
          {
            "text": "It compiles against the Kotlin Gradle plugin without carrying it, so a library gets the one copy its own plugins ask for.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-base/build.gradle.kts` is the whole script. Its parts:",
              "hash": "dcc80a1e8c62"
            }
          },
          {
            "text": "The root settings include `build-base`.",
            "ref": "plan.md#63-the-changes-to-existing-files",
            "excerpt": {
              "ref": "plan.md#63-the-changes-to-existing-files",
              "heading": "6.3 The changes to existing files",
              "paragraph": "The changes to files that exist at `0bc78d2`, apart from the tests of `build-logic` (9), the harness's two comments and the prose (8), as one diff against that commit. The changes to `settings.gradle.kts` and `build.gradle.kts` belong to stage `module`, the one to `build-logic/build.gradle.kts` to stage `detekt-defaults`, and the other three to stage `build-logic`. The comment of the convention is reworded because the file now exists.",
              "hash": "1fc435ea3e3d"
            }
          },
          {
            "text": "The root API reference has it as its first member.",
            "ref": "plan.md#63-the-changes-to-existing-files",
            "excerpt": {
              "ref": "plan.md#63-the-changes-to-existing-files",
              "heading": "6.3 The changes to existing files",
              "paragraph": "The changes to files that exist at `0bc78d2`, apart from the tests of `build-logic` (9), the harness's two comments and the prose (8), as one diff against that commit. The changes to `settings.gradle.kts` and `build.gradle.kts` belong to stage `module`, the one to `build-logic/build.gradle.kts` to stage `detekt-defaults`, and the other three to stage `build-logic`. The comment of the convention is reworded because the file now exists.",
              "hash": "1fc435ea3e3d"
            }
          },
          {
            "text": "`test-harness` is compiled for Java 17, so that a plugin module's tests can depend on it.",
            "ref": "plan.md#510-what-build-logic-and-the-harness-gain",
            "excerpt": {
              "ref": "plan.md#510-what-build-logic-and-the-harness-gain",
              "heading": "5.10 What build-logic and the harness gain",
              "paragraph": "`GenerateBuildVersions`, `marker()` and `notation()` in `build-logic`'s main sources (`com.spartanlabs.buildlogic`, 6.1 and 6.2). Every plugin module registers the task and carries its plugins by `marker()`. `build-logic/build.gradle.kts` keeps its own copies at `:16-17`, `:41-77` and `:80-85`, unchanged, because a build cannot use its own main classes in its build script. The two copies differ in what they write: `build-logic`'s object is `public` in `com.spartanlabs.buildlogic` and holds four constants, a module's is `internal` in its own package. The KDoc of the new files names the copy. …",
              "hash": "a55194fc8b08"
            }
          }
        ],
        "defense": "A binary plugin lets the id sit under `io.github.spartanlaboratories.build` while the code sits in `com.spartanlabs.build`, and the four conventions build it as every plugin module of the repository is built. Compiling against the Kotlin Gradle plugin without carrying it leaves a library one copy, at the version its own plugins ask for. The harness moves to Java 17 because a Java 17 module's test class path cannot resolve a harness built for 21.",
        "steps": [
          {
            "id": "include",
            "what": "Include the module in the root settings and add it to the root API reference.",
            "files": [
              "settings.gradle.kts",
              "build.gradle.kts"
            ],
            "check": "`./gradlew :build-logic:check`: `RootBuildFilesGatingTest` passes with both lists",
            "link": "plan.md#63-the-changes-to-existing-files"
          },
          {
            "id": "script",
            "what": "Write the module's build script: the four conventions, the plugin's id, the POM, the carried and compile-only plugins, the sample plugins and the declared sets.",
            "files": [
              "build-base/build.gradle.kts"
            ],
            "check": "`./gradlew :build-base:check`",
            "link": "plan.md#64-build-basebuildgradlekts"
          },
          {
            "id": "harness",
            "what": "Compile the harness for Java 17, its toolchain staying a JDK 21.",
            "files": [
              "test-harness/build.gradle.kts"
            ],
            "check": "`./gradlew :build-logic:check :test-harness:check`",
            "link": "plan.md#63-the-changes-to-existing-files"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`, changed in `build-logic`: the settings include `build-base` and `test-harness`, and the root API reference has `build-base` as its member",
          "integration — `BuildFeaturesIntegrationTest`, new: a library of two modules storing its configuration cache with isolated projects on, then reusing it"
        ],
        "risks": [
          "The module's 22 nested builds join the plugin-test job, about six minutes on a hosted runner before them and expected near ten; the pull request's run shows it, and a split by test set is ready should it reach 15.",
          "From this unit on, the API documentation job also renders the module's own pages beside the root reference.",
          "The harness's convention samples copy `build-logic`'s main sources, so each compiles the two new files."
        ],
        "source": "plan.md §5.1, §5.10, §6.3, §6.4, §11",
        "link": "plan.md#51-the-module-and-its-build-script"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`build-base` was added as a binary plugin module applying `build-logic`'s four conventions, its plugin declared under `io.github.spartanlaboratories.build.base`.",
            "state": "as-planned"
          },
          {
            "text": "Its one published dependency was detekt's plugin, which `PublishedPluginGatingTest` read in the generated POM.",
            "state": "as-planned"
          },
          {
            "text": "It compiled against the Kotlin Gradle plugin as `compileOnly`, carrying none.",
            "state": "as-planned"
          },
          {
            "text": "The root settings included `build-base`.",
            "state": "as-planned"
          },
          {
            "text": "The root API reference took `build-base` as its first member.",
            "state": "as-planned"
          },
          {
            "text": "`test-harness` was compiled for Java 17, its toolchain still a JDK 21, and its 234 tests passed.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "base-plugin-tests",
      "group": "Tests",
      "name": "The module's tests by set",
      "where": "build-base/src/test/",
      "system": "base-plugin",
      "gap": {
        "kind": "risk",
        "summary": "Two of the design's assumptions rest on reading alone. No build has shown detekt 2.0.0-alpha.7 firing a rule on Kotlin 2.5 sources (A2), nor the Kotlin Gradle plugin 2.5.0 running under TestKit on Gradle 9.7.1 (A7), and this module's integration set is the first injected nested build of a plugin module.",
        "evidence": [
          "#1's `architecture.md:194` — A2; if false, the default rule cannot be delivered on Kotlin 2.5.0 and the work stops for a new requirement",
          "#1's `architecture.md:199` — A7; if false, the Gradle or Kotlin pin moves before the first release",
          "#1's `research/README.md:748-749` — no public build shows a rule firing on Kotlin 2.5 classes, so the framework needs a seeded-violation test",
          "#4's `consequences.md:95-99` — `build-base`'s integration set runs the first injected nested build, and first shows whether `api(gradleTestKit())` reaches a consumer's test classpath",
          "`gradle/libs.versions.toml:6` and `:8` — Kotlin 2.5.0 and detekt 2.0.0-alpha.7"
        ],
        "source": "../architecture.md §3",
        "link": "../architecture.md#3-assumptions"
      },
      "options": [
        {
          "id": "sets-by-source",
          "name": "Settings, scans and defaults in sets with no nested build; behaviour on the injected classpath",
          "summary": "Gating, component and deterministic tests start no nested build; the integration set, one class per behaviour, takes the module's injected classpath; a seeded violation proves detekt's rule fires.",
          "verdict": "accepted",
          "why": "Per-plugin behaviour needs no published artifact, and each assumption is proved by the unit that owns it.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-where-each-plugin-gets-tested"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The gating, component and deterministic sets, 44 tests on `check`, start no nested build.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "The rules.",
              "hash": "cae73277ae9a"
            }
          },
          {
            "text": "The integration set runs 22 nested builds that take the plugin from the injected class path.",
            "ref": "plan.md#integration-set",
            "excerpt": {
              "ref": "plan.md#integration-set",
              "heading": "Integration set",
              "paragraph": "Seven classes, 19 tests (21 as Gradle counts), 22 nested builds, all with `PluginSource.Injected`: the first nested builds of the repository that take a module's own plugin. They run through `./gradlew :build-base:integrationTest`, not on `check`, and take about 50 seconds with the TestKit home filled (42 to 57 seconds of test time in a trial run). The four whose tests read the same builds run them once, in `@BeforeAll` with `@TestInstance(PER_CLASS)`.",
              "hash": "bca7d1281ce1"
            }
          },
          {
            "text": "A seeded violation fails `check` at the analysis of its compilation alone, which settles assumptions A2 and A7: both hold.",
            "ref": "plan.md#3-assumptions",
            "excerpt": {
              "ref": "plan.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "The labels below are this plan's own. Each says what is done if it is false.",
              "hash": "31ae276b065c"
            }
          },
          {
            "text": "The plugin taken from a repository is left to the acceptance tests.",
            "ref": "plan.md#not-automated-and-why",
            "excerpt": {
              "ref": "plan.md#not-automated-and-why",
              "heading": "Not automated, and why",
              "paragraph": "The root API reference's index shows no module version (U7). A search of the rendered pages under `build/dokka/html` for `1.0.0-SNAPSHOT` belongs to stage `verification`. No test reads the rendered pages, and the aggregate has one module only until the next unit. · The hosted run. B1 to B3 are settled by a pull request's run and by `acceptance-tests`, which are later than any test here. · The accessor of a block attached to `spartanBuild`. It was measured in a trial build with an extension attached to `spartanBuild`; `build-base` attaches none, so the publishing plugin's own test ([#8][i8]) …",
              "hash": "39e4c1a4d85d"
            }
          }
        ],
        "defense": "Settings, scans and defaults are checked in memory, where they are fast and run on `check`; behaviour that needs a real build runs in nested builds that take the plugin from the injected class path and need no published artifact. A seeded violation is the one way to show that a rule needing types fires on Kotlin 2.5 sources.",
        "steps": [
          {
            "id": "support",
            "what": "Write the test support and the sample projects the integration set builds.",
            "files": [
              "build-base/src/test/kotlin/com/spartanlabs/testing/support/base/"
            ],
            "check": "`./gradlew :build-base:check`",
            "link": "plan.md#test-support"
          },
          {
            "id": "verification",
            "what": "Run the whole build, the nested-build sets from an empty TestKit home and the API reference, and record the outcomes and the run times.",
            "check": "`./gradlew build`; `./gradlew integrationTest e2eTest nonfunctionalTest --continue`; `./gradlew dokkaGeneratePublicationHtml`, its pages searched for `1.0.0-SNAPSHOT`",
            "link": "plan.md#13-sequencing-and-follow-ups"
          }
        ],
        "tests": [
          "gating — four classes, seven tests: the constants, the published plugin, the shipped configuration and the set folders",
          "component — five classes, 25 tests (28 as Gradle counts), each on an in-memory project",
          "deterministic — one class, three tests (nine as Gradle counts)",
          "integration — seven classes, 18 tests (20 as Gradle counts), 22 nested builds on the injected class path, run by `integrationTest` and not on `check`"
        ],
        "risks": [
          "The tests were tried on Windows; the pull request's run on Linux settles whether they pass there.",
          "The plugin taken from a repository, and the ways a library can name the two plugins, cannot be shown on an injected class path, which is one for the whole build; the acceptance tests prove them.",
          "detekt analyses the module's tests too, with its default rules, so a test file that breaks one fails `check`."
        ],
        "source": "plan.md §3, §9",
        "link": "plan.md#9-test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The gating, component and deterministic sets ran on `check`, 52 tests in `build-base` (gating 8, component 33, deterministic 11), and none of them starts a nested build: only the seven integration classes use TestKit.",
            "state": "amended",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches filled, and the TestKit home too except where the table says it was empty. The first three runs are of the files as they are, and the fourth is of the same code under other comments. The fifth is of the code before the stage `detekt-defaults` (section 13), which adds one integration test and no nested build.",
              "hash": "4008813a505a"
            }
          },
          {
            "text": "The integration set was written as seven classes, 21 tests as Gradle counts them, whose 22 nested builds all take the plugin through `PluginSource.Injected`; `:build-base:integrationTest` passed in 1 minute 24 seconds, and from an empty TestKit home, before stage `detekt-defaults`, its 20 tests passed.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches filled, and the TestKit home too except where the table says it was empty. The first three runs are of the files as they are, and the fourth is of the same code under other comments. The fifth is of the code before the stage `detekt-defaults` (section 13), which adds one integration test and no nested build.",
              "hash": "4008813a505a"
            }
          },
          {
            "text": "The seeded violation failed `check` at the analysis of its own compilation alone, and assumptions A2 and A7 held in the runs.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches filled, and the TestKit home too except where the table says it was empty. The first three runs are of the files as they are, and the fourth is of the same code under other comments. The fifth is of the code before the stage `detekt-defaults` (section 13), which adds one integration test and no nested build.",
              "hash": "4008813a505a"
            }
          },
          {
            "text": "No test takes the plugin from a repository: every nested build injects it, and the published plugin was left to the acceptance tests.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The times are of the whole command, with the Gradle caches filled, and the TestKit home too except where the table says it was empty. The first three runs are of the files as they are, and the fourth is of the same code under other comments. The fifth is of the code before the stage `detekt-defaults` (section 13), which adds one integration test and no nested build.",
              "hash": "4008813a505a"
            }
          }
        ],
        "changes": [
          {
            "what": "`check` runs 49 tests in `build-base`, not 44 (gating 8, component 31, deterministic 10), and `integrationTest` 21, not 20.",
            "why": "The Resolution of Quality Review 1 closed six small test gaps: the published POM's name and description, the toolchain of a multiplatform module, the sets' description texts, and three tests that now assert their case whole; and the revised plan adds two component tests and one integration test for detekt's configuration task and a module below the root.",
            "when": "Resolution",
            "link": "plan.md#9-test-plan"
          },
          {
            "what": "`check` runs 50 tests in `build-base`, not 49: one more component test, 32 in all.",
            "why": "The Correction of Quality Review 2 adds a test of a multiplatform JVM target with a name of its own to `DetektConventionComponentTest`, and sharpens a test of `TargetSeamComponentTest` without adding one.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`check` runs 52 tests in `build-base`, not 50: one more component test, 33 in all, and one more deterministic test, 11 in all.",
            "why": "The Correction of Quality Review 3 adds a test of a compilation added later to a multiplatform target to `DetektConventionComponentTest` and one of package names with digits and underscores to `TestSetDeterministicTest`, and adds assertions to existing tests of `TargetSeamComponentTest`, `WriteDetektBaselineConfigComponentTest` and `DetektConventionComponentTest` without adding one.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "README and CHANGELOG",
      "where": "README.md, CHANGELOG.md",
      "system": "repository-build",
      "gap": {
        "kind": "missing",
        "summary": "No document names the base plugin. The README's Building section says no published module is in the build, which stops being true with this module, and the CHANGELOG's `Unreleased` section records the build, the harness and continuous integration alone.",
        "evidence": [
          "`README.md:22` — no published module is in the build yet, so it writes no page for now",
          "`CHANGELOG.md:9-30` — `## [Unreleased]` names the repository's own build, `test-harness` and continuous integration",
          "#1's `architecture.md:910-912` — each unit adds its part to the README and its entry under `## [Unreleased]` in its line's CHANGELOG",
          "#4's `consequences.md:139` — the README's Building sentence is still this unit's"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-part",
          "name": "This unit's part in the README and its entry in the framework line's CHANGELOG",
          "summary": "`build-base` shares the framework line with the other plugin modules and the catalog; how a library applies the framework is the first release's to write.",
          "verdict": "accepted",
          "why": "Each unit lands on its own and leaves its documents current.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gains a section on the base plugin and its settings.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: every settings type, the marker, the seam's two functions and `SpartanBuildFramework` carry KDoc with `@param`, `@return` and `@throws` where they apply; the internal classes (`BuildBasePlugin`, `TestSet`, `CompilationAnalysis`, `WriteDetektBaselineConfig`, `applyDetekt`) carry KDoc too (R-11). The class KDoc of `RootBuildFilesGatingTest` and of `PluginModuleConventionComponentTest` is updated. · System integration: `WriteDetektBaselineConfig` writes a file, and its KDoc says why a task writes it and where. · Topology and lifecycle: …",
              "hash": "198aef0f6e26"
            }
          },
          {
            "text": "The README's sentence on the API reference says that it renders `build-base`.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: every settings type, the marker, the seam's two functions and `SpartanBuildFramework` carry KDoc with `@param`, `@return` and `@throws` where they apply; the internal classes (`BuildBasePlugin`, `TestSet`, `CompilationAnalysis`, `WriteDetektBaselineConfig`, `applyDetekt`) carry KDoc too (R-11). The class KDoc of `RootBuildFilesGatingTest` and of `PluginModuleConventionComponentTest` is updated. · System integration: `WriteDetektBaselineConfig` writes a file, and its KDoc says why a task writes it and where. · Topology and lifecycle: …",
              "hash": "198aef0f6e26"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains a section on what a plugin module is and applies.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: every settings type, the marker, the seam's two functions and `SpartanBuildFramework` carry KDoc with `@param`, `@return` and `@throws` where they apply; the internal classes (`BuildBasePlugin`, `TestSet`, `CompilationAnalysis`, `WriteDetektBaselineConfig`, `applyDetekt`) carry KDoc too (R-11). The class KDoc of `RootBuildFilesGatingTest` and of `PluginModuleConventionComponentTest` is updated. · System integration: `WriteDetektBaselineConfig` writes a file, and its KDoc says why a task writes it and where. · Topology and lifecycle: …",
              "hash": "198aef0f6e26"
            }
          },
          {
            "text": "The framework line's CHANGELOG has the module's entry under `Unreleased`.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: every settings type, the marker, the seam's two functions and `SpartanBuildFramework` carry KDoc with `@param`, `@return` and `@throws` where they apply; the internal classes (`BuildBasePlugin`, `TestSet`, `CompilationAnalysis`, `WriteDetektBaselineConfig`, `applyDetekt`) carry KDoc too (R-11). The class KDoc of `RootBuildFilesGatingTest` and of `PluginModuleConventionComponentTest` is updated. · System integration: `WriteDetektBaselineConfig` writes a file, and its KDoc says why a task writes it and where. · Topology and lifecycle: …",
              "hash": "198aef0f6e26"
            }
          }
        ],
        "defense": "Each unit lands on its own and leaves its documents current. This one adds the first published module and changes what the build runs, so the README's Building sentences and Testing numbers move with it; how a library applies the framework waits for the first release.",
        "steps": [
          {
            "id": "readme",
            "what": "Write the README's section on the base plugin, its two Building sentences and its Testing numbers.",
            "files": [
              "README.md"
            ],
            "check": "the links resolve",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "contributing",
            "what": "Write the contributing guide's section on a plugin module, its rows, the harness's Java level and the commit scope.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the links resolve",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "changelog",
            "what": "Add the module's entry under `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the links resolve",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "comments",
            "what": "Correct the two comments of the harness's tests that say the baseline file does not exist yet.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt"
            ],
            "check": "`./gradlew :test-harness:check`",
            "link": "plan.md#stage-prose"
          }
        ],
        "tests": [],
        "risks": [
          "The Testing numbers are measured again in the verification stage, and corrected there where the run measures others."
        ],
        "source": "plan.md §8, §6",
        "link": "plan.md#8-documentation-impact"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The README gained the section **The base plugin**, with an example block and a table of the settings and their defaults; its sentence on the order of the settings names the three that are final once read, `javaToolchain`, `testSets.packageRoot` and `testSets.packageSuffix`, where the plan's text says the order does not matter; its **detekt** bullet says that the library's file needs only the rules it changes, and that `./gradlew detektGenerateConfig` writes detekt's whole default configuration to each module's build directory.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The README and `CONTRIBUTING.md` name other numbers for the first nested-build run (section 8, the README's Testing and the nested-build row of `CONTRIBUTING.md`'s command table): \"about 1.2 GB\" and \"about four minutes\", not \"about 1.3 GB\" and \"about five minutes\". The plan's numbers are a trial run's, and it has them corrected when the run measures others (section 6, stage `verification`): the run from an empty TestKit home took 4 minutes 2 seconds and left 1.24 GB there. That every nested build shares one home, which the first run fills, is the design's (`../architecture.md`, section 7.3). …",
              "hash": "18df5e9027ae"
            }
          },
          {
            "text": "The README's sentence after `dokkaGeneratePublicationHtml` says that it renders the published modules' API reference, so far `build-base`.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` gained the section **A plugin module**: the conventions it applies, and what it carries, generates, logs and documents.",
            "state": "as-planned"
          },
          {
            "text": "The root `CHANGELOG.md` gained the module's entry under `## [Unreleased]`, `### Added`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The README's **Testing** and the nested-build row of `CONTRIBUTING.md` say about 1.2 GB and about four minutes for the first nested-build run, not about 1.3 GB and about five minutes.",
            "why": "The run from an empty TestKit home measured 1.24 GB and 4 minutes 2 seconds, and the plan has the two numbers follow the measured run.",
            "link": "plan.md#stage-verification"
          },
          {
            "what": "The README's sentence on the order of the settings names the three settings that are final once read, `javaToolchain` and the two package settings, where the plan's README text says that the order does not matter.",
            "why": "The plugin reads every setting when a task needs it, and those three are fixed once read, so a script that sets one of them after it was read fails; the KDoc of `SpartanBuildExtension` says the same.",
            "link": "final-implementation.md#deviations"
          }
        ],
        "summary": null
      }
    },
    {
      "id": "multiplatform-target",
      "group": "Left for later",
      "name": "A second target plugin on the seam",
      "system": "base-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The seam this unit opens will have one user, the JVM library plugin, so it stays Experimental. The multiplatform library plugin, the seam's first second user, is a follow-up of its own.",
        "evidence": [
          "#1's `architecture.md:209-211` — F1, the multiplatform library plugin on the same base plugin, in its own issue",
          "#1's `architecture.md:829` — the seam graduates when F1 is built on it"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "own-issue",
          "name": "Left to the multiplatform library plugin's own issue",
          "summary": "The seam is shaped for a second target and stays Experimental until one is built on it.",
          "verdict": "accepted",
          "why": "A seam is promised only once a second user has been built against it.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The multiplatform library plugin stays with #15.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The multiplatform library plugin ([#15][i15]). The base plugin's own wiring already reacts to Kotlin Multiplatform, and the seam takes any target's tests. The plugin that builds on it for that target is that issue's. · Values shared by a library's modules and property-backed conventions ([#21][i21]). Each module has its own `spartanBuild`. · Applying a Kotlin plugin, compiler options, the API check, and the validation of the floor's and the Kotlin versions' values ([#7][i7]). The settings hold the values; the library plugin reads and validates them. · Publication, API documentation and the …",
              "hash": "1f17aff1bb00"
            }
          },
          {
            "text": "The seam already takes a multiplatform target's tests, so that plugin needs no change here.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The multiplatform library plugin ([#15][i15]). The base plugin's own wiring already reacts to Kotlin Multiplatform, and the seam takes any target's tests. The plugin that builds on it for that target is that issue's. · Values shared by a library's modules and property-backed conventions ([#21][i21]). Each module has its own `spartanBuild`. · Applying a Kotlin plugin, compiler options, the API check, and the validation of the floor's and the Kotlin versions' values ([#7][i7]). The settings hold the values; the library plugin reads and validates them. · Publication, API documentation and the …",
              "hash": "1f17aff1bb00"
            }
          }
        ],
        "defense": "A seam is promised only once a second user has been built against it. The base plugin's own wiring already reacts to Kotlin Multiplatform, and the module's tests already make the seam's call for a multiplatform JVM target, so the plugin that builds on it is the next issue's alone.",
        "steps": [],
        "tests": [
          "integration — `MultiplatformIntegrationTest`, new: the multiplatform form of the seam's call, for a JVM target"
        ],
        "risks": [
          "Until that plugin is built, a breaking change to the seam is no major release."
        ],
        "source": "plan.md §4, §5.7",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No multiplatform library plugin was built: the build's projects at the merge are `build-base` and `test-harness`, and that plugin stays with #15, which is open.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#15][i15], open: the multiplatform library plugin, the second user of the target seam, which leaves the Experimental tier with it. `MultiplatformIntegrationTest` already makes the seam's call for a JVM target. · [#17][i17], open: the root of a multi-module library. Whatever writes that root block keeps the rule on the root script (section 4, [#14][i14]). · [#21][i21], open: values shared by a library's modules. Every default here is a convention, so a default that reads a property is added without a break. · [#23][i23], open: `test-harness` and `acceptance-tests` built by the latest release. …",
              "hash": "c06ab97cd832"
            }
          },
          {
            "text": "The seam took a multiplatform target's tests with no change: `MultiplatformIntegrationTest` called `registerTestSetTasks` and `addTestDependencies` for a Kotlin Multiplatform module's JVM target, and a set's task ran that target's tests of the set alone.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#15][i15], open: the multiplatform library plugin, the second user of the target seam, which leaves the Experimental tier with it. `MultiplatformIntegrationTest` already makes the seam's call for a JVM target. · [#17][i17], open: the root of a multi-module library. Whatever writes that root block keeps the rule on the root script (section 4, [#14][i14]). · [#21][i21], open: values shared by a library's modules. Every default here is a convention, so a default that reads a property is added without a break. · [#23][i23], open: `test-harness` and `acceptance-tests` built by the latest release. …",
              "hash": "c06ab97cd832"
            }
          }
        ]
      }
    },
    {
      "id": "shared-values",
      "group": "Left for later",
      "name": "Values every module of a library repeats",
      "system": "base-plugin",
      "gap": {
        "kind": "debt",
        "summary": "Each module has its own `spartanBuild`, and isolated projects forbid reading another project's extension. A value every module repeats is therefore written in each module's script or in the library's own convention.",
        "evidence": [
          "#1's `architecture.md:222-224` — F8, values shared by a library's modules",
          "#1's `research/README.md:657-660` — each module applies the plugins and has its own `spartanBuild`; property-backed conventions can be added later without a break"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "later-conventions",
          "name": "Property-backed conventions, later",
          "summary": "Added without a break once a library needs them.",
          "verdict": "accepted",
          "why": "Nothing in this unit's settings shape rules them out.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Values shared by a library's modules stay with #21, so each module has its own `spartanBuild`.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The multiplatform library plugin ([#15][i15]). The base plugin's own wiring already reacts to Kotlin Multiplatform, and the seam takes any target's tests. The plugin that builds on it for that target is that issue's. · Values shared by a library's modules and property-backed conventions ([#21][i21]). Each module has its own `spartanBuild`. · Applying a Kotlin plugin, compiler options, the API check, and the validation of the floor's and the Kotlin versions' values ([#7][i7]). The settings hold the values; the library plugin reads and validates them. · Publication, API documentation and the …",
              "hash": "1f17aff1bb00"
            }
          },
          {
            "text": "Every default is a convention, so property-backed values can be added later without a break.",
            "ref": "plan.md#12-interfaces-with-sibling-units",
            "excerpt": {
              "ref": "plan.md#12-interfaces-with-sibling-units",
              "heading": "12. Interfaces with sibling units",
              "paragraph": "Each unit is named by its slug and issue. \"From here\" is what this unit provides and fixes; \"to here\" is what it expects. The units are those of the design's section 11.",
              "hash": "b59db68b72fa"
            }
          }
        ],
        "defense": "Isolated projects forbid reading another project's extension, so each module keeps its own `spartanBuild`. Every default is a convention, so a default that reads a property can be added later without a break.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until then, a value every module of a library repeats is written in each module's script or in the library's own convention."
        ],
        "source": "plan.md §4, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No value shared by a library's modules was added: each module that applies the base plugin has its own `spartanBuild`, and the shared values stay with #21, which is open.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#15][i15], open: the multiplatform library plugin, the second user of the target seam, which leaves the Experimental tier with it. `MultiplatformIntegrationTest` already makes the seam's call for a JVM target. · [#17][i17], open: the root of a multi-module library. Whatever writes that root block keeps the rule on the root script (section 4, [#14][i14]). · [#21][i21], open: values shared by a library's modules. Every default here is a convention, so a default that reads a property is added without a break. · [#23][i23], open: `test-harness` and `acceptance-tests` built by the latest release. …",
              "hash": "c06ab97cd832"
            }
          },
          {
            "text": "Every default was set as a convention of its setting, the Java floor and toolchain, the two Kotlin versions, the test package root and the library's detekt file, so a default that reads a property can be added without a break.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#15][i15], open: the multiplatform library plugin, the second user of the target seam, which leaves the Experimental tier with it. `MultiplatformIntegrationTest` already makes the seam's call for a JVM target. · [#17][i17], open: the root of a multi-module library. Whatever writes that root block keeps the rule on the root script (section 4, [#14][i14]). · [#21][i21], open: values shared by a library's modules. Every default here is a convention, so a default that reads a property is added without a break. · [#23][i23], open: `test-harness` and `acceptance-tests` built by the latest release. …",
              "hash": "c06ab97cd832"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published: `build-base`, the framework's first published module, is built and tested here, and both version lines stay at `1.0.0-SNAPSHOT` until the first release. The build gains the module with its tests and 22 nested builds, `build-logic` the shared generator and helpers, and the harness moves to Java 17. Every later plugin module is bound by seven rules of this unit, applying the base plugin by its id and comparing the framework's version first among them.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; the module's first release is #14's"
    },
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:build-base` and its plugin marker",
        "kind": "artifact",
        "system": "base-plugin",
        "effect": "additive",
        "summary": "New, and not released before #14: Java 17 class files, a POM whose one dependency is detekt's Gradle plugin, and a public API of three settings types and two annotations in the committed dump. The seam's two functions and the framework's version are public behind `@ExperimentalSpartanBuildApi` and stay out of the dump.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that applies the base plugin",
        "kind": "consumer",
        "system": "base-plugin",
        "effect": "additive",
        "summary": "Gets `spartanBuild` with its settings and defaults and the toolchain convention; with its Kotlin plugin, detekt with the framework's configuration under its own and each JVM compilation's analysis on `check`. detekt joins its build's class path, and neither a Kotlin plugin nor a logging library does. No library applies it before its own move.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Anyone running the build",
        "kind": "operator",
        "system": "repository-build",
        "effect": "additive",
        "summary": "`./gradlew build` also compiles `build-base` and runs its gating, component and deterministic sets, its API check, the plugin's validation and detekt. The nested-build sets also run its 22 builds, taking 4 minutes 2 seconds and 1.24 GB from an empty TestKit home in the verification run, where they took under three, and the API reference writes its first pages. The CI jobs take the module with no edit to the workflow; on the hosted runner the plugin-test job took 4 minutes 45 seconds with its sets, and it is not split.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-logic`",
        "kind": "system",
        "system": "repository-build",
        "effect": "additive",
        "summary": "Gains the task type `GenerateBuildVersions` and the helpers `marker()` and `notation()`, which every plugin module uses. The plugin-module convention leaves what carries the framework's opt-in marker out of a module's API dump, and `RootBuildFilesGatingTest` holds the settings' projects and the API reference's members.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`test-harness`",
        "kind": "system",
        "system": "test-harness",
        "effect": "behaviour",
        "summary": "Compiled for Java 17 instead of 21, so its variants carry `org.gradle.jvm.version=17` and a plugin module's tests can depend on it. What it does is the same; its convention samples compile the two new files of `build-logic`.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#7 to #9, the later plugin units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The JVM library plugin reads and validates the floor, the two Kotlin versions and the marker, and calls the seam once; the publishing plugin applies the base plugin in modules without Kotlin and gets no detekt there; the checks hold a library to `spartanBuild.javaFloor`.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "Every later plugin module",
        "system": "base-plugin",
        "need": "required",
        "summary": "It applies the base plugin by its id, compares `SpartanBuildFramework.version` with its own before anything else, generates its constants in a package of its own, opts in to the marker, finalizes on read a setting it reads early, gives its settings types an `internal` constructor and `@SpartanBuildDsl`, and joins the root settings and the API reference.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A library's root script that names the base plugin",
        "system": "base-plugin",
        "need": "required",
        "compat": "notable",
        "summary": "It names the Kotlin plugin too, unless a plugin it names carries it; otherwise the build fails while it is configured, with detekt's message.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "This repository's own modules",
        "system": "repository-build",
        "need": "none",
        "summary": "Nothing moves onto the base plugin: the test-set convention and `build-logic`'s own copies of the generator stay, because a build cannot apply a plugin it is still building.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "KotlinBottools and the other libraries",
        "system": null,
        "need": "none",
        "summary": "Nothing changes for them before each library's own move.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`spartanBuild`: `SpartanBuildExtension`, `TestSetsSettings` and `StaticAnalysisSettings`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "The extension and its eight settings, their names, types and defaults, frozen at the first release. Gradle creates the instances: the `internal` constructor puts creating or subclassing a settings type out of a library's reach.",
        "system": "base-plugin",
        "link": "plan.md#52-the-settings-root"
      },
      {
        "surface": "The plugin id `io.github.spartanlaboratories.build.base` and the task names `gatingTest` to `uatTest`",
        "change": "added",
        "tier": "stable-core",
        "summary": "Fixed strings a library's builds name; the seven set tasks are registered through the seam.",
        "system": "base-plugin",
        "link": "plan.md#56-the-named-test-sets"
      },
      {
        "surface": "`@SpartanBuildDsl` and `@ExperimentalSpartanBuildApi`",
        "change": "added",
        "tier": null,
        "extendTier": "closed",
        "summary": "The DSL marker on the settings types, and the framework's opt-in marker, an error-level `@RequiresOptIn`; both are in the dump, and the opt-in marker stays there when nothing carries it any more.",
        "system": "base-plugin",
        "link": "plan.md#57-the-target-seam-and-its-opt-in-marker"
      },
      {
        "surface": "`Project.registerTestSetTasks` and `Project.addTestDependencies`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "summary": "The target seam, behind `@ExperimentalSpartanBuildApi` and out of the dump, until the multiplatform library plugin is built on it; a new call is an overload.",
        "system": "base-plugin",
        "link": "plan.md#57-the-target-seam-and-its-opt-in-marker"
      },
      {
        "surface": "`SpartanBuildFramework.version`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "summary": "The framework's version, a getter behind the opt-in marker and out of the dump; its name and type stay until `2.0.0`, so a plugin of another version can read it.",
        "system": "base-plugin",
        "link": "plan.md#57-the-target-seam-and-its-opt-in-marker"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md",
    "changes": [
      {
        "what": "The nested-build sets take 4 minutes 2 seconds and 1.24 GB from an empty TestKit home, not about 4 minutes 50 seconds and 1.3 GB.",
        "why": "Measured by the verification run; the README and `CONTRIBUTING.md` give the same numbers.",
        "when": "verification stage",
        "entry": "downstream.2",
        "system": "repository-build"
      },
      {
        "what": "A library's detekt task `detektGenerateConfig` writes detekt's default configuration to `build/spartan-build/detekt-defaults.yml` in each module, which no analysis reads, not to the last of the configuration files.",
        "why": "The revised plan gives the task a file of its own, so it no longer overwrites the framework's file or undoes its overrides in the library's.",
        "when": "Resolution, stage `detekt-defaults`",
        "entry": "downstream.1",
        "system": "base-plugin"
      },
      {
        "what": "A known gap is added: the task leaves a file that exists as it is, so after a library moves to a framework release with another detekt, `build/spartan-build/detekt-defaults.yml` holds the earlier defaults until `clean`.",
        "why": "It follows from the task's file of its own; only an author who copies rules from it meets this, as no analysis reads the file.",
        "when": "Resolution, stage `detekt-defaults`",
        "system": "base-plugin"
      },
      {
        "what": "`build-logic` also gains `CatalogNotationsDeterministicTest`, a test of the helpers `marker()` and `notation()`, and its `componentTest` and `deterministicTest` descriptions name what this unit adds to each set.",
        "why": "The revised plan closes the gap of a helper no test called.",
        "when": "Resolution, stage `detekt-defaults`",
        "entry": "downstream.3",
        "system": "repository-build"
      },
      {
        "what": "The plugin-test job took 4 minutes 45 seconds on the hosted runner with this module's sets, where about 9 minutes were expected; the module's tests passed on Linux, and the job is not split.",
        "why": "The pull request's first hosted run measured it and settled the plan's assumptions B2 and B3, both holding, as the resolution comment of #6 records.",
        "when": "the pull request's first hosted run",
        "ref": "PR #30",
        "entry": "downstream.2",
        "system": "repository-build"
      }
    ],
    "dump": {
      "computed": {
        "base": "0bc78d2",
        "merge": "4630322",
        "from": "git"
      },
      "dumps": [
        {
          "path": "build-base/api/build-base.api",
          "module": "build-base",
          "changed": true,
          "before": null,
          "after": {
            "lines": 27,
            "classes": 5,
            "members": 12
          },
          "classes": {
            "added": [
              "ExperimentalSpartanBuildApi",
              "SpartanBuildDsl",
              "SpartanBuildExtension",
              "StaticAnalysisSettings",
              "TestSetsSettings"
            ],
            "removed": []
          },
          "members": {
            "added": 12,
            "removed": []
          },
          "addedKinds": {
            "annotation": 2,
            "abstract": 3
          },
          "seams": [
            {
              "name": "SpartanBuildExtension",
              "kind": "abstract",
              "members": 9,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "StaticAnalysisSettings",
              "kind": "abstract",
              "members": 1,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "SpartanBuildExtension.getStaticAnalysis"
              ]
            },
            {
              "name": "TestSetsSettings",
              "kind": "abstract",
              "members": 2,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "SpartanBuildExtension.getTestSets"
              ]
            }
          ]
        }
      ]
    }
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-13T21:09:14Z",
    "added": [
      {
        "class": "GenerateBuildVersionsComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/GenerateBuildVersionsComponentTest.kt",
        "tests": 1,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "generated-constants"
        ]
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt",
        "tests": 2,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "generated-constants"
        ]
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt",
        "tests": 4,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "logging"
        ]
      },
      {
        "class": "DetektBaselineGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/DetektBaselineGatingTest.kt",
        "tests": 1,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "detekt-baseline"
        ]
      },
      {
        "class": "SpartanBuildExtensionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
        "tests": 9,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "settings-root",
          "toolchain"
        ]
      },
      {
        "class": "SpartanBuildFrameworkComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildFrameworkComponentTest.kt",
        "tests": 1,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "generated-constants"
        ]
      },
      {
        "class": "DetektConventionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt",
        "tests": 13,
        "stage": "detekt",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-13T21:09:14Z"
        },
        "rows": [
          "detekt-baseline",
          "detekt-check"
        ]
      },
      {
        "class": "WriteDetektBaselineConfigComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt",
        "tests": 1,
        "stage": "detekt",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-13T21:09:14Z"
        },
        "rows": [
          "detekt-baseline"
        ]
      },
      {
        "class": "StaticAnalysisIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/StaticAnalysisIntegrationTest.kt",
        "tests": 3,
        "stage": "detekt",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "detekt-check"
        ]
      },
      {
        "class": "DetektLayeringIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/DetektLayeringIntegrationTest.kt",
        "tests": 5,
        "stage": "detekt",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "detekt-baseline"
        ]
      },
      {
        "class": "ModuleWithoutKotlinIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/ModuleWithoutKotlinIntegrationTest.kt",
        "tests": 3,
        "stage": "detekt",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "detekt-baseline"
        ]
      },
      {
        "class": "TestSetDeterministicTest",
        "module": "build-base",
        "testSet": "deterministic",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/TestSetDeterministicTest.kt",
        "tests": 11,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-13T21:09:14Z"
        },
        "rows": [
          "test-sets"
        ]
      },
      {
        "class": "TargetSeamComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt",
        "tests": 9,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": null,
          "at": "2026-12-13T21:09:14Z"
        },
        "rows": [
          "target-seam"
        ]
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt",
        "tests": 1,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "test-sets"
        ]
      },
      {
        "class": "MultiplatformIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/MultiplatformIntegrationTest.kt",
        "tests": 2,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "detekt-check",
          "multiplatform-target"
        ]
      },
      {
        "class": "TestSetSelectionIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/TestSetSelectionIntegrationTest.kt",
        "tests": 3,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "test-sets"
        ]
      },
      {
        "class": "BuildScriptIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
        "tests": 4,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "settings-root",
          "target-seam",
          "logging"
        ]
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildFeaturesIntegrationTest.kt",
        "tests": 1,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "module-wiring"
        ]
      },
      {
        "class": "CatalogNotationsDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/CatalogNotationsDeterministicTest.kt",
        "tests": 3,
        "stage": "detekt-defaults",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "generated-constants"
        ]
      }
    ],
    "amended": [
      {
        "class": "PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
        "tests": 11,
        "stage": "build-logic",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "target-seam"
        ]
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 15,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "module-wiring"
        ]
      },
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
        "tests": 7,
        "stage": "prose",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-13T21:03:23Z"
        },
        "rows": [
          "prose"
        ]
      }
    ],
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-13",
    "items": [
      {
        "issue": 3,
        "title": "The repository's own build",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 4,
        "title": "The TestKit harness",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 5,
        "title": "Continuous integration",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 6,
        "title": "The base plugin",
        "state": "OPEN"
      },
      {
        "issue": 7,
        "title": "The JVM library plugin",
        "state": "OPEN"
      },
      {
        "issue": 8,
        "title": "The publishing plugin: publication and API documentation",
        "state": "OPEN"
      },
      {
        "issue": 9,
        "title": "The published-output checks",
        "state": "OPEN"
      },
      {
        "issue": 10,
        "title": "The published version catalog",
        "state": "OPEN"
      },
      {
        "issue": 11,
        "title": "The markers module",
        "state": "OPEN"
      },
      {
        "issue": 12,
        "title": "The acceptance tests",
        "state": "OPEN"
      },
      {
        "issue": 13,
        "title": "The project site",
        "state": "OPEN"
      },
      {
        "issue": 14,
        "title": "The first release",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [],
  "documents": [],
  "notes": {
    "corrections": [
      {
        "what": "The third Verdict statement of the Row on the named test sets said that a package setting that is no package name fails the set's task with a message that names the setting. The accepted plan (section 5.6) has the failure reach the build when Gradle creates the set's task, as \"Could not create task\", caused by the message that names the setting; the statement now says so. Checked against section 5.6 of the plan as accepted and as it stands, which agree.",
        "when": "2026-12-13"
      },
      {
        "what": "The link of the open point on detekt's detektGenerateConfig task, and the same link on the Timeline entry that records the point resolved, held the file's path from the repository's root, build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt:33, so on this board they opened no file: the script that stored them did not make a source file's path relative to the board's folder. Both now hold the path from the board's folder, with line 33 as the review gave it. Established from the review's report of the point (2026-12-13T20:01:39Z), which names this file and line, and checked: the file is there from the board's folder. The point's text, its times and its resolution are unchanged.",
        "when": "2026-12-22"
      }
    ]
  },
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html",
    "5": "../5-ci/dashboard.html",
    "7": "../7-jvm-library-plugin/dashboard.html",
    "8": "../8-publishing-plugin/dashboard.html",
    "9": "../9-published-output-checks/dashboard.html",
    "10": "../10-published-version-catalog/dashboard.html",
    "11": "../11-markers/dashboard.html",
    "12": "../12-acceptance-tests/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "base-plugin": "../../../dashboards/base-plugin/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html",
      "test-harness": "../../../dashboards/test-harness/index.html"
    }
  }
}
);
