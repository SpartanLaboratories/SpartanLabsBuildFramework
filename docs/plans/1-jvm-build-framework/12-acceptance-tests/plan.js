/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 12,
  "slug": "12-acceptance-tests",
  "folder": "docs/plans/1-jvm-build-framework/12-acceptance-tests",
  "kind": "issue",
  "title": "The acceptance tests",
  "issueTitle": "The acceptance tests",
  "function": "Adds `acceptance-tests`, an unpublished module that proves the framework the way a library consumes it: from published files alone, by catalog alias, with the library's own settings. Its end-to-end and nonfunctional sets run over the file repository that every module of the framework line publishes to first, so they reach what an injected class path cannot: the root `apply false` rule, a library's own Kotlin plugin version, the catalog imported by coordinates, and two framework versions in one build. A test turns the second acceptance criterion of #1 into a check, and assertions on the framework's own published files stand in for the checks its modules cannot apply to themselves. The cases the earlier units tried by hand and left to this one are built here. It measures the plugin-test job again, the README and the CHANGELOG get the unit's part, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-22T19:23:08Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-12-acceptance-tests",
  "baseline": {
    "ref": "main",
    "sha": "aa4fb16d2b85e2536aa51ff72bb2a10949e93a42",
    "date": "2026-12-22"
  },
  "asBuilt": {
    "sha": "07b46808d2ce695a83cfb13ab1562cac5f0e38b8",
    "merge": "07b46808d2ce695a83cfb13ab1562cac5f0e38b8",
    "pr": 52,
    "date": "2026-12-23",
    "at": "2026-12-23T02:53:08Z",
    "footprint": {
      "computed": {
        "base": "5d69a9e",
        "merge": "07b4680",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 127,
        "add": 57852,
        "del": 10124,
        "byKind": {
          "code": {
            "files": 5,
            "add": 424,
            "del": 14
          },
          "tests": {
            "files": 41,
            "add": 3307,
            "del": 747
          },
          "build": {
            "files": 4,
            "add": 112,
            "del": 11
          },
          "documents": {
            "files": 16,
            "add": 2967,
            "del": 31
          },
          "boards": {
            "files": 61,
            "add": 51042,
            "del": 9321
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 74,
          "add": 53947,
          "del": 9339,
          "kinds": {
            "documents": 2923,
            "boards": 60363
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 55,
              "add": 51133,
              "del": 9114,
              "kinds": {
                "documents": 2923,
                "boards": 57324
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 46,
                  "add": 50254,
                  "del": 8973,
                  "kinds": {
                    "documents": 2923,
                    "boards": 56304
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/",
                      "files": 7,
                      "add": 29357,
                      "del": 0,
                      "kinds": {
                        "documents": 2861,
                        "boards": 26496
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/11-markers/",
                      "files": 3,
                      "add": 4680,
                      "del": 1247,
                      "kinds": {
                        "boards": 5927
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/6-base-plugin/",
                      "files": 4,
                      "add": 68,
                      "del": 23,
                      "kinds": {
                        "documents": 4,
                        "boards": 87
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/",
                      "files": 4,
                      "add": 51,
                      "del": 24,
                      "kinds": {
                        "documents": 9,
                        "boards": 66
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/",
                      "files": 4,
                      "add": 32,
                      "del": 12,
                      "kinds": {
                        "documents": 14,
                        "boards": 30
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 4,
                      "add": 29,
                      "del": 14,
                      "kinds": {
                        "documents": 4,
                        "boards": 39
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/4-test-harness/",
                      "files": 4,
                      "add": 22,
                      "del": 10,
                      "kinds": {
                        "documents": 2,
                        "boards": 30
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/5-ci/",
                      "files": 4,
                      "add": 22,
                      "del": 10,
                      "kinds": {
                        "documents": 2,
                        "boards": 30
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/",
                      "files": 4,
                      "add": 21,
                      "del": 10,
                      "kinds": {
                        "documents": 10,
                        "boards": 21
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 3,
                      "add": 15,
                      "del": 6,
                      "kinds": {
                        "boards": 21
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/42-ci-api-docs-dokka-plugin-resolution/",
                  "files": 3,
                  "add": 21,
                  "del": 9,
                  "kinds": {
                    "boards": 30
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/40-build-features-test-first-build-output/",
                  "files": 3,
                  "add": 15,
                  "del": 6,
                  "kinds": {
                    "boards": 21
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 19,
              "add": 2814,
              "del": 225,
              "kinds": {
                "boards": 3039
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 3,
                  "add": 2521,
                  "del": 0,
                  "kinds": {
                    "boards": 2521
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/continuous-integration/",
                  "files": 3,
                  "add": 87,
                  "del": 68,
                  "kinds": {
                    "boards": 155
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-harness/",
                  "files": 3,
                  "add": 46,
                  "del": 32,
                  "kinds": {
                    "boards": 78
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/version-catalog/",
                  "files": 3,
                  "add": 32,
                  "del": 27,
                  "kinds": {
                    "boards": 59
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 3,
                  "add": 27,
                  "del": 15,
                  "kinds": {
                    "boards": 42
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "acceptance-tests/",
          "files": 16,
          "add": 2503,
          "del": 0,
          "kinds": {
            "tests": 2418,
            "build": 85
          },
          "system": "acceptance-tests",
          "children": [
            {
              "path": "acceptance-tests/src/",
              "files": 15,
              "add": 2418,
              "del": 0,
              "kinds": {
                "tests": 2418
              },
              "system": "acceptance-tests",
              "children": [
                {
                  "path": "acceptance-tests/src/test/",
                  "files": 15,
                  "add": 2418,
                  "del": 0,
                  "kinds": {
                    "tests": 2418
                  },
                  "system": "acceptance-tests",
                  "children": [
                    {
                      "path": "acceptance-tests/src/test/kotlin/",
                      "files": 15,
                      "add": 2418,
                      "del": 0,
                      "kinds": {
                        "tests": 2418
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
          "path": "test-harness/",
          "files": 24,
          "add": 1232,
          "del": 230,
          "kinds": {
            "code": 438,
            "tests": 1024
          },
          "system": "test-harness",
          "children": [
            {
              "path": "test-harness/src/",
              "files": 24,
              "add": 1232,
              "del": 230,
              "kinds": {
                "code": 438,
                "tests": 1024
              },
              "system": "test-harness",
              "children": [
                {
                  "path": "test-harness/src/test/",
                  "files": 19,
                  "add": 808,
                  "del": 216,
                  "kinds": {
                    "tests": 1024
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/test/kotlin/",
                      "files": 19,
                      "add": 808,
                      "del": 216,
                      "kinds": {
                        "tests": 1024
                      },
                      "system": "test-harness"
                    }
                  ]
                },
                {
                  "path": "test-harness/src/main/",
                  "files": 5,
                  "add": 424,
                  "del": 14,
                  "kinds": {
                    "code": 438
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/main/kotlin/",
                      "files": 5,
                      "add": 424,
                      "del": 14,
                      "kinds": {
                        "code": 438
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
          "path": "build-catalog/",
          "files": 6,
          "add": 4,
          "del": 510,
          "kinds": {
            "tests": 512,
            "build": 2
          },
          "system": "version-catalog",
          "children": [
            {
              "path": "build-catalog/src/",
              "files": 5,
              "add": 3,
              "del": 509,
              "kinds": {
                "tests": 512
              },
              "system": "version-catalog",
              "children": [
                {
                  "path": "build-catalog/src/test/",
                  "files": 5,
                  "add": 3,
                  "del": 509,
                  "kinds": {
                    "tests": 512
                  },
                  "system": "version-catalog",
                  "children": [
                    {
                      "path": "build-catalog/src/test/kotlin/",
                      "files": 5,
                      "add": 3,
                      "del": 509,
                      "kinds": {
                        "tests": 512
                      },
                      "system": "version-catalog"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 2,
          "add": 78,
          "del": 22,
          "kinds": {
            "tests": 100
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 2,
              "add": 78,
              "del": 22,
              "kinds": {
                "tests": 100
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 2,
                  "add": 78,
                  "del": 22,
                  "kinds": {
                    "tests": 100
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 2,
                      "add": 78,
                      "del": 22,
                      "kinds": {
                        "tests": 100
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
          "add": 25,
          "del": 10,
          "kinds": {
            "build": 35
          },
          "system": "continuous-integration",
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 25,
              "del": 10,
              "kinds": {
                "build": 35
              },
              "system": "continuous-integration"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/dashboard.html",
          "add": 12601,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 5338,
          "del": 2555,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 5302,
          "del": 2530,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 5302,
          "del": 2530,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/plan.js",
          "add": 6949,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/plan.json",
          "add": 6946,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 2417,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/dashboard.html",
          "add": 1574,
          "del": 427,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/plan.js",
          "add": 1553,
          "del": 410,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/plan.json",
          "add": 1553,
          "del": 410,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/plan.md",
          "add": 1184,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/superseded/plan-2026-12-22.md",
          "add": 1176,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/LibrarySample.kt",
          "add": 343,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/deterministic/build/catalog/CatalogTomlDeterministicTest.kt",
          "add": 0,
          "del": 332,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/CatalogTomlDeterministicTest.kt",
          "add": 332,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/plans/board.js",
          "add": 281,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 281,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 281,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt",
          "add": 298,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md",
          "add": 297,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt",
          "add": 277,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt",
          "add": 227,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/12-acceptance-tests/final-implementation.md",
          "add": 204,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt",
          "add": 187,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/CatalogToml.kt",
          "add": 177,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/CatalogToml.kt",
          "add": 0,
          "del": 175,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryReleaseEndToEndTest.kt",
          "add": 174,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/JarClasses.kt",
          "add": 160,
          "del": 3,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt",
          "add": 157,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt",
          "add": 141,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/BasePluginEndToEndTest.kt",
          "add": 140,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 67,
          "del": 58,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PublishedCatalogEndToEndTest.kt",
          "add": 120,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/dashboards/continuous-integration/index.html",
          "add": 66,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/MarkerArtifactsEndToEndTest.kt",
          "add": 110,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/FrameworkFilesFixture.kt",
          "add": 100,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "docs/dashboards/acceptance-tests/workspace.dsl",
          "add": 94,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
          "add": 68,
          "del": 20,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "acceptance-tests/build.gradle.kts",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "acceptance-tests"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
          "add": 80,
          "del": 4,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/AcceptanceRepositories.kt",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/SampleProjectDeterministicTest.kt",
          "add": 56,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/dashboards/test-harness/index.html",
          "add": 33,
          "del": 24,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 39,
          "del": 11,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PublishedFiles.kt",
          "add": 48,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/PublishedFiles.kt",
          "add": 0,
          "del": 48,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PublishedFilesComponentTest.kt",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/PublishedFilesComponentTest.kt",
          "add": 0,
          "del": 45,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        }
      ],
      "rest": {
        "files": 77,
        "add": 699,
        "del": 362
      }
    }
  },
  "systems": [
    {
      "slug": "acceptance-tests",
      "name": "Acceptance tests",
      "slot": 9,
      "top": "Acceptance tests",
      "status": "built",
      "board": "docs/dashboards/acceptance-tests/index.html"
    },
    {
      "slug": "test-harness",
      "name": "Test harness",
      "slot": 8,
      "top": "Test harness",
      "status": "built",
      "board": "docs/dashboards/test-harness/index.html"
    },
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "top": "Continuous integration",
      "status": "built",
      "board": "docs/dashboards/continuous-integration/index.html",
      "slot": 10
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-23T02:57:34Z",
    "updated": "2026-12-23T02:57:34Z",
    "detail": "Landed in PR #52.",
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
    "interview": [
      {
        "text": "Which of the test cases that earlier units' notes name for this work are built here?",
        "options": [
          "All of them",
          "Only what the issue and section 6.9 of the design list"
        ],
        "answer": "All of them: every test case the earlier units' notes name for this work is built here.",
        "asked": "2026-12-22T19:23:20Z",
        "answered": "2026-12-22T19:25:00Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "harness",
        "name": "The harness's moves and additions",
        "state": "done",
        "rows": [
          "harness-support"
        ],
        "brief": "The harness holds the catalog reader, the published-file helpers, a Kotlin metadata reader and a settings parameter, tested there.",
        "kind": "work",
        "steps": [
          {
            "id": "harness-toml",
            "name": "Move the catalog reader",
            "state": "done",
            "finished": "2026-12-22T21:10:27Z"
          },
          {
            "id": "harness-files",
            "name": "Move the published-file helpers and the problem reader",
            "state": "done",
            "finished": "2026-12-22T21:11:32Z"
          },
          {
            "id": "harness-metadata",
            "name": "Read Kotlin metadata versions",
            "state": "done",
            "finished": "2026-12-22T21:16:36Z"
          },
          {
            "id": "harness-settings",
            "name": "Add the settings parameter",
            "state": "done",
            "finished": "2026-12-22T21:16:43Z"
          }
        ],
        "started": "2026-12-22T21:09:30Z",
        "finished": "2026-12-22T21:17:03Z",
        "report": "The harness now holds the catalog reader, the published-file helpers and the configuration-cache problem reader as public API, reads the Kotlin metadata version of a jar's classes and takes statements for the settings' dependencyResolutionManagement; its tests pass. build-catalog's TestSetsGatingTest fails: with the catalog reader's deterministic test moved out, the module still declares a deterministic set that has no test."
      },
      {
        "id": "module",
        "name": "The module and its wiring",
        "state": "done",
        "rows": [
          "module"
        ],
        "brief": "The module `acceptance-tests` is included, declares its three sets, reaches the four modules' test repositories and is listed in the root settings test.",
        "kind": "work",
        "steps": [
          {
            "id": "module-script",
            "name": "Write the build script",
            "state": "done",
            "finished": "2026-12-22T21:17:51Z"
          },
          {
            "id": "module-include",
            "name": "Include the module",
            "state": "done",
            "finished": "2026-12-22T21:17:58Z"
          },
          {
            "id": "module-gating",
            "name": "Write its gating tests and the includes' list",
            "state": "done",
            "finished": "2026-12-22T21:18:52Z"
          }
        ],
        "started": "2026-12-22T21:17:03Z",
        "finished": "2026-12-22T21:19:01Z",
        "report": "The module acceptance-tests is included first in the root settings, applies the Kotlin/JVM, test-set and nested-build conventions, declares the gating, end-to-end and nonfunctional sets, and its two nested-build sets publish the four framework-line modules to their test repositories first; a dry run with isolated projects on configures that wiring. Its gating tests and the root settings test pass."
      },
      {
        "id": "own-files",
        "name": "The framework's own files",
        "state": "done",
        "rows": [
          "framework-files"
        ],
        "brief": "The tests read the four modules' published files and check them.",
        "kind": "work",
        "steps": [
          {
            "id": "own-files-fixture",
            "name": "Write the fixture",
            "state": "done",
            "finished": "2026-12-22T21:22:15Z"
          },
          {
            "id": "own-files-plugins",
            "name": "Check the plugin modules and the markers",
            "state": "done",
            "finished": "2026-12-22T21:22:21Z"
          },
          {
            "id": "own-files-catalog",
            "name": "Check the catalog",
            "state": "done",
            "finished": "2026-12-22T21:22:28Z"
          }
        ],
        "started": "2026-12-22T21:19:01Z",
        "finished": "2026-12-22T21:22:34Z",
        "report": "The tests read the four modules' test publications and pass: each plugin module publishes exactly its jar, sources jar, javadoc jar, POM and module metadata with checksums and no signature, its classes are Java 17 with Kotlin metadata 2.4.0, and its POM carries its dependencies and the entries Maven Central asks for; each marker is a POM of pom packaging depending on its implementation; the catalog is a toml with its POM and module metadata, holding the three plugins at the build's version and the five tools at the repository's versions."
      },
      {
        "id": "library",
        "name": "The library's acceptance",
        "state": "done",
        "rows": [
          "library-acceptance",
          "catalog-import",
          "publication-consumer",
          "module"
        ],
        "brief": "A library that applies the plugins by alias gets the conventions with its own settings, publishes signed and unsigned, and is resolved.",
        "kind": "work",
        "steps": [
          {
            "id": "library-sample",
            "name": "Write the sample",
            "state": "done",
            "finished": "2026-12-22T21:26:45Z"
          },
          {
            "id": "library-conventions",
            "name": "Show each convention",
            "state": "done",
            "finished": "2026-12-22T21:26:51Z"
          },
          {
            "id": "library-release",
            "name": "Publish, sign and resolve",
            "state": "done",
            "finished": "2026-12-22T21:28:59Z"
          },
          {
            "id": "library-checks",
            "name": "Show the checks and the release tag",
            "state": "done",
            "finished": "2026-12-22T21:29:05Z"
          }
        ],
        "started": "2026-12-22T21:22:34Z",
        "finished": "2026-12-22T21:29:23Z",
        "report": "A library that imports the published catalog and applies the JVM library and publishing plugins by alias, from the framework's test publication, gets every convention with its own settings: Java 17 classes with Kotlin metadata 2.4.0 in explicit API mode, an API dump without its marked declaration, detekt under its own configuration, its gating set, its own POM and API reference footer, three checks passing in check and the two umbrella checks skipped, then failing on a folder no project owns. Its snapshot publishes unsigned and its release signed with a throwaway key; the release tag passes in three forms and a wrong one fails while the configuration cache is reused; a snapshot dependency fails the release-metadata check; a consumer resolves the release. One nested Gradle daemon crashed with an access violation in a GC thread during the first run of the release test; the rerun passed."
      },
      {
        "id": "roots",
        "name": "Root scripts and the builds around them",
        "state": "done",
        "rows": [
          "multi-module-library",
          "plugin-versions",
          "library-acceptance"
        ],
        "brief": "The root scripts a library can and cannot have, the base plugin, two versions and a library's own convention are tested from the repositories.",
        "kind": "work",
        "steps": [
          {
            "id": "roots-scripts",
            "name": "The thirteen root cases",
            "state": "done",
            "finished": "2026-12-22T21:33:07Z"
          },
          {
            "id": "roots-base",
            "name": "The base plugin in two modules",
            "state": "done",
            "finished": "2026-12-22T21:35:00Z"
          },
          {
            "id": "roots-versions",
            "name": "Two framework versions",
            "state": "done",
            "finished": "2026-12-22T21:35:51Z"
          },
          {
            "id": "roots-convention",
            "name": "A library's own convention",
            "state": "done",
            "finished": "2026-12-22T21:36:53Z"
          }
        ],
        "started": "2026-12-22T21:29:23Z",
        "finished": "2026-12-22T21:36:59Z",
        "report": "With the framework taken from its test publication, the thirteen root scripts of a two-module library behave as the trial tables said: eight pass, Dokka alone fails with the publishing plugin's refusal, the publishing plugin, the base plugin or Kotlin 2.2.0 alone fails without either refusal, and a module in a build without a Kotlin plugin fails with the refusal of its kind and no missing class. The base plugin by alias in two modules passes check with and without its root lines, detekt reading the library's own file; a newer build-base made from the published files fails the JVM library plugin with a message naming both versions; and a library's own convention plugin, taking the publishing plugin's marker, sets the POM its module publishes. One nested Gradle daemon crashed with an access violation in a GC thread; the rerun passed."
      },
      {
        "id": "nonfunctional",
        "name": "The cache and isolated projects",
        "state": "done",
        "rows": [
          "cache-and-isolation",
          "module"
        ],
        "brief": "A published library builds with the configuration cache stored, reused and under isolated projects.",
        "kind": "work",
        "steps": [
          {
            "id": "nonfunctional-cache",
            "name": "The cache",
            "state": "done",
            "finished": "2026-12-22T21:38:17Z"
          },
          {
            "id": "nonfunctional-isolated",
            "name": "Isolated projects",
            "state": "done",
            "finished": "2026-12-22T21:38:23Z"
          }
        ],
        "started": "2026-12-22T21:36:59Z",
        "finished": "2026-12-22T21:38:30Z",
        "report": "A two-module library with both framework plugins and Dokka at its root, taken from the test publication, stores a configuration cache entry with no problem, reuses it, and publishes both modules to their own repositories under isolated projects with no problem."
      },
      {
        "id": "prose",
        "name": "The prose",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, `CONTRIBUTING.md` and the changelog describe the module and its sets.",
        "kind": "work",
        "steps": [
          {
            "id": "prose-readme",
            "name": "Write the README's Testing paragraph and its Building list",
            "state": "done",
            "finished": "2026-12-22T21:39:13Z"
          },
          {
            "id": "prose-contributing",
            "name": "Write CONTRIBUTING's rows and the module's section",
            "state": "done",
            "finished": "2026-12-22T21:39:39Z"
          },
          {
            "id": "prose-changelog",
            "name": "Write the changelog entry",
            "state": "done",
            "finished": "2026-12-22T21:39:49Z"
          }
        ],
        "started": "2026-12-22T21:38:30Z",
        "finished": "2026-12-22T21:39:55Z",
        "report": "The README's Testing section describes acceptance-tests, its sets, the publication its nested-build sets take the framework from, and what a file repository proves and what waits for the first release; its Building list names the module's gating tests. CONTRIBUTING gains the module's gating-test command, a section on the module and its wiring, the harness's moved readers and new parameter, and the acceptance-tests commit scope. The root CHANGELOG has one Added entry for the module and the harness's additions. The nested-build figures wait for the measurement."
      },
      {
        "id": "verification",
        "name": "The verification",
        "state": "done",
        "rows": [
          "job-time",
          "cache-and-isolation"
        ],
        "brief": "The repository builds with its tests green, the new sets pass from an empty TestKit home, the time and the home's size are measured, and both version lines are unchanged.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "./gradlew build",
            "state": "done",
            "finished": "2026-12-22T21:40:50Z"
          },
          {
            "id": "verify-logic",
            "name": "./gradlew :build-logic:check",
            "state": "done",
            "finished": "2026-12-22T21:41:02Z"
          },
          {
            "id": "verify-sets",
            "name": "The three nested-build sets from an empty TestKit home",
            "state": "done",
            "finished": "2026-12-22T22:00:12Z"
          },
          {
            "id": "verify-isolated",
            "name": "The module's two sets with isolated projects on",
            "state": "done",
            "finished": "2026-12-22T22:06:05Z"
          },
          {
            "id": "verify-versions",
            "name": "Both version lines",
            "state": "done",
            "finished": "2026-12-22T22:06:12Z"
          }
        ],
        "started": "2026-12-22T21:39:55Z",
        "finished": "2026-12-22T22:06:18Z",
        "report": "./gradlew build fails at :build-catalog:test alone: with its only deterministic test moved to the harness, build-catalog still declares the deterministic set, so TestSetsGatingTest finds no deterministic folder (18 tests, 1 failed); every other module builds. ./gradlew :build-logic:check passes. From an empty TestKit home in a copy without build folders, ./gradlew integrationTest e2eTest nonfunctionalTest --continue took 12 min 52 s and left build/testkit/home at 1.5 GB (1,563,362,462 bytes); three tests failed when a nested Gradle daemon or worker crashed with an access violation, and all three pass on a rerun. The README and CONTRIBUTING now say about thirteen minutes; the size stays about 1.5 GB. The module's e2e and nonfunctional sets pass with isolated projects on, and both version lines are still 1.0.0-SNAPSHOT.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [
      {
        "text": "The tests of the framework's own files and of two framework versions hold only at a snapshot version, and would fail on the first release's commit.",
        "raised": "reopen",
        "ref": "plan.md#53-the-frameworks-own-files",
        "shownOpen": "2026-12-22T20:54:19Z",
        "resolved": "2026-12-22T20:55:09Z"
      },
      {
        "text": "The plan's non-goals do not name the module's move onto the latest release, which the board's Row built-by-release leaves for later.",
        "raised": "reopen",
        "ref": "plan.md#4-non-goals",
        "shownOpen": "2026-12-22T20:59:57Z",
        "resolved": "2026-12-22T21:00:13Z"
      },
      {
        "text": "Moving the catalog reader's deterministic test out of build-catalog leaves that module declaring a deterministic set with no test in it: its deterministicTest task finds no matching test and its TestSetsGatingTest still expects a deterministic folder. The plan keeps build-catalog's build script unchanged, so how the module's sets follow the move is left open.",
        "raised": "step-complete",
        "ref": "plan.md section 6.8",
        "shownOpen": "2026-12-22T21:17:03Z",
        "resolved": "2026-12-22T22:18:35Z"
      },
      {
        "text": "build-catalog still declares the deterministic test set after its only deterministic test moved to the harness, so its TestSetsGatingTest fails and ./gradlew build is red.",
        "raised": "implementation-stage verification",
        "shownOpen": "2026-12-22T22:06:18Z",
        "resolved": "2026-12-22T22:18:35Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-23T02:57:34Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-22T19:23:08Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-22T19:23:08Z",
          "ended": "2026-12-22T19:23:20Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-22T19:23:08Z"
          },
          "detail": "A new unpublished module of tests over the published files; one system, no published API.",
          "interview": [
            {
              "text": "Which of the test cases that earlier units' notes name for this work are built here?",
              "options": [
                "All of them",
                "Only what the issue and section 6.9 of the design list"
              ],
              "answer": "All of them: every test case the earlier units' notes name for this work is built here.",
              "asked": "2026-12-22T19:23:20Z",
              "answered": "2026-12-22T19:25:00Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-22T19:25:00Z",
          "ended": "2026-12-22T19:48:36Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-22T19:25:00Z"
          },
          "detail": "Every test case the earlier units' notes name for this work is built here.",
          "interview": [
            {
              "text": "Which of the test cases that earlier units' notes name for this work are built here?",
              "options": [
                "All of them",
                "Only what the issue and section 6.9 of the design list"
              ],
              "answer": "All of them: every test case the earlier units' notes name for this work is built here.",
              "asked": "2026-12-22T19:23:20Z",
              "answered": "2026-12-22T19:25:00Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-22T19:48:36Z",
          "ended": "2026-12-22T21:09:00Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-22T21:02:43Z"
          },
          "detail": "The consequences record no published artifact, the harness's moved and added members with their importers, 30 more nested builds in the plugin-test job and the split a 15-minute job takes before the merge, every case the landed units assigned with where it is met, and a dated note due on the architecture's section 6.9.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-22T19:48:36Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-22T19:48:36Z",
                "finished": "2026-12-22T19:52:54Z",
                "report": "The acceptance tests' slice holds against the code as built, its scope, seams and stability tier unchanged: the catalog publishes no jar, a test publication is unsigned at every version, and the plugin-test job takes about ten and a half minutes on a hosted runner before this work."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-22T19:52:54Z",
                "finished": "2026-12-22T20:13:53Z",
                "report": "The draft plans the module acceptance-tests with 25 nested builds in eight workspaces, the checks of the framework's own published files, the catalog reader and three file helpers moved into the harness, and the split of the plugin-test job written out for a hosted time of 15 minutes or more."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-22T20:13:53Z",
                    "finished": "2026-12-22T20:49:23Z",
                    "report": "The check corrected the plan against the code as built: the root-script test now covers every root script of the two plugins' trial builds in thirteen cases, the base-plugin test is a library of two modules, the umbrella, release-tag and cache builds follow the checks as built, the POM assertion leaves the scope of build-base to #34, and the hosted job's time is read before the merge rather than in a stage, so the plan holds 30 nested builds with nothing left for a decision.",
                    "result": "accepted"
                  },
                  {
                    "started": "2026-12-22T20:54:19Z",
                    "finished": "2026-12-22T20:55:09Z",
                    "report": "The second check made every test read the build's version, so the files' test expects a version folder's maven-metadata.xml only at a snapshot and the two-versions test makes a build-base one patch above the build's, and the plan holds at the first release's version too.",
                    "result": "accepted",
                    "reopened": "Writing the consequences showed that the test of the framework's own files and the test of two framework versions hold only while the build's version is a snapshot, so the plan is corrected to hold at any version, the first release's included."
                  }
                ],
                "started": "2026-12-22T20:59:57Z",
                "reopened": "The board's Row for building the module by the latest release has no non-goal in the plan to rest on, so the check runs again to add it.",
                "finished": "2026-12-22T21:00:13Z",
                "report": "The check added the non-goal that leaves the module's move onto the latest release to #23, so every Row of the board rests on a section of the plan.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-22T20:49:23Z",
                    "finished": "2026-12-22T20:54:19Z"
                  },
                  {
                    "started": "2026-12-22T20:55:09Z",
                    "finished": "2026-12-22T20:59:57Z",
                    "report": "The consequences record no published artifact, the harness's moved and added members with their importers, 30 more nested builds in the plugin-test job, the split that a 15-minute job takes before the merge, and every case the landed units assigned, each mapped to where it is met."
                  }
                ],
                "started": "2026-12-22T21:00:13Z",
                "finished": "2026-12-22T21:02:43Z",
                "report": "The consequences record no published artifact, the harness's moved and added members with their importers, 30 more nested builds in the plugin-test job and the split a 15-minute job takes before the merge, every case the landed units assigned with where it is met, and a dated note due on the architecture's section 6.9."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-22T21:02:43Z",
                "finished": "2026-12-22T21:09:00Z",
                "report": "The plan was accepted with no open decision: a new unpublished module tests the framework from its published files."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-22T21:09:00Z",
          "ended": "2026-12-22T21:09:30Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-22T21:09:00Z"
          },
          "detail": "The plan was accepted with no open decision: a new unpublished module tests the framework from its published files.",
          "branch": "feat/issue-12-acceptance-tests"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-22T21:09:30Z",
          "ended": "2026-12-22T22:07:06Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T22:06:18Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "./gradlew build fails at :build-catalog:test alone: with its only deterministic test moved to the harness, build-catalog still declares the deterministic set, so TestSetsGatingTest finds no deterministic folder (18 tests, 1 failed); every other module builds. ./gradlew :build-logic:check passes. From an empty TestKit home in a copy without build folders, ./gradlew integrationTest e2eTest nonfunctionalTest --continue took 12 min 52 s and left build/testkit/home at 1.5 GB (1,563,362,462 bytes); three tests failed when a nested Gradle daemon or worker crashed with an access violation, and all three pass on a rerun. The README and CONTRIBUTING now say about thirteen minutes; the size stays about 1.5 GB. The module's e2e and nonfunctional sets pass with isolated projects on, and both version lines are still 1.0.0-SNAPSHOT.",
          "open": [
            {
              "text": "Moving the catalog reader's deterministic test out of build-catalog leaves that module declaring a deterministic set with no test in it: its deterministicTest task finds no matching test and its TestSetsGatingTest still expects a deterministic folder. The plan keeps build-catalog's build script unchanged, so how the module's sets follow the move is left open.",
              "raised": "step-complete",
              "ref": "plan.md section 6.8",
              "shownOpen": "2026-12-22T21:17:03Z"
            },
            {
              "text": "build-catalog still declares the deterministic test set after its only deterministic test moved to the harness, so its TestSetsGatingTest fails and ./gradlew build is red.",
              "raised": "implementation-stage verification",
              "shownOpen": "2026-12-22T22:06:18Z"
            }
          ],
          "stages": [
            {
              "id": "harness",
              "name": "The harness's moves and additions",
              "state": "done",
              "rows": [
                "harness-support"
              ],
              "brief": "The harness holds the catalog reader, the published-file helpers, a Kotlin metadata reader and a settings parameter, tested there.",
              "kind": "work",
              "steps": [
                {
                  "id": "harness-toml",
                  "name": "Move the catalog reader",
                  "state": "done",
                  "finished": "2026-12-22T21:10:27Z"
                },
                {
                  "id": "harness-files",
                  "name": "Move the published-file helpers and the problem reader",
                  "state": "done",
                  "finished": "2026-12-22T21:11:32Z"
                },
                {
                  "id": "harness-metadata",
                  "name": "Read Kotlin metadata versions",
                  "state": "done",
                  "finished": "2026-12-22T21:16:36Z"
                },
                {
                  "id": "harness-settings",
                  "name": "Add the settings parameter",
                  "state": "done",
                  "finished": "2026-12-22T21:16:43Z"
                }
              ],
              "started": "2026-12-22T21:09:30Z",
              "finished": "2026-12-22T21:17:03Z",
              "report": "The harness now holds the catalog reader, the published-file helpers and the configuration-cache problem reader as public API, reads the Kotlin metadata version of a jar's classes and takes statements for the settings' dependencyResolutionManagement; its tests pass. build-catalog's TestSetsGatingTest fails: with the catalog reader's deterministic test moved out, the module still declares a deterministic set that has no test."
            },
            {
              "id": "module",
              "name": "The module and its wiring",
              "state": "done",
              "rows": [
                "module"
              ],
              "brief": "The module `acceptance-tests` is included, declares its three sets, reaches the four modules' test repositories and is listed in the root settings test.",
              "kind": "work",
              "steps": [
                {
                  "id": "module-script",
                  "name": "Write the build script",
                  "state": "done",
                  "finished": "2026-12-22T21:17:51Z"
                },
                {
                  "id": "module-include",
                  "name": "Include the module",
                  "state": "done",
                  "finished": "2026-12-22T21:17:58Z"
                },
                {
                  "id": "module-gating",
                  "name": "Write its gating tests and the includes' list",
                  "state": "done",
                  "finished": "2026-12-22T21:18:52Z"
                }
              ],
              "started": "2026-12-22T21:17:03Z",
              "finished": "2026-12-22T21:19:01Z",
              "report": "The module acceptance-tests is included first in the root settings, applies the Kotlin/JVM, test-set and nested-build conventions, declares the gating, end-to-end and nonfunctional sets, and its two nested-build sets publish the four framework-line modules to their test repositories first; a dry run with isolated projects on configures that wiring. Its gating tests and the root settings test pass."
            },
            {
              "id": "own-files",
              "name": "The framework's own files",
              "state": "done",
              "rows": [
                "framework-files"
              ],
              "brief": "The tests read the four modules' published files and check them.",
              "kind": "work",
              "steps": [
                {
                  "id": "own-files-fixture",
                  "name": "Write the fixture",
                  "state": "done",
                  "finished": "2026-12-22T21:22:15Z"
                },
                {
                  "id": "own-files-plugins",
                  "name": "Check the plugin modules and the markers",
                  "state": "done",
                  "finished": "2026-12-22T21:22:21Z"
                },
                {
                  "id": "own-files-catalog",
                  "name": "Check the catalog",
                  "state": "done",
                  "finished": "2026-12-22T21:22:28Z"
                }
              ],
              "started": "2026-12-22T21:19:01Z",
              "finished": "2026-12-22T21:22:34Z",
              "report": "The tests read the four modules' test publications and pass: each plugin module publishes exactly its jar, sources jar, javadoc jar, POM and module metadata with checksums and no signature, its classes are Java 17 with Kotlin metadata 2.4.0, and its POM carries its dependencies and the entries Maven Central asks for; each marker is a POM of pom packaging depending on its implementation; the catalog is a toml with its POM and module metadata, holding the three plugins at the build's version and the five tools at the repository's versions."
            },
            {
              "id": "library",
              "name": "The library's acceptance",
              "state": "done",
              "rows": [
                "library-acceptance",
                "catalog-import",
                "publication-consumer",
                "module"
              ],
              "brief": "A library that applies the plugins by alias gets the conventions with its own settings, publishes signed and unsigned, and is resolved.",
              "kind": "work",
              "steps": [
                {
                  "id": "library-sample",
                  "name": "Write the sample",
                  "state": "done",
                  "finished": "2026-12-22T21:26:45Z"
                },
                {
                  "id": "library-conventions",
                  "name": "Show each convention",
                  "state": "done",
                  "finished": "2026-12-22T21:26:51Z"
                },
                {
                  "id": "library-release",
                  "name": "Publish, sign and resolve",
                  "state": "done",
                  "finished": "2026-12-22T21:28:59Z"
                },
                {
                  "id": "library-checks",
                  "name": "Show the checks and the release tag",
                  "state": "done",
                  "finished": "2026-12-22T21:29:05Z"
                }
              ],
              "started": "2026-12-22T21:22:34Z",
              "finished": "2026-12-22T21:29:23Z",
              "report": "A library that imports the published catalog and applies the JVM library and publishing plugins by alias, from the framework's test publication, gets every convention with its own settings: Java 17 classes with Kotlin metadata 2.4.0 in explicit API mode, an API dump without its marked declaration, detekt under its own configuration, its gating set, its own POM and API reference footer, three checks passing in check and the two umbrella checks skipped, then failing on a folder no project owns. Its snapshot publishes unsigned and its release signed with a throwaway key; the release tag passes in three forms and a wrong one fails while the configuration cache is reused; a snapshot dependency fails the release-metadata check; a consumer resolves the release. One nested Gradle daemon crashed with an access violation in a GC thread during the first run of the release test; the rerun passed."
            },
            {
              "id": "roots",
              "name": "Root scripts and the builds around them",
              "state": "done",
              "rows": [
                "multi-module-library",
                "plugin-versions",
                "library-acceptance"
              ],
              "brief": "The root scripts a library can and cannot have, the base plugin, two versions and a library's own convention are tested from the repositories.",
              "kind": "work",
              "steps": [
                {
                  "id": "roots-scripts",
                  "name": "The thirteen root cases",
                  "state": "done",
                  "finished": "2026-12-22T21:33:07Z"
                },
                {
                  "id": "roots-base",
                  "name": "The base plugin in two modules",
                  "state": "done",
                  "finished": "2026-12-22T21:35:00Z"
                },
                {
                  "id": "roots-versions",
                  "name": "Two framework versions",
                  "state": "done",
                  "finished": "2026-12-22T21:35:51Z"
                },
                {
                  "id": "roots-convention",
                  "name": "A library's own convention",
                  "state": "done",
                  "finished": "2026-12-22T21:36:53Z"
                }
              ],
              "started": "2026-12-22T21:29:23Z",
              "finished": "2026-12-22T21:36:59Z",
              "report": "With the framework taken from its test publication, the thirteen root scripts of a two-module library behave as the trial tables said: eight pass, Dokka alone fails with the publishing plugin's refusal, the publishing plugin, the base plugin or Kotlin 2.2.0 alone fails without either refusal, and a module in a build without a Kotlin plugin fails with the refusal of its kind and no missing class. The base plugin by alias in two modules passes check with and without its root lines, detekt reading the library's own file; a newer build-base made from the published files fails the JVM library plugin with a message naming both versions; and a library's own convention plugin, taking the publishing plugin's marker, sets the POM its module publishes. One nested Gradle daemon crashed with an access violation in a GC thread; the rerun passed."
            },
            {
              "id": "nonfunctional",
              "name": "The cache and isolated projects",
              "state": "done",
              "rows": [
                "cache-and-isolation",
                "module"
              ],
              "brief": "A published library builds with the configuration cache stored, reused and under isolated projects.",
              "kind": "work",
              "steps": [
                {
                  "id": "nonfunctional-cache",
                  "name": "The cache",
                  "state": "done",
                  "finished": "2026-12-22T21:38:17Z"
                },
                {
                  "id": "nonfunctional-isolated",
                  "name": "Isolated projects",
                  "state": "done",
                  "finished": "2026-12-22T21:38:23Z"
                }
              ],
              "started": "2026-12-22T21:36:59Z",
              "finished": "2026-12-22T21:38:30Z",
              "report": "A two-module library with both framework plugins and Dokka at its root, taken from the test publication, stores a configuration cache entry with no problem, reuses it, and publishes both modules to their own repositories under isolated projects with no problem."
            },
            {
              "id": "prose",
              "name": "The prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, `CONTRIBUTING.md` and the changelog describe the module and its sets.",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-readme",
                  "name": "Write the README's Testing paragraph and its Building list",
                  "state": "done",
                  "finished": "2026-12-22T21:39:13Z"
                },
                {
                  "id": "prose-contributing",
                  "name": "Write CONTRIBUTING's rows and the module's section",
                  "state": "done",
                  "finished": "2026-12-22T21:39:39Z"
                },
                {
                  "id": "prose-changelog",
                  "name": "Write the changelog entry",
                  "state": "done",
                  "finished": "2026-12-22T21:39:49Z"
                }
              ],
              "started": "2026-12-22T21:38:30Z",
              "finished": "2026-12-22T21:39:55Z",
              "report": "The README's Testing section describes acceptance-tests, its sets, the publication its nested-build sets take the framework from, and what a file repository proves and what waits for the first release; its Building list names the module's gating tests. CONTRIBUTING gains the module's gating-test command, a section on the module and its wiring, the harness's moved readers and new parameter, and the acceptance-tests commit scope. The root CHANGELOG has one Added entry for the module and the harness's additions. The nested-build figures wait for the measurement."
            },
            {
              "id": "verification",
              "name": "The verification",
              "state": "done",
              "rows": [
                "job-time",
                "cache-and-isolation"
              ],
              "brief": "The repository builds with its tests green, the new sets pass from an empty TestKit home, the time and the home's size are measured, and both version lines are unchanged.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "./gradlew build",
                  "state": "done",
                  "finished": "2026-12-22T21:40:50Z"
                },
                {
                  "id": "verify-logic",
                  "name": "./gradlew :build-logic:check",
                  "state": "done",
                  "finished": "2026-12-22T21:41:02Z"
                },
                {
                  "id": "verify-sets",
                  "name": "The three nested-build sets from an empty TestKit home",
                  "state": "done",
                  "finished": "2026-12-22T22:00:12Z"
                },
                {
                  "id": "verify-isolated",
                  "name": "The module's two sets with isolated projects on",
                  "state": "done",
                  "finished": "2026-12-22T22:06:05Z"
                },
                {
                  "id": "verify-versions",
                  "name": "Both version lines",
                  "state": "done",
                  "finished": "2026-12-22T22:06:12Z"
                }
              ],
              "started": "2026-12-22T21:39:55Z",
              "finished": "2026-12-22T22:06:18Z",
              "report": "./gradlew build fails at :build-catalog:test alone: with its only deterministic test moved to the harness, build-catalog still declares the deterministic set, so TestSetsGatingTest finds no deterministic folder (18 tests, 1 failed); every other module builds. ./gradlew :build-logic:check passes. From an empty TestKit home in a copy without build folders, ./gradlew integrationTest e2eTest nonfunctionalTest --continue took 12 min 52 s and left build/testkit/home at 1.5 GB (1,563,362,462 bytes); three tests failed when a nested Gradle daemon or worker crashed with an access violation, and all three pass on a rerun. The README and CONTRIBUTING now say about thirteen minutes; the size stays about 1.5 GB. The module's e2e and nonfunctional sets pass with isolated projects on, and both version lines are still 1.0.0-SNAPSHOT.",
              "result": "failed"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "The plan moves the catalog module's only deterministic test into the harness but leaves the module declaring a deterministic set, so one of its gating tests fails. How is the gap closed?",
              "options": [
                "Revise the plan to settle it, then finish the build",
                "Leave the branch as it stands"
              ],
              "answer": null,
              "asked": "2026-12-22T22:07:06Z",
              "answered": "2026-12-22T22:09:00Z"
            }
          ]
        },
        {
          "since": "2026-12-22T22:09:00Z",
          "ended": "2026-12-22T22:19:00Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T22:18:35Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "With the catalog module declaring its gating set alone, its check and ./gradlew build pass.",
          "stages": [
            {
              "id": "harness",
              "name": "The harness's moves and additions",
              "state": "done",
              "rows": [
                "harness-support"
              ],
              "brief": "The harness holds the catalog reader, the published-file helpers, a Kotlin metadata reader and a settings parameter, tested there.",
              "kind": "work",
              "steps": [
                {
                  "id": "harness-toml",
                  "name": "Move the catalog reader",
                  "state": "done",
                  "finished": "2026-12-22T21:10:27Z"
                },
                {
                  "id": "harness-files",
                  "name": "Move the published-file helpers and the problem reader",
                  "state": "done",
                  "finished": "2026-12-22T21:11:32Z"
                },
                {
                  "id": "harness-metadata",
                  "name": "Read Kotlin metadata versions",
                  "state": "done",
                  "finished": "2026-12-22T21:16:36Z"
                },
                {
                  "id": "harness-settings",
                  "name": "Add the settings parameter",
                  "state": "done",
                  "finished": "2026-12-22T21:16:43Z"
                }
              ],
              "started": "2026-12-22T21:09:30Z",
              "finished": "2026-12-22T21:17:03Z",
              "report": "The harness now holds the catalog reader, the published-file helpers and the configuration-cache problem reader as public API, reads the Kotlin metadata version of a jar's classes and takes statements for the settings' dependencyResolutionManagement; its tests pass. build-catalog's TestSetsGatingTest fails: with the catalog reader's deterministic test moved out, the module still declares a deterministic set that has no test."
            },
            {
              "id": "module",
              "name": "The module and its wiring",
              "state": "done",
              "rows": [
                "module"
              ],
              "brief": "The module `acceptance-tests` is included, declares its three sets, reaches the four modules' test repositories and is listed in the root settings test.",
              "kind": "work",
              "steps": [
                {
                  "id": "module-script",
                  "name": "Write the build script",
                  "state": "done",
                  "finished": "2026-12-22T21:17:51Z"
                },
                {
                  "id": "module-include",
                  "name": "Include the module",
                  "state": "done",
                  "finished": "2026-12-22T21:17:58Z"
                },
                {
                  "id": "module-gating",
                  "name": "Write its gating tests and the includes' list",
                  "state": "done",
                  "finished": "2026-12-22T21:18:52Z"
                }
              ],
              "started": "2026-12-22T21:17:03Z",
              "finished": "2026-12-22T21:19:01Z",
              "report": "The module acceptance-tests is included first in the root settings, applies the Kotlin/JVM, test-set and nested-build conventions, declares the gating, end-to-end and nonfunctional sets, and its two nested-build sets publish the four framework-line modules to their test repositories first; a dry run with isolated projects on configures that wiring. Its gating tests and the root settings test pass."
            },
            {
              "id": "own-files",
              "name": "The framework's own files",
              "state": "done",
              "rows": [
                "framework-files"
              ],
              "brief": "The tests read the four modules' published files and check them.",
              "kind": "work",
              "steps": [
                {
                  "id": "own-files-fixture",
                  "name": "Write the fixture",
                  "state": "done",
                  "finished": "2026-12-22T21:22:15Z"
                },
                {
                  "id": "own-files-plugins",
                  "name": "Check the plugin modules and the markers",
                  "state": "done",
                  "finished": "2026-12-22T21:22:21Z"
                },
                {
                  "id": "own-files-catalog",
                  "name": "Check the catalog",
                  "state": "done",
                  "finished": "2026-12-22T21:22:28Z"
                }
              ],
              "started": "2026-12-22T21:19:01Z",
              "finished": "2026-12-22T21:22:34Z",
              "report": "The tests read the four modules' test publications and pass: each plugin module publishes exactly its jar, sources jar, javadoc jar, POM and module metadata with checksums and no signature, its classes are Java 17 with Kotlin metadata 2.4.0, and its POM carries its dependencies and the entries Maven Central asks for; each marker is a POM of pom packaging depending on its implementation; the catalog is a toml with its POM and module metadata, holding the three plugins at the build's version and the five tools at the repository's versions."
            },
            {
              "id": "library",
              "name": "The library's acceptance",
              "state": "done",
              "rows": [
                "library-acceptance",
                "catalog-import",
                "publication-consumer",
                "module"
              ],
              "brief": "A library that applies the plugins by alias gets the conventions with its own settings, publishes signed and unsigned, and is resolved.",
              "kind": "work",
              "steps": [
                {
                  "id": "library-sample",
                  "name": "Write the sample",
                  "state": "done",
                  "finished": "2026-12-22T21:26:45Z"
                },
                {
                  "id": "library-conventions",
                  "name": "Show each convention",
                  "state": "done",
                  "finished": "2026-12-22T21:26:51Z"
                },
                {
                  "id": "library-release",
                  "name": "Publish, sign and resolve",
                  "state": "done",
                  "finished": "2026-12-22T21:28:59Z"
                },
                {
                  "id": "library-checks",
                  "name": "Show the checks and the release tag",
                  "state": "done",
                  "finished": "2026-12-22T21:29:05Z"
                }
              ],
              "started": "2026-12-22T21:22:34Z",
              "finished": "2026-12-22T21:29:23Z",
              "report": "A library that imports the published catalog and applies the JVM library and publishing plugins by alias, from the framework's test publication, gets every convention with its own settings: Java 17 classes with Kotlin metadata 2.4.0 in explicit API mode, an API dump without its marked declaration, detekt under its own configuration, its gating set, its own POM and API reference footer, three checks passing in check and the two umbrella checks skipped, then failing on a folder no project owns. Its snapshot publishes unsigned and its release signed with a throwaway key; the release tag passes in three forms and a wrong one fails while the configuration cache is reused; a snapshot dependency fails the release-metadata check; a consumer resolves the release. One nested Gradle daemon crashed with an access violation in a GC thread during the first run of the release test; the rerun passed."
            },
            {
              "id": "roots",
              "name": "Root scripts and the builds around them",
              "state": "done",
              "rows": [
                "multi-module-library",
                "plugin-versions",
                "library-acceptance"
              ],
              "brief": "The root scripts a library can and cannot have, the base plugin, two versions and a library's own convention are tested from the repositories.",
              "kind": "work",
              "steps": [
                {
                  "id": "roots-scripts",
                  "name": "The thirteen root cases",
                  "state": "done",
                  "finished": "2026-12-22T21:33:07Z"
                },
                {
                  "id": "roots-base",
                  "name": "The base plugin in two modules",
                  "state": "done",
                  "finished": "2026-12-22T21:35:00Z"
                },
                {
                  "id": "roots-versions",
                  "name": "Two framework versions",
                  "state": "done",
                  "finished": "2026-12-22T21:35:51Z"
                },
                {
                  "id": "roots-convention",
                  "name": "A library's own convention",
                  "state": "done",
                  "finished": "2026-12-22T21:36:53Z"
                }
              ],
              "started": "2026-12-22T21:29:23Z",
              "finished": "2026-12-22T21:36:59Z",
              "report": "With the framework taken from its test publication, the thirteen root scripts of a two-module library behave as the trial tables said: eight pass, Dokka alone fails with the publishing plugin's refusal, the publishing plugin, the base plugin or Kotlin 2.2.0 alone fails without either refusal, and a module in a build without a Kotlin plugin fails with the refusal of its kind and no missing class. The base plugin by alias in two modules passes check with and without its root lines, detekt reading the library's own file; a newer build-base made from the published files fails the JVM library plugin with a message naming both versions; and a library's own convention plugin, taking the publishing plugin's marker, sets the POM its module publishes. One nested Gradle daemon crashed with an access violation in a GC thread; the rerun passed."
            },
            {
              "id": "nonfunctional",
              "name": "The cache and isolated projects",
              "state": "done",
              "rows": [
                "cache-and-isolation",
                "module"
              ],
              "brief": "A published library builds with the configuration cache stored, reused and under isolated projects.",
              "kind": "work",
              "steps": [
                {
                  "id": "nonfunctional-cache",
                  "name": "The cache",
                  "state": "done",
                  "finished": "2026-12-22T21:38:17Z"
                },
                {
                  "id": "nonfunctional-isolated",
                  "name": "Isolated projects",
                  "state": "done",
                  "finished": "2026-12-22T21:38:23Z"
                }
              ],
              "started": "2026-12-22T21:36:59Z",
              "finished": "2026-12-22T21:38:30Z",
              "report": "A two-module library with both framework plugins and Dokka at its root, taken from the test publication, stores a configuration cache entry with no problem, reuses it, and publishes both modules to their own repositories under isolated projects with no problem."
            },
            {
              "id": "prose",
              "name": "The prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, `CONTRIBUTING.md` and the changelog describe the module and its sets.",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-readme",
                  "name": "Write the README's Testing paragraph and its Building list",
                  "state": "done",
                  "finished": "2026-12-22T21:39:13Z"
                },
                {
                  "id": "prose-contributing",
                  "name": "Write CONTRIBUTING's rows and the module's section",
                  "state": "done",
                  "finished": "2026-12-22T21:39:39Z"
                },
                {
                  "id": "prose-changelog",
                  "name": "Write the changelog entry",
                  "state": "done",
                  "finished": "2026-12-22T21:39:49Z"
                }
              ],
              "started": "2026-12-22T21:38:30Z",
              "finished": "2026-12-22T21:39:55Z",
              "report": "The README's Testing section describes acceptance-tests, its sets, the publication its nested-build sets take the framework from, and what a file repository proves and what waits for the first release; its Building list names the module's gating tests. CONTRIBUTING gains the module's gating-test command, a section on the module and its wiring, the harness's moved readers and new parameter, and the acceptance-tests commit scope. The root CHANGELOG has one Added entry for the module and the harness's additions. The nested-build figures wait for the measurement."
            },
            {
              "id": "verification",
              "name": "The verification",
              "state": "done",
              "rows": [
                "job-time",
                "cache-and-isolation"
              ],
              "brief": "The repository builds with its tests green, the new sets pass from an empty TestKit home, the time and the home's size are measured, and both version lines are unchanged.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "./gradlew build",
                  "state": "done",
                  "finished": "2026-12-22T21:40:50Z"
                },
                {
                  "id": "verify-logic",
                  "name": "./gradlew :build-logic:check",
                  "state": "done",
                  "finished": "2026-12-22T21:41:02Z"
                },
                {
                  "id": "verify-sets",
                  "name": "The three nested-build sets from an empty TestKit home",
                  "state": "done",
                  "finished": "2026-12-22T22:00:12Z"
                },
                {
                  "id": "verify-isolated",
                  "name": "The module's two sets with isolated projects on",
                  "state": "done",
                  "finished": "2026-12-22T22:06:05Z"
                },
                {
                  "id": "verify-versions",
                  "name": "Both version lines",
                  "state": "done",
                  "finished": "2026-12-22T22:06:12Z"
                }
              ],
              "started": "2026-12-22T21:39:55Z",
              "finished": "2026-12-22T22:06:18Z",
              "report": "./gradlew build fails at :build-catalog:test alone: with its only deterministic test moved to the harness, build-catalog still declares the deterministic set, so TestSetsGatingTest finds no deterministic folder (18 tests, 1 failed); every other module builds. ./gradlew :build-logic:check passes. From an empty TestKit home in a copy without build folders, ./gradlew integrationTest e2eTest nonfunctionalTest --continue took 12 min 52 s and left build/testkit/home at 1.5 GB (1,563,362,462 bytes); three tests failed when a nested Gradle daemon or worker crashed with an access violation, and all three pass on a rerun. The README and CONTRIBUTING now say about thirteen minutes; the size stays about 1.5 GB. The module's e2e and nonfunctional sets pass with isolated projects on, and both version lines are still 1.0.0-SNAPSHOT.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-22T22:19:00Z",
          "ended": "2026-12-22T22:43:30Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T22:19:00Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T22:43:30Z",
              "findings": {
                "test": 12,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 10
              },
              "route": "remediation",
              "note": "Changes requested: 14 findings, 12 on the tests and 2 on the code (4 minor, 10 other). They touch six Rows: the module `acceptance-tests`, the harness's readers and its settings parameter, a JVM library with both plugins, the catalog imported by its coordinates, a library of several modules and the framework's own published files. Every test the review ran passed in the end, 1110 of 1110 in 176 classes, before the Correction; three classes each failed once when a JVM crashed in the first run, and passed when run again."
            }
          ]
        },
        {
          "since": "2026-12-22T22:57:46Z",
          "ended": "2026-12-22T23:22:40Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T22:57:46Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T23:22:40Z",
              "findings": {
                "test": 0,
                "code": 4
              },
              "severity": {
                "minor": 1,
                "other": 3
              },
              "route": "remediation",
              "note": "Changes requested: 4 findings, all on the code (1 minor, 3 other), and none on the tests. They touch three Rows: the module `acceptance-tests`, a JVM library with both plugins, and the harness's readers and its settings parameter. Every test the review ran passed, 1125 of 1125 in 176 classes, in one run."
            }
          ]
        },
        {
          "since": "2026-12-22T23:42:30Z",
          "ended": "2026-12-23T00:23:30Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T23:42:30Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "approved",
              "date": "2026-12-23",
              "at": "2026-12-23T00:23:30Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "note": "Approved with no findings. Every test the review ran passed, 1127 of 1127 in 176 classes, in one run."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-22T22:43:30Z",
          "ended": "2026-12-22T22:57:46Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T22:56:56Z",
            "note": "fixes"
          },
          "detail": "The acceptance tests now show each of the library's settings at work. Without its own detekt file the library fails detekt on its violation; a gating class outside its package is not run; its style sheet is in the rendered reference; its barred module fails the logging-backend check, and a pin at another version fails the release-metadata check. The plugin modules' module metadata is held to its API and runtime dependencies and its sources variant, and their javadoc jars to Dokka's own files. The catalog's five tools are written out alias by alias. Every passing root case runs its tasks again and its aggregate pages are read at once, and each failing root case shows that its root script ran. The convention's footer is read from a rendered reference. The harness's gating test checks the metadata reader, the settings statements and the repository-file helpers; the module's gating test checks the inputs, the system properties and the module list; and the class-file reader is tested on every element kind, interfaces, absent versions, unknown tags and kinds, non-zip files and its logs. ./gradlew build passes, and so do the changed e2e classes and the harness's tests; one nested daemon crash with an access violation passed on its rerun.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-22T22:56:56Z",
                "report": "The acceptance tests now show each of the library's settings at work. Without its own detekt file the library fails detekt on its violation; a gating class outside its package is not run; its style sheet is in the rendered reference; its barred module fails the logging-backend check, and a pin at another version fails the release-metadata check. The plugin modules' module metadata is held to its API and runtime dependencies and its sources variant, and their javadoc jars to Dokka's own files. The catalog's five tools are written out alias by alias. Every passing root case runs its tasks again and its aggregate pages are read at once, and each failing root case shows that its root script ran. The convention's footer is read from a rendered reference. The harness's gating test checks the metadata reader, the settings statements and the repository-file helpers; the module's gating test checks the inputs, the system properties and the module list; and the class-file reader is tested on every element kind, interfaces, absent versions, unknown tags and kinds, non-zip files and its logs. ./gradlew build passes, and so do the changed e2e classes and the harness's tests; one nested daemon crash with an access violation passed on its rerun."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-22T22:56:56Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T22:43:30Z",
              "findings": {
                "test": 12,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 10
              },
              "route": "remediation",
              "note": "Changes requested: 14 findings, 12 on the tests and 2 on the code (4 minor, 10 other). They touch six Rows: the module `acceptance-tests`, the harness's readers and its settings parameter, a JVM library with both plugins, the catalog imported by its coordinates, a library of several modules and the framework's own published files. Every test the review ran passed in the end, 1110 of 1110 in 176 classes, before the Correction; three classes each failed once when a JVM crashed in the first run, and passed when run again."
            }
          ]
        },
        {
          "since": "2026-12-22T23:22:40Z",
          "ended": "2026-12-22T23:42:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T23:41:09Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Correction of Quality Review 2: Quality Review 3.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-22T23:23:00Z",
                "finished": "2026-12-22T23:41:09Z"
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-22T23:41:09Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T23:22:40Z",
              "findings": {
                "test": 0,
                "code": 4
              },
              "severity": {
                "minor": 1,
                "other": 3
              },
              "route": "remediation",
              "note": "Changes requested: 4 findings, all on the code (1 minor, 3 other), and none on the tests. They touch three Rows: the module `acceptance-tests`, a JVM library with both plugins, and the harness's readers and its settings parameter. Every test the review ran passed, 1125 of 1125 in 176 classes, in one run."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-23T00:23:30Z",
          "ended": "2026-12-23T02:43:49Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-23T02:41:54Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-23T00:23:40Z",
                "finished": "2026-12-23T00:43:40Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-23T00:43:40Z",
                "finished": "2026-12-23T01:01:55Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-23T01:01:55Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-23T01:01:55Z",
                "finished": "2026-12-23T01:41:42Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-23T01:41:42Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-23T01:41:42Z",
                "finished": "2026-12-23T02:40:42Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-23T02:40:42Z",
                "finished": "2026-12-23T02:41:54Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-23T02:43:49Z",
          "ended": "2026-12-23T02:54:02Z",
          "endedBy": "landed",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-23T02:43:49Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-23T02:54:02Z",
          "ended": "2026-12-23T02:57:34Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-23T02:54:02Z"
          },
          "detail": "Landed in PR #52."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T22:43:30Z",
        "findings": {
          "test": 12,
          "code": 2
        },
        "severity": {
          "minor": 4,
          "other": 10
        },
        "route": "remediation",
        "note": "Changes requested: 14 findings, 12 on the tests and 2 on the code (4 minor, 10 other). They touch six Rows: the module `acceptance-tests`, the harness's readers and its settings parameter, a JVM library with both plugins, the catalog imported by its coordinates, a library of several modules and the framework's own published files. Every test the review ran passed in the end, 1110 of 1110 in 176 classes, before the Correction; three classes each failed once when a JVM crashed in the first run, and passed when run again."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T23:22:40Z",
        "findings": {
          "test": 0,
          "code": 4
        },
        "severity": {
          "minor": 1,
          "other": 3
        },
        "route": "remediation",
        "note": "Changes requested: 4 findings, all on the code (1 minor, 3 other), and none on the tests. They touch three Rows: the module `acceptance-tests`, a JVM library with both plugins, and the harness's readers and its settings parameter. Every test the review ran passed, 1125 of 1125 in 176 classes, in one run."
      },
      {
        "pass": 3,
        "verdict": "approved",
        "date": "2026-12-23",
        "at": "2026-12-23T00:23:30Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "note": "Approved with no findings. Every test the review ran passed, 1127 of 1127 in 176 classes, in one run."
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
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-22T19:23:20Z",
        "ended": "2026-12-22T19:25:00Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-12-22T22:07:06Z",
        "ended": "2026-12-22T22:09:00Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "implementation",
        "text": "The plan moves the catalog module's only deterministic test into the harness but leaves the module declaring a deterministic set, so one of its gating tests fails. How is the gap closed?",
        "options": [
          "Revise the plan to settle it, then finish the build",
          "Leave the branch as it stands"
        ],
        "answer": null,
        "asked": "2026-12-22T22:07:06Z",
        "answered": "2026-12-22T22:09:00Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-23T00:23:40Z",
          "finished": "2026-12-23T00:43:40Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-23T00:43:40Z",
          "finished": "2026-12-23T01:01:55Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-23T01:01:55Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-23T01:01:55Z",
          "finished": "2026-12-23T01:41:42Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-23T01:41:42Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-23T01:41:42Z",
          "finished": "2026-12-23T02:40:42Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-23T02:40:42Z",
          "finished": "2026-12-23T02:41:54Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-22",
      "ref": "../research/README.md#testing-the-plugins",
      "note": "The parent's research on testing the plugins and its design of the acceptance tests, checked against the code at the baseline: no project of the build is `acceptance-tests`, no test takes the framework's plugins from a file repository, and the cases the landed units left to this one have no test yet."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit tenth in the landing order, after the JVM library plugin, the published-output checks, the version catalog and the test harness, with the module of its section 6.9, assumptions A9 and A11 of its section 3, and the alternatives its section 10 weighed."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-22",
      "ref": "plan.md",
      "note": "A plan in seven stages and a verification: the harness's moves and additions, the module and its wiring, the framework's own files, the library's acceptance, the root scripts, the cache and isolated projects, and the documents. Every test case the landed units left to this one is built, with thirty nested builds in all. Before it was accepted, its tests were made to hold at a release version as at a snapshot, and the module's move onto the latest release was named among its non-goals. No version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-23",
      "ref": "PR #52",
      "note": "merged as 07b4680"
    }
  ],
  "trail": [
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Which of the test cases named by earlier units are built here)"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The acceptance tests' slice holds against the code as built, its scope, seams and stability tier unchanged: the catalog publishes no jar, a test publication is unsigned at every version, and the plugin-test job takes about ten and a half minutes on a hosted runner before this work."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft plans the module acceptance-tests with 25 nested builds in eight workspaces, the checks of the framework's own published files, the catalog reader and three file helpers moved into the harness, and the split of the plugin-test job written out for a hosted time of 15 minutes or more."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check corrected the plan against the code as built: the root-script test now covers every root script of the two plugins' trial builds in thirteen cases, the base-plugin test is a library of two modules, the umbrella, release-tag and cache builds follow the checks as built, the POM assertion leaves the scope of build-base to #34, and the hosted job's time is read before the merge rather than in a stage, so the plan holds 30 nested builds with nothing left for a decision."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage reopened: check/accept, round 2 · write consequences: done"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write consequences, round 2 · check/accept: accepted — The second check made every test read the build's version, so the files' test expects a version folder's maven-metadata.xml only at a snapshot and the two-versions test makes a build-base one patch above the build's, and the plan holds at the first release's version too."
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: The tests of the framework's own files and of two framework versions hold only at a snapshot version, and would fail on the first release's commit.",
      "ref": "plan.md#53-the-frameworks-own-files"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage reopened: check/accept, round 3 · write consequences: done — The consequences record no published artifact, the harness's moved and added members with their importers, 30 more nested builds in the plugin-test job, the split that a 15-minute job takes before the merge, and every case the landed units assigned, each mapped to where it is met."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write consequences, round 3 · check/accept: accepted — The check added the non-goal that leaves the module's move onto the latest release to #23, so every Row of the board rests on a section of the plan."
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: The plan's non-goals do not name the module's move onto the latest release, which the board's Row built-by-release leaves for later.",
      "ref": "plan.md#4-non-goals"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record no published artifact, the harness's moved and added members with their importers, 30 more nested builds in the plugin-test job and the split a 15-minute job takes before the merge, every case the landed units assigned with where it is met, and a dated note due on the architecture's section 6.9."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Branch `feat/issue-12-acceptance-tests` cut; implementation starts at harness"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "harness done; module current: The module and its wiring"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "module done; own-files current: The framework's own files"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "own-files done; library current: The library's acceptance"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "library done; roots current: Root scripts and the builds around them"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "roots done; nonfunctional current: The cache and isolated projects"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "nonfunctional done; prose current: The prose"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "prose done; verification current: The verification"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at implementation: waiting on you (How to close a gap in the plan that leaves one build-catalog test failing)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: Moving the catalog reader's deterministic test out of build-catalog leaves that module declaring a deterministic set with no test in it: its deterministicTest task finds no matching test and its TestSetsGatingTest still expects a deterministic folder. The plan keeps build-catalog's build script unchanged, so how the module's sets follow the move is left open.",
      "ref": "plan.md section 6.8"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: build-catalog still declares the deterministic test set after its only deterministic test moved to the harness, so its TestSetsGatingTest fails and ./gradlew build is red."
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: changes requested, 14 findings (4 minor, 10 other; 12 test, 2 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction: fixes"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: changes requested, 4 findings (1 minor, 3 other; 4 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 2: Fixes for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Quality Review 3: approved"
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
      "label": "Document: Reconcile plan current"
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
      "label": "Landed in PR #52, merge 07b4680",
      "ref": "PR #52"
    }
  ],
  "rows": [
    {
      "id": "module",
      "group": "Code",
      "name": "The module `acceptance-tests`",
      "system": "acceptance-tests",
      "where": "acceptance-tests/, settings.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "No module tests the framework from its published files. The build's seven projects leave `acceptance-tests` out, and every nested-build test of a plugin takes the plugin from its own module's class path.",
        "evidence": [
          "`settings.gradle.kts:24-30` — the build's seven projects, `acceptance-tests` not among them",
          "`build-base/build.gradle.kts:65`, `build-jvm-library/build.gradle.kts:58`, `build-publishing/build.gradle.kts:62` — the plugin modules' test sets, none of them end-to-end or nonfunctional",
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt:61` — the harness's published plugin source, ready for this module",
          "#1's `architecture.md:317-318` — the conventions the framework ships are not what builds the framework"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "published-files",
          "name": "An unpublished module over the file-repository publication of every module of the framework line",
          "verdict": "accepted",
          "summary": "The end-to-end and nonfunctional sets, with files in a repository as the only tie to the plugin modules, never a project dependency.",
          "why": "Everything about being a consumer can be tested only against published artifacts.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        },
        {
          "id": "included-build",
          "name": "The plugin modules in an included build, so modules of this repository apply the framework's plugins",
          "verdict": "declined",
          "why": "The catalog and the markers are kinds of module the plugins do not support, a markers release would be built by unreleased plugin code, and a release could not name the plugin modules from the root build.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module `acceptance-tests` holds the organization's gating, end-to-end and nonfunctional sets, each with at least one test.",
            "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
              "heading": "5.1 The module and what reaches its tests",
              "paragraph": "`acceptance-tests` is a Kotlin/JVM module that is never published and is not a member of the Dokka aggregate, so it applies no publication convention. Its test sources are the organization's three sets, `gating`, `e2e` and `nonfunctional`; it declares exactly those, because a declared set without a test fails its task (`isFailOnNoMatchingTests = true`), and each set has at least one test.",
              "hash": "d9bf243a05e6"
            }
          },
          {
            "text": "The root settings include the module.",
            "ref": "plan.md#62-settingsgradlekts",
            "excerpt": {
              "ref": "plan.md#62-settingsgradlekts",
              "heading": "6.2 `settings.gradle.kts`",
              "paragraph": "`include(\"acceptance-tests\")` as the first include line, before `build-base`, in alphabetical order, with the comment above the list unchanged.",
              "hash": "498a3b8e1dc9"
            }
          },
          {
            "text": "The module is never published, so it applies no publication convention.",
            "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
              "heading": "5.1 The module and what reaches its tests",
              "paragraph": "`acceptance-tests` is a Kotlin/JVM module that is never published and is not a member of the Dokka aggregate, so it applies no publication convention. Its test sources are the organization's three sets, `gating`, `e2e` and `nonfunctional`; it declares exactly those, because a declared set without a test fails its task (`isFailOnNoMatchingTests = true`), and each set has at least one test.",
              "hash": "d9bf243a05e6"
            }
          },
          {
            "text": "The module is not a member of the Dokka aggregate.",
            "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
              "heading": "5.1 The module and what reaches its tests",
              "paragraph": "`acceptance-tests` is a Kotlin/JVM module that is never published and is not a member of the Dokka aggregate, so it applies no publication convention. Its test sources are the organization's three sets, `gating`, `e2e` and `nonfunctional`; it declares exactly those, because a declared set without a test fails its task (`isFailOnNoMatchingTests = true`), and each set has at least one test.",
              "hash": "d9bf243a05e6"
            }
          },
          {
            "text": "Its end-to-end and nonfunctional sets depend by task path on the four framework-line modules' publication to their `test` repositories, whose folders are the sets' inputs.",
            "ref": "plan.md#61-acceptance-testsbuildgradlekts",
            "excerpt": {
              "ref": "plan.md#61-acceptance-testsbuildgradlekts",
              "heading": "6.1 `acceptance-tests/build.gradle.kts`",
              "paragraph": "New. Applies, in this order, `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`; compiles its tests at Kotlin API version 2.4, `jvmTarget` 17 with `-Xjdk-release=17`, and Java 17, as `test-harness/build.gradle.kts` does (Gradle's own Kotlin standard library 2.4.0 is on a TestKit test's class path beside the module's). Declares `testSets { declare(TestSet.GATING, TestSet.E2E, TestSet.NONFUNCTIONAL) }` after the kind's plugin, since `buildframework.test-sets` refuses a declaration before it. It depends on …",
              "hash": "749d163e0f9a"
            }
          },
          {
            "text": "Every nested build takes the framework's plugins and catalog from those file repositories, never from an injected class path.",
            "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
              "heading": "5.1 The module and what reaches its tests",
              "paragraph": "`acceptance-tests` is a Kotlin/JVM module that is never published and is not a member of the Dokka aggregate, so it applies no publication convention. Its test sources are the organization's three sets, `gating`, `e2e` and `nonfunctional`; it declares exactly those, because a declared set without a test fails its task (`isFailOnNoMatchingTests = true`), and each set has at least one test.",
              "hash": "d9bf243a05e6"
            }
          },
          {
            "text": "No test hard-codes the framework's version: each reads the build's version from a system property.",
            "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
              "heading": "5.1 The module and what reaches its tests",
              "paragraph": "`acceptance-tests` is a Kotlin/JVM module that is never published and is not a member of the Dokka aggregate, so it applies no publication convention. Its test sources are the organization's three sets, `gating`, `e2e` and `nonfunctional`; it declares exactly those, because a declared set without a test fails its task (`isFailOnNoMatchingTests = true`), and each set has at least one test.",
              "hash": "d9bf243a05e6"
            }
          }
        ],
        "defense": "The module is the framework's first consumer. Its nested-build sets start only after the four modules have published to their `test` repositories, and they read nothing else of those modules, so a test sees what a library would. It declares three sets and no more, because a declared set with no test fails its task.",
        "steps": [
          {
            "id": "module-script",
            "what": "Write the build script: the three conventions in their order, the three sets, the harness as the one dependency, and the two nested-build sets tied to the four modules' publications.",
            "files": [
              "acceptance-tests/build.gradle.kts"
            ],
            "check": "`AcceptanceModuleGatingTest` passes, and a first run configures with isolated projects on",
            "link": "plan.md#61-acceptance-testsbuildgradlekts"
          },
          {
            "id": "module-include",
            "what": "Include the module first in the root settings.",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "`RootBuildFilesGatingTest` passes with the new include",
            "link": "plan.md#62-settingsgradlekts"
          },
          {
            "id": "module-gating",
            "what": "Write the module's gating tests and add it to the expected list of includes.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "`./gradlew :acceptance-tests:gatingTest` passes",
            "link": "plan.md#63-acceptance-testssrctestkotlincomspartanlabstesting"
          },
          {
            "id": "module-repositories",
            "what": "Write the support file that names the four file repositories and the plugin source over them.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/AcceptanceRepositories.kt"
            ],
            "check": "the first nested build resolves the plugins from the four folders",
            "link": "plan.md#51-the-module-and-what-reaches-its-tests"
          }
        ],
        "tests": [
          "gating — `TestSetsGatingTest`, new: the set folders equal the sets the script declares",
          "gating — `AcceptanceModuleGatingTest`, new: the conventions in order, no publication convention, both nested-build sets tied to the four publications, the module included",
          "gating — `RootBuildFilesGatingTest`, changed: the list of includes gains the module"
        ],
        "risks": [
          "The dependency on other projects' tasks by path has to configure under isolated projects; if it does not, the wiring moves to the root build script.",
          "A snapshot cached in the shared TestKit home could hide a republication; the first rerun settles it."
        ],
        "source": "plan.md §5.1, §6.1–§6.3",
        "link": "plan.md#51-the-module-and-what-reaches-its-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "`gatingTest` and `test` also take the root `settings.gradle.kts` as an input, where the plan names only the module's own script and the set folders.",
            "why": "`AcceptanceModuleGatingTest` reads the root settings for the module's include, so a change to the includes has to rerun it.",
            "when": "Stage 2, the module and its wiring",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#61-acceptance-testsbuildgradlekts"
          }
        ],
        "statements": [
          {
            "text": "Wrote the module with the organization's gating, end-to-end and nonfunctional sets: two gating classes, nine end-to-end classes and one nonfunctional class.",
            "state": "as-planned"
          },
          {
            "text": "Included `acceptance-tests` first in the root settings. Its gating test reads them for the include, so `gatingTest` and `test` also take `settings.gradle.kts` as an input.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Applied only the Kotlin/JVM, test-set and nested-build conventions; a gating test asserts these three in order and no publication convention.",
            "state": "as-planned"
          },
          {
            "text": "Left the module out of the Dokka aggregate.",
            "state": "as-planned"
          },
          {
            "text": "Tied `e2eTest` and `nonfunctionalTest` by task path to the four framework modules' publication to their `test` repositories, and made each of the four folders an input of both.",
            "state": "as-planned"
          },
          {
            "text": "Ran every nested build with the framework taken from file repositories and no injected class path.",
            "state": "as-planned"
          },
          {
            "text": "Passed the build's version to both sets as the system property `buildframework.acceptance.version`, from which the tests and the sample libraries take the framework's version.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "harness-support",
      "group": "Code",
      "name": "The harness's readers and its settings parameter",
      "system": "test-harness",
      "where": "test-harness/, build-catalog/src/test/",
      "gap": {
        "kind": "missing",
        "summary": "The harness lacks what the acceptance tests read with. The catalog reader and the published-file helpers are `internal` to the tests of two modules, nothing reads a class's Kotlin metadata version, and a sample's settings text cannot import a catalog.",
        "evidence": [
          "`build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/CatalogToml.kt:17` — the catalog reader, `internal` to that module's tests",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/PublishedFiles.kt:21-45` — the three published-file helpers, `internal` to the harness's own tests",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/BuildOutput.kt:9` — the reader of configuration-cache problems, `internal` there too",
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/JarClasses.kt:32` — a jar's class-file versions are read, its Kotlin metadata versions are not",
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt:171-197` — the settings text takes statements for `pluginManagement` and none for `dependencyResolutionManagement`"
        ],
        "source": "plan.md §5.2",
        "link": "plan.md#52-support-code-and-what-moves-into-the-harness"
      },
      "options": [
        {
          "id": "harness-main",
          "name": "The helpers moved into the harness's main sources, with one reader and one parameter added",
          "verdict": "accepted",
          "summary": "All become public API of the unpublished harness, tested there; the modules that used them import them.",
          "why": "Two modules need the same readers, and the new parameter has a default, so no existing sample changes.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-support-code-and-what-moves-into-the-harness"
        },
        {
          "id": "settings-text-per-test",
          "name": "A test that writes its own settings text",
          "verdict": "declined",
          "why": "It would repeat the harness's generator of repository statements, which differs for each plugin source.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-support-code-and-what-moves-into-the-harness"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CatalogToml` moves from `build-catalog`'s tests into the harness's main sources, public and otherwise unchanged.",
            "ref": "plan.md#52-support-code-and-what-moves-into-the-harness",
            "excerpt": {
              "ref": "plan.md#52-support-code-and-what-moves-into-the-harness",
              "heading": "5.2 Support code, and what moves into the harness",
              "paragraph": "The acceptance tests need five things the harness's main sources lack or hold `internal` in its test sources. All five become public API of the unpublished harness, tested there, and the modules that use them import them:",
              "hash": "139745e1f1bd"
            }
          },
          {
            "text": "The three published-file helpers and the reader of configuration-cache problems move from the harness's tests into its main sources.",
            "ref": "plan.md#52-support-code-and-what-moves-into-the-harness",
            "excerpt": {
              "ref": "plan.md#52-support-code-and-what-moves-into-the-harness",
              "heading": "5.2 Support code, and what moves into the harness",
              "paragraph": "The acceptance tests need five things the harness's main sources lack or hold `internal` in its test sources. All five become public API of the unpublished harness, tested there, and the modules that use them import them:",
              "hash": "139745e1f1bd"
            }
          },
          {
            "text": "`JarClasses.kotlinMetadataVersions` reads the Kotlin metadata version of each class that carries one, with no new dependency.",
            "ref": "plan.md#64-test-harness-main",
            "excerpt": {
              "ref": "plan.md#64-test-harness-main",
              "heading": "6.4 `test-harness` (main)",
              "paragraph": "All new members are `public`, carry KDoc with `@param`, `@return` and `@throws`, and log with `kotlin-logging` at `debug` on success and `warn` with the cause on a failure, as `JarClasses.majors` does.",
              "hash": "8cec684b75d7"
            }
          },
          {
            "text": "`SampleProject`'s settings and its two factories gain the parameter `dependencyResolutionStatements`, whose default leaves every existing sample's text as it is.",
            "ref": "plan.md#64-test-harness-main",
            "excerpt": {
              "ref": "plan.md#64-test-harness-main",
              "heading": "6.4 `test-harness` (main)",
              "paragraph": "All new members are `public`, carry KDoc with `@param`, `@return` and `@throws`, and log with `kotlin-logging` at `debug` on success and `warn` with the cause on a failure, as `JarClasses.majors` does.",
              "hash": "8cec684b75d7"
            }
          },
          {
            "text": "The moved helpers' tests move with them, and the nested-build tests that use the helpers change their imports and nothing else.",
            "ref": "plan.md#65-test-harness-tests",
            "excerpt": {
              "ref": "plan.md#65-test-harness-tests",
              "heading": "6.5 `test-harness` (tests)",
              "paragraph": "",
              "hash": "9d0fb78e4cb6"
            }
          },
          {
            "text": "`FrameworkPlugins.IDS` and `PublishedCatalog` stay in `build-catalog`, since no other module uses them.",
            "ref": "plan.md#52-support-code-and-what-moves-into-the-harness",
            "excerpt": {
              "ref": "plan.md#52-support-code-and-what-moves-into-the-harness",
              "heading": "5.2 Support code, and what moves into the harness",
              "paragraph": "The acceptance tests need five things the harness's main sources lack or hold `internal` in its test sources. All five become public API of the unpublished harness, tested there, and the modules that use them import them:",
              "hash": "139745e1f1bd"
            }
          }
        ],
        "defense": "The acceptance tests need five things that the harness lacks or keeps to its own tests. Moving them once leaves no second copy, and the harness is unpublished, so its new public members reach no library. This lands first, because the module imports from it.",
        "steps": [
          {
            "id": "harness-toml",
            "what": "Move the catalog reader and its test into the harness, and point `build-catalog`'s tests at it.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/CatalogToml.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/CatalogTomlDeterministicTest.kt",
              "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/PublishedCatalog.kt"
            ],
            "check": "`./gradlew :test-harness:test :build-catalog:test` passes",
            "link": "plan.md#68-build-catalog"
          },
          {
            "id": "harness-files",
            "what": "Move the published-file helpers and the problem reader into main, with their tests.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PublishedFiles.kt",
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/BuildOutput.kt"
            ],
            "check": "the seven nested-build tests that import them compile",
            "link": "plan.md#65-test-harness-tests"
          },
          {
            "id": "harness-metadata",
            "what": "Add the reader of Kotlin metadata versions.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/JarClasses.kt"
            ],
            "check": "`JarClassesComponentTest` reads the version from a class compiled in the test",
            "link": "plan.md#64-test-harness-main"
          },
          {
            "id": "harness-settings",
            "what": "Add the settings parameter and pass it through both factories.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt"
            ],
            "check": "`SampleProjectDeterministicTest` shows that an empty list gives the text as before",
            "link": "plan.md#64-test-harness-main"
          }
        ],
        "tests": [
          "deterministic — `CatalogTomlDeterministicTest`, `PublishedFilesDeterministicTest` and `BuildOutputDeterministicTest`, moved with their subjects",
          "deterministic — `SampleProjectDeterministicTest`, changed: the new parameter's statements stand last in their block, once each",
          "component — `JarClassesComponentTest`, changed: an annotated class, an unannotated one, an entry that is no class file, a missing file",
          "component — `PublishedFilesComponentTest`, moved",
          "gating — `BuildSupportGatingTest`, changed: a check each for the catalog reader and the problem reader"
        ],
        "risks": [
          "The nested-build tests whose imports change are only compiled at this stage; they first run in the verification."
        ],
        "source": "plan.md §5.2, §6.4, §6.5, §6.8",
        "link": "plan.md#52-support-code-and-what-moves-into-the-harness"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "Moved `CatalogToml` from `build-catalog`'s tests into the harness's main sources, in the package `com.spartanlabs.testing.support.build`; its members became public and nothing else of it changed.",
            "state": "as-planned"
          },
          {
            "text": "Moved `moduleDirectory`, `fileNames` and `withoutChecksums` into `PublishedFiles.kt` and `configurationCacheProblems` into `BuildOutput.kt`, both in the harness's main sources and public.",
            "state": "as-planned"
          },
          {
            "text": "Wrote `JarClasses.kotlinMetadataVersions`, which reads the elements of `mv` from each class file's constant pool and annotations with the JDK alone, and leaves out a class without them. A malformed UTF-8 constant is one more failure that names the entry. Its KDoc has no `@throws` tag, and its test covers the reader further than the plan lists: interfaces, a class with no `mv`, every kind of annotation element, more failures and the log events.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Added `dependencyResolutionStatements` as the last parameter of `SampleProject.settings`, `singleProject` and `multiProject`, written last inside `dependencyResolutionManagement`; an empty list, the default, gives the settings text as before.",
            "state": "as-planned"
          },
          {
            "text": "Moved the four test classes of the moved helpers with them, their cases unchanged, and changed only the imports of the seven nested-build tests. The move took the only deterministic test of `build-catalog`, so its build script now declares the gating set alone, and its `TestSetsGatingTest` expects the one folder `gating`.",
            "state": "as-planned"
          },
          {
            "text": "Left `FrameworkPlugins.IDS` and `PublishedCatalog` in `build-catalog`'s tests; `PublishedCatalog` imports the catalog reader from the harness.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `JarClasses.kotlinMetadataVersions` has no `@throws` tag, where the plan gives every new member one.",
            "why": "Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so the KDoc names the failures under `@return`.",
            "when": "Stage 1, the harness's moves and additions",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#64-test-harness-main"
          },
          {
            "what": "`JarClassesComponentTest` covers the metadata reader further than the plan lists: an interface, a class with the annotation and no `mv`, class files built byte by byte, a truncated entry, a constant-pool tag and an element kind the reader does not know, a file that is not a zip, and the log events.",
            "why": "The cases show the reader skipping constants that take two slots and annotation elements of every other kind, and each malformed class file failing with its entry named.",
            "when": "Stage 1, the harness's moves and additions, and the Correction of Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#65-test-harness-tests"
          },
          {
            "what": "`JarClasses.kotlinMetadataVersions` also fails, naming the entry, on a malformed UTF-8 constant, where the plan names a wrong magic number, an unknown constant-pool tag and a truncated entry. `JarClassesComponentTest` has a case for it.",
            "why": "The JDK reports such a constant with an `IOException`, which the reader's contract keeps for a jar that is missing or is not a zip.",
            "when": "Correction of Quality Review 2",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#64-test-harness-main"
          },
          {
            "what": "`BuildSupportGatingTest` gains five checks, where the plan lists two: also the settings' dependency-resolution statements, the Kotlin metadata version of a class, and a module's version directory with its file names.",
            "why": "The class holds one check of each part of the harness, and the harness gains five parts, not two.",
            "when": "By the Correction of Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#65-test-harness-tests"
          }
        ]
      }
    },
    {
      "id": "library-acceptance",
      "group": "Tests",
      "name": "A JVM library with both plugins, by catalog alias",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "The second acceptance criterion of #1 is not under test. No test builds a library that applies the JVM library and publishing plugins together from a repository, with its own settings, and shows that it gets every convention.",
        "evidence": [
          "#1's `architecture.md:84` — the criterion: a JVM library that applies both plugins gets KotlinBottools' conventions with its own settings",
          "#1's `architecture.md:590-591` — the acceptance itself, by catalog alias",
          "`8-publishing-plugin/consequences.md:178-183` — a library with both plugins and its three required values, and one whose own convention sets the blocks, tried by hand",
          "`9-published-output-checks/consequences.md:120-124` — the published-output checks running in a library that takes the plugin from a repository, and Groovy's JSON visible to it there"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "sample-library",
          "name": "A sample library built from the published files, with its own settings",
          "verdict": "accepted",
          "summary": "It applies both plugins by catalog alias and is checked for every required convention.",
          "why": "It is the issue's second acceptance criterion as a test.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        },
        {
          "id": "injected-class-path",
          "name": "The plugins from the injected class path, as the plugin modules' own tests take them",
          "verdict": "declined",
          "why": "It puts every plugin in one class loader for the whole build, so it cannot show what a library meets when it resolves them.",
          "source": "../research/README.md, Testing the plugins",
          "link": "../research/README.md#testing-the-plugins"
        },
        {
          "id": "printed-lines",
          "name": "The library's effective settings read from the build's printed lines",
          "verdict": "declined",
          "why": "A script's printed lines can be lost on a first build, so a probe task writes them to a file.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A single-module library applies the JVM library and publishing plugins by catalog alias, each setting it gives differing from the default.",
            "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
            "excerpt": {
              "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
              "heading": "5.4 The library that applies the framework by alias",
              "paragraph": "`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements` parameter:",
              "hash": "1b693bd7f058"
            }
          },
          {
            "text": "Each convention is shown to take the library's own value: the Java floor, the Kotlin versions, explicit API mode, the opt-in marker and the API check, layered detekt, the named test sets, the POM, the API reference and the five checks.",
            "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
            "excerpt": {
              "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
              "heading": "5.4 The library that applies the framework by alias",
              "paragraph": "`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements` parameter:",
              "hash": "1b693bd7f058"
            }
          },
          {
            "text": "Every piece of that evidence is read from a file or a task outcome, never from a printed line.",
            "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
            "excerpt": {
              "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
              "heading": "5.4 The library that applies the framework by alias",
              "paragraph": "`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements` parameter:",
              "hash": "1b693bd7f058"
            }
          },
          {
            "text": "The two umbrella checks are skipped while their setting is off.",
            "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
            "excerpt": {
              "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
              "heading": "5.4 The library that applies the framework by alias",
              "paragraph": "`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements` parameter:",
              "hash": "1b693bd7f058"
            }
          },
          {
            "text": "With the setting on, each umbrella check fails with its own line on a folder no project of the library owns.",
            "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
            "excerpt": {
              "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
              "heading": "5.4 The library that applies the framework by alias",
              "paragraph": "`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements` parameter:",
              "hash": "1b693bd7f058"
            }
          },
          {
            "text": "A library's own convention plugin, whose one dependency is the publishing plugin's marker, sets the publishing blocks, and its module's POM carries the convention's values.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          }
        ],
        "defense": "One library whose settings differ from the defaults shows that each convention took the library's value and did not merely run. Three builds carry the assertions, so its class path is resolved and compiled once. A second, small case covers a library that sets the publishing blocks from a convention plugin of its own.",
        "steps": [
          {
            "id": "library-sample",
            "what": "Write the sample library: its settings, script, sources, detekt file, probe task, and the folder no project owns.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/LibrarySample.kt"
            ],
            "check": "the sample's first build writes its API dump",
            "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
          },
          {
            "id": "library-conventions",
            "what": "Show each convention with the library's own setting.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt"
            ],
            "check": "each row of the plan's table has its evidence in a file or a task outcome",
            "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
          },
          {
            "id": "library-checks",
            "what": "Show the two umbrella checks skipped while off, and failing on the folder no project owns while on.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt"
            ],
            "check": "the third build fails with each check's own line",
            "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
          },
          {
            "id": "roots-convention",
            "what": "Build a library whose own convention plugin sets the publishing blocks.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt"
            ],
            "check": "the module's POM carries the convention's values",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          }
        ],
        "tests": [
          "e2e — `LibraryConventionsEndToEndTest`, new: three nested builds, every convention with the library's own setting",
          "e2e — `LibraryConventionEndToEndTest`, new: one nested build, a convention plugin over the publishing plugin's marker"
        ],
        "risks": [
          "A convention that takes the JVM library plugin's marker alone fails today (#34), so that case is left out until the fix.",
          "The strict pin and the page that holds the footer are assumptions the first build settles.",
          "A test that finds a defect in the framework stops its stage and is reported; no plugin changes to make it pass."
        ],
        "source": "plan.md §5.4, §5.7",
        "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Wrote the sample library, one module that applies the JVM library and publishing plugins by catalog alias with settings of its own. It has three more than planned: a gating class in another package, a dependency on its own barred module and a strict pin whose version a Gradle property can change.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Showed each convention taking the library's value: Java 17 classes, Kotlin 2.4, explicit API mode, an API dump without the marked declaration, detekt under the library's own file, its gating set, its POM, its API reference's footer and style sheet, and the five checks. Detekt fails without that file, the gating set leaves out the class in the other package, and the barred module and another pin each fail their check.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Read that evidence from the jar, the module metadata, the API dump, the POM, the rendered page, the gating set's result files, a file the sample's own task writes, and task outcomes. Where a build is meant to fail, the test also reads the reason from the build's output.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Showed both umbrella checks skipped in the build where their setting is off.",
            "state": "as-planned"
          },
          {
            "text": "Showed both umbrella checks failing once the setting names the folder `core`, which no project owns, each with its own line in the build's output.",
            "state": "as-planned"
          },
          {
            "text": "Built a module with a convention plugin of the library's own, whose one dependency is the publishing plugin's marker, and asserted that the module's POM carries the description and the repository address the convention sets, and its rendered API reference the footer.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          }
        ],
        "changes": [
          {
            "what": "The sample library has three settings the plan's does not use, and `LibraryConventionsEndToEndTest` builds it four times, where the plan builds it three. The failing build also runs the logging-backend and release-metadata checks, and the fourth build runs detekt without the library's own file. The test also asserts the library's style sheet.",
            "why": "Each of the library's check settings now changes a check's outcome, the class in another package shows that the gating set runs its own package alone, and the fourth build shows that the framework's own detekt configuration is applied.",
            "when": "Correction of Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
          },
          {
            "what": "`LibraryConventionEndToEndTest` also renders the API reference, where the plan builds the POM alone; its module holds one documented declaration.",
            "why": "The convention also sets the reference's footer, which only a rendered page shows, and a reference has no page without a declaration.",
            "when": "Correction of Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          }
        ]
      }
    },
    {
      "id": "catalog-import",
      "group": "Tests",
      "name": "The catalog imported by its coordinates",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "Nothing imports the published catalog as a library does. Its module tests the file it generates, and no build yet resolves the three plugins through the catalog's aliases with Maven Central as the only other repository.",
        "evidence": [
          "`10-published-version-catalog/consequences.md:86-91` — the coordinates, the aliases and their accessors; the import is under test in this unit and nowhere else",
          "`build-catalog/build.gradle.kts:49` — the catalog module's sets, gating and deterministic: no nested build",
          "#1's `research/README.md:875-880` — the catalog import and resolution from Central alone can be tested only against published artifacts"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "import-by-coordinates",
          "name": "A library that imports the catalog by coordinates, with Maven Central as the only other repository",
          "verdict": "accepted",
          "summary": "`io.github.spartanlaboratories:build-catalog` at the build's version, its aliases used in the library's plugins block.",
          "why": "The catalog is a library's one pin, so its import is part of what a library relies on.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The library imports `io.github.spartanlaboratories:build-catalog` at the build's version by its coordinates.",
            "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
            "excerpt": {
              "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
              "heading": "5.4 The library that applies the framework by alias",
              "paragraph": "`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements` parameter:",
              "hash": "1b693bd7f058"
            }
          },
          {
            "text": "Its settings declare the four file repositories, exclusive for the framework's group, and Maven Central as the only other repository.",
            "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-what-reaches-its-tests",
              "heading": "5.1 The module and what reaches its tests",
              "paragraph": "`acceptance-tests` is a Kotlin/JVM module that is never published and is not a member of the Dokka aggregate, so it applies no publication convention. Its test sources are the organization's three sets, `gating`, `e2e` and `nonfunctional`; it declares exactly those, because a declared set without a test fails its task (`isFailOnNoMatchingTests = true`), and each set has at least one test.",
              "hash": "d9bf243a05e6"
            }
          },
          {
            "text": "Its plugins block applies the framework's plugins by the catalog's aliases.",
            "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
            "excerpt": {
              "ref": "plan.md#54-the-library-that-applies-the-framework-by-alias",
              "heading": "5.4 The library that applies the framework by alias",
              "paragraph": "`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements` parameter:",
              "hash": "1b693bd7f058"
            }
          }
        ],
        "defense": "The sample library takes the framework through the catalog and in no other way, so every build of it proves the import. The harness's new settings parameter carries the import into the sample's settings.",
        "steps": [
          {
            "id": "library-sample",
            "what": "Import the catalog as `spartan` in the sample's settings, and apply both plugins by its aliases.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/LibrarySample.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/AcceptanceRepositories.kt"
            ],
            "check": "the library's builds resolve both plugins through the aliases",
            "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
          }
        ],
        "tests": [
          "e2e — `LibraryConventionsEndToEndTest`, new: the library applies both plugins by alias"
        ],
        "risks": [
          "Maven Central's rate limit on nested builds (#46) can fail a resolution; that failure is the open issue's, not the catalog's."
        ],
        "source": "plan.md §5.1, §5.4",
        "link": "plan.md#54-the-library-that-applies-the-framework-by-alias"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "Imported `io.github.spartanlaboratories:build-catalog` as `spartan` in the sample's settings, by its coordinates and at the build's version, through the harness's new settings parameter.",
            "state": "as-planned"
          },
          {
            "text": "Declared the four modules' `test` repositories in the sample's settings, exclusive for the framework's group, and Maven Central. The settings also declare a repository in the workspace, exclusive for the group of the library's barred module, which serves nothing else.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Applied the JVM library and publishing plugins in the sample's plugins block as `spartan.plugins.build.jvm.library` and `spartan.plugins.build.publishing`; every build of the library resolved both through these aliases.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The library's settings declare one repository more than the plan's: a folder of the workspace, exclusive for the group of the library's barred module.",
            "why": "The library depends on that module in the build that shows its logging-backend check failing, and the test writes the module into the workspace.",
            "when": "Correction of Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#51-the-module-and-what-reaches-its-tests"
          }
        ]
      }
    },
    {
      "id": "multi-module-library",
      "group": "Tests",
      "name": "A library of several modules, with and without its root lines",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "The rule on a library's root script has no test. A library of several modules has to name the plugins at the root with `apply false`, and the builds that pass and the ones that fail were only tried by hand.",
        "evidence": [
          "`6-base-plugin/consequences.md:125-127` — the multi-module library with its root lines and without them, tried by hand",
          "`7-jvm-library-plugin/consequences.md:134-136` — a library of one module and one of two, with a line in the root script and without it",
          "`8-publishing-plugin/consequences.md:179-191` — the root scripts that pass and the ones that fail, and the root script that names Dokka alone, which alone reaches the plugin's own refusal",
          "#1's `architecture.md:592` — the root `apply false` lines, the Dokka aggregate, and the failing case"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "root-lines-and-failing-case",
          "name": "A multi-module library with its root lines and the Dokka aggregate, and the failing cases without them",
          "verdict": "accepted",
          "summary": "The root script that works, and the ones that do not, each with the message a library sees.",
          "why": "Class loaders differ between a root script and a module only when the plugins are resolved, which the injected class path hides.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Thirteen builds of a library of two modules, in one workspace, each with its own root script, pin which roots pass and which fail: eight pass and five fail.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "The root script with both framework plugins `apply false` and the Dokka aggregate passes, and the aggregate renders.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "A root script that names Dokka alone fails with the publishing plugin's own refusal.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "A root script that names the publishing plugin, the base plugin or the Kotlin plugin 2.2.0 alone is shown to fail, with no tool's own wording pinned.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "A `java-library` module that applies the publishing plugin, in a build with no Kotlin plugin, fails with the plugin's refusal and with no error of a missing class.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "No root script applies a framework plugin, so no case meets #37.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "The base plugin taken by alias passes `check` in a library of two modules, with its root lines and without them, detekt reading the library's own configuration.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          }
        ],
        "defense": "Which root scripts work was known only from trial builds. Thirteen cases over one workspace pin it, and where another tool's message is all a library sees, only the failure is asserted, so a clearer message later changes the table openly.",
        "steps": [
          {
            "id": "roots-scripts",
            "what": "Write the thirteen root cases, the root script rewritten for each.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt"
            ],
            "check": "cases a to h pass and i to m fail, as the plan's table says",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          },
          {
            "id": "roots-base",
            "what": "Run `check` on two modules with the base plugin alone, with root lines and without them.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/BasePluginEndToEndTest.kt"
            ],
            "check": "detekt passes in both modules by the library's own file",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          }
        ],
        "tests": [
          "e2e — `RootScriptsEndToEndTest`, new: thirteen nested builds in one workspace",
          "e2e — `BasePluginEndToEndTest`, new: two nested builds"
        ],
        "risks": [
          "The expected results come from the trial builds of two earlier units; a case the README states that turns out otherwise is a defect to report.",
          "An error of a missing class in the build with no Kotlin plugin is a defect, not a result to pin."
        ],
        "source": "plan.md §5.7",
        "link": "plan.md#57-root-scripts-and-the-builds-around-them"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "Built the library of two modules thirteen times in one workspace, the root script rewritten for each case: cases a to h pass and i to m fail. Each passing case runs with `--rerun-tasks`, and its tasks are asserted `SUCCESS` in both modules.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Showed the root script with both framework plugins `apply false` beside Dokka passing, with the root's `dokkaGeneratePublicationHtml` successful and the `index.html` of the aggregate and of each module written, read right after that build.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Showed the root script that names Dokka alone failing with the publishing plugin's own refusal, asserted by its full text, after the root script itself ran.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Showed the publishing plugin, the base plugin and the Kotlin plugin 2.2.0, each alone at the root, failing the build. The test asserts that the root script ran, so its plugins resolved, and that neither of the framework's two refusals is in the output.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Showed a `java-library` module with the publishing plugin, in a build with no Kotlin plugin, failing with the refusal of a module that is not a Kotlin/JVM library and with no missing class named.",
            "state": "as-planned"
          },
          {
            "text": "Named every framework plugin at the root with `apply false`, so no case applies one there.",
            "state": "as-planned"
          },
          {
            "text": "Ran `check` on two modules that take the base plugin by alias, with an empty root script and with one that names both plugins: both pass, and detekt analyses both modules in each build under the library's own file. The second build runs with `--rerun-tasks`. A third build, without that file, fails detekt on the violation in `a`.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          }
        ],
        "changes": [
          {
            "what": "`BasePluginEndToEndTest` runs its second `check` with `--rerun-tasks`, which the plan does not name.",
            "why": "The second build has the plugins and sources of the first, so without the option detekt is up to date in both modules and the build does not show it analysing them under the root script that names the plugins.",
            "when": "Stage 5, root scripts and the builds around them",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          },
          {
            "what": "`RootScriptsEndToEndTest` runs each passing case with `--rerun-tasks`, and the root script of each failing case from i to l writes a file, neither of which the plan names.",
            "why": "Without the option a passing case takes the tasks of the case before as up to date. The file shows that the root's plugins resolved, so the failure is the modules'.",
            "when": "Correction of Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          },
          {
            "what": "`BasePluginEndToEndTest` builds the library three times, where the plan builds it twice: the third build deletes the library's own detekt file, and `:a:detektMain` fails on the violation.",
            "why": "The two passing builds would also pass if detekt applied no such rule. The failure shows that the framework's configuration applies it and that the library's own file is what lifts it.",
            "when": "Correction of Quality Review 2",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          }
        ]
      }
    },
    {
      "id": "plugin-versions",
      "group": "Tests",
      "name": "A library's own Kotlin plugin, and two framework versions in one build",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "Version choices Gradle resolves are not under test. A library that requests its own Kotlin plugin was only tried by hand, and a build that mixes two framework versions is tested with a stand-in, one class put first on the class path.",
        "evidence": [
          "`7-jvm-library-plugin/consequences.md:135-136` — a build with two framework versions, and a library that requests its own Kotlin plugin, which passes when its root script names this plugin beside it",
          "`build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt:44-70` — the stand-in for the mixed build",
          "#1's `architecture.md:682-685` — a build that mixes versions fails with a clear message instead of running",
          "#1's `architecture.md:593` — a library that requests its own Kotlin plugin version"
        ],
        "source": "../architecture.md §7.1",
        "link": "../architecture.md#71-in-this-repository"
      },
      "options": [
        {
          "id": "resolved-from-repository",
          "name": "Sample builds whose plugin versions Gradle resolves from the published files",
          "verdict": "accepted",
          "summary": "A library that requests its own Kotlin plugin version, and a build with two framework versions that fails with the framework's own message.",
          "why": "A library's own Kotlin plugin version can be tested only against published artifacts, and the mixed build needs two published versions.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        },
        {
          "id": "injected-class-path",
          "name": "The plugins from the injected class path, one class standing for another framework version",
          "verdict": "declined",
          "why": "The plugin modules' own tests do this and keep it; it never resolves a version, so it cannot show what Gradle picks.",
          "source": "../research/README.md, Testing the plugins",
          "link": "../research/README.md#testing-the-plugins"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A root script that names the Kotlin plugin 2.2.0 beside the JVM library plugin passes, the build running the newest Kotlin plugin asked for.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "A build that asks for a `build-base` one patch above the build's version beside the JVM library plugin fails with the framework's own message naming both versions.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          },
          {
            "text": "Both builds resolve their plugin versions from published artifacts: the Kotlin plugin 2.2.0 from Maven Central, the newer `build-base` from a fifth file repository made in the workspace.",
            "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
            "excerpt": {
              "ref": "plan.md#57-root-scripts-and-the-builds-around-them",
              "heading": "5.7 Root scripts and the builds around them",
              "paragraph": "One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and `b`, side by side, each applying both plugins by alias and each with the three required publishing values and one public declaration with its KDoc, as the library's of 5.4 has; the modules of the builds below are written the same way. A case rewrites the root script (`workspace.write(SampleProject.EMPTY.withFile(\"build.gradle.kts\", …))`) and builds with `compileKotlin generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial …",
              "hash": "6311ab4c4abb"
            }
          }
        ],
        "defense": "Gradle picks a version only when it resolves one, so both cases use files in repositories. The newer `build-base` is made from the published one at a patch above the build's version, so the case holds at a snapshot and at a release.",
        "steps": [
          {
            "id": "roots-scripts",
            "what": "Name the Kotlin plugin 2.2.0 at the root, beside the JVM library plugin and alone.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt"
            ],
            "check": "the first passes and the second fails",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          },
          {
            "id": "roots-versions",
            "what": "Make the newer `build-base` in the workspace and ask for it beside the JVM library plugin.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt"
            ],
            "check": "the build fails with the framework's message, naming both versions",
            "link": "plan.md#57-root-scripts-and-the-builds-around-them"
          }
        ],
        "tests": [
          "e2e — `RootScriptsEndToEndTest`, new: cases g and l, the older Kotlin plugin",
          "e2e — `FrameworkVersionsEndToEndTest`, new: one nested build with two framework versions"
        ],
        "risks": [
          "The made version is a jar and a POM with no module metadata; if Gradle does not take it so, it gets a metadata file too."
        ],
        "source": "plan.md §5.7",
        "link": "plan.md#57-root-scripts-and-the-builds-around-them"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Showed the root script that names the Kotlin plugin 2.2.0 beside the JVM library plugin passing, while the same plugin alone at the root fails. The case asserts that the build passes and does not read which Kotlin version ran.",
            "state": "as-planned"
          },
          {
            "text": "Asked for a `build-base` one patch above the build's version beside the JVM library plugin, and asserted the framework's whole message, which names both versions.",
            "state": "as-planned"
          },
          {
            "text": "Took the Kotlin plugin 2.2.0 from Maven Central, and made the newer `build-base` in the workspace from the published jar, POM and marker, served as a fifth file repository. It needed no module metadata.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "publication-consumer",
      "group": "Tests",
      "name": "A library's publication, unsigned and signed, and its consumer",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "missing",
        "summary": "No test publishes a library built from the published framework and resolves the result. An unsigned snapshot beside a release signed with a throwaway key was tried by hand and is not under test from the published plugins.",
        "evidence": [
          "#1's `architecture.md:595` — publication unsigned at a snapshot version and signed with a throwaway key, and a consumer resolving the result",
          "`8-publishing-plugin/consequences.md:180-181` — the two publications, tried by hand",
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ThrowawayPgpKey.kt:45` — the harness's throwaway key",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt:190` — the framework's own test publications stay unsigned at every version, so the key is the sample library's alone"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "unsigned-and-signed",
          "name": "The sample library published both ways, and a consumer that resolves it",
          "verdict": "accepted",
          "summary": "Unsigned at a snapshot version, signed with the harness's throwaway key at a release version, never with a real key.",
          "why": "The result is what a library's own users take.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The library publishes to its own file repository unsigned at `1.0.0-SNAPSHOT`, with no key.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          },
          {
            "text": "Its release at `1.0.0` is signed with a key generated for the test, an `.asc` beside every published file but `maven-metadata.xml` and the checksums.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          },
          {
            "text": "No key of the machine reaches a nested build.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          },
          {
            "text": "The release-metadata check runs before the publication.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          },
          {
            "text": "The check accepts the release tag in its three forms, `v1.0.0`, `1.0.0` and `library-1.0.0`.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          },
          {
            "text": "The check refuses the tag `v2.0.0` from a reused configuration-cache entry, since it reads the tag at execution.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          },
          {
            "text": "The check refuses a release with a snapshot dependency, reading the module metadata with Groovy's JSON from the plugin taken from a repository.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          },
          {
            "text": "A consumer in a second workspace resolves the release with its Kotlin standard library and its Java floor 17.",
            "ref": "plan.md#56-the-library-published-signed-and-resolved",
            "excerpt": {
              "ref": "plan.md#56-the-library-published-signed-and-resolved",
              "heading": "5.6 The library published, signed and resolved",
              "paragraph": "`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own (`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not touch). Its builds, in order:",
              "hash": "d3e963c7ecc8"
            }
          }
        ],
        "defense": "Seven builds in two workspaces follow a library from an unsigned snapshot to a signed release and on to the project that uses it. The release tag and a snapshot dependency are tried on the way, which also shows the checks reading module metadata when the plugin comes from a repository.",
        "steps": [
          {
            "id": "library-release",
            "what": "Publish the library unsigned and signed to its own file repository, and resolve the release in a second workspace.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryReleaseEndToEndTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/LibrarySample.kt"
            ],
            "check": "every released file but the metadata listing and the checksums has its signature, and the consumer reads Java floor 17",
            "link": "plan.md#56-the-library-published-signed-and-resolved"
          },
          {
            "id": "library-checks",
            "what": "Try the release tag in three forms and a wrong one, and a snapshot dependency.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryReleaseEndToEndTest.kt"
            ],
            "check": "the wrong tag is refused from a reused cache entry",
            "link": "plan.md#56-the-library-published-signed-and-resolved"
          }
        ],
        "tests": [
          "e2e — `LibraryReleaseEndToEndTest`, new: seven nested builds, the publication, the tag, the snapshot dependency and the consumer"
        ],
        "risks": [
          "The version is moved to a release from the command line; if the library's own properties win, its script reads the version another way."
        ],
        "source": "plan.md §5.6",
        "link": "plan.md#56-the-library-published-signed-and-resolved"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Published the library at `1.0.0-SNAPSHOT` to its own file repository with no key, and asserted that no published file has a signature.",
            "state": "as-planned"
          },
          {
            "text": "Published the release at `1.0.0` with a key generated for the test, and asserted that it holds exactly the jar, sources jar, javadoc jar, module metadata and POM, each with its `.asc`.",
            "state": "as-planned"
          },
          {
            "text": "Gave the key to the release build only as a Gradle property of the sample's own `gradle.properties`; the nested builds run without the machine's signing environment, and the snapshot published before the key was added is unsigned.",
            "state": "as-planned"
          },
          {
            "text": "Asserted from the snapshot build's task order that `verifyReleasableMetadata` runs, and passes, before the publication.",
            "state": "as-planned"
          },
          {
            "text": "Showed the check passing with the release tag as `v1.0.0`, on the way to the publication, and as `1.0.0` and `library-1.0.0`, each in a build of its own.",
            "state": "as-planned"
          },
          {
            "text": "Showed the check refusing the tag `v2.0.0`, which its output names, in a build that reuses the configuration-cache entry the tag `1.0.0` stored.",
            "state": "as-planned"
          },
          {
            "text": "Showed the check refusing the release with its own message once the library has a run-time dependency at `2.0-SNAPSHOT`, which it reads from the module metadata with the plugin taken from a repository.",
            "state": "as-planned"
          },
          {
            "text": "Resolved the release in a second workspace, and asserted that its variant comes from the module metadata, declares `org.gradle.jvm.version` 17 and brings the Kotlin standard library.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "cache-and-isolation",
      "group": "Tests",
      "name": "The configuration cache and isolated projects",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "missing",
        "summary": "The published plugins have no test with either feature. Each plugin's own tests cover its build with the plugin on an injected class path; the design asks for a configuration cache stored and then reused, and one run with isolated projects, on a library that takes the plugins from a repository.",
        "evidence": [
          "#1's `architecture.md:596` — configuration-cache store and reuse, and one run with isolated projects",
          "`build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt` — a plugin's own test of the two, from the injected class path",
          "`test-harness/build.gradle.kts:71` — the one module that declares the nonfunctional set today, for the harness's own security controls",
          "#1's `research/README.md:895-896` — the nonfunctional tests use the published repository too"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "nonfunctional-set",
          "name": "The two runs as the module's nonfunctional set, over the published files",
          "verdict": "accepted",
          "summary": "The cache stored on one run and reused on the next, and one run with isolated projects.",
          "why": "Settings flow as providers and no plugin reads another project's settings; these runs hold the published plugins to it.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A library of two modules with the Dokka aggregate stores the configuration cache with no problem.",
            "ref": "plan.md#58-the-nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#58-the-nonfunctional-set",
              "heading": "5.8 The nonfunctional set",
              "paragraph": "`ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` (workspace `ci`) takes a multi-module library of `a` and `b` with the root `apply false` lines and a Dokka aggregate (case d above) and builds three times. Each module's script declares a publishing repository `own` at its own `build/own-repo`. The configuration cache is on in every build, through the sample's default `gradle.properties`:",
              "hash": "6cf89d93b6e0"
            }
          },
          {
            "text": "The next build reuses that entry with no problem.",
            "ref": "plan.md#58-the-nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#58-the-nonfunctional-set",
              "heading": "5.8 The nonfunctional set",
              "paragraph": "`ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` (workspace `ci`) takes a multi-module library of `a` and `b` with the root `apply false` lines and a Dokka aggregate (case d above) and builds three times. Each module's script declares a publishing repository `own` at its own `build/own-repo`. The configuration cache is on in every build, through the sample's default `gradle.properties`:",
              "hash": "6cf89d93b6e0"
            }
          },
          {
            "text": "The library publishes to its modules' own repositories under isolated projects with no problem.",
            "ref": "plan.md#58-the-nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#58-the-nonfunctional-set",
              "heading": "5.8 The nonfunctional set",
              "paragraph": "`ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` (workspace `ci`) takes a multi-module library of `a` and `b` with the root `apply false` lines and a Dokka aggregate (case d above) and builds three times. Each module's script declares a publishing repository `own` at its own `build/own-repo`. The configuration cache is on in every build, through the sample's default `gradle.properties`:",
              "hash": "6cf89d93b6e0"
            }
          },
          {
            "text": "The upload to Maven Central is left out of the isolated-projects run, since an upload without its release fails there in a build of several projects.",
            "ref": "plan.md#58-the-nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#58-the-nonfunctional-set",
              "heading": "5.8 The nonfunctional set",
              "paragraph": "`ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` (workspace `ci`) takes a multi-module library of `a` and `b` with the root `apply false` lines and a Dokka aggregate (case d above) and builds three times. Each module's script declares a publishing repository `own` at its own `build/own-repo`. The configuration cache is on in every build, through the sample's default `gradle.properties`:",
              "hash": "6cf89d93b6e0"
            }
          },
          {
            "text": "The module's own two nested-build sets also run once with isolated projects on.",
            "ref": "plan.md#95-runs-r-1025",
            "excerpt": {
              "ref": "plan.md#95-runs-r-1025",
              "heading": "9.5 Runs (R-1025)",
              "paragraph": "Only tests that exercise the change are planned:",
              "hash": "571facbc4f94"
            }
          }
        ],
        "defense": "Three builds of one library, two modules under a Dokka aggregate, show both features with the plugins taken from a repository. The aggregate is the case no test of the repository has yet run under isolated projects.",
        "steps": [
          {
            "id": "nonfunctional-cache",
            "what": "Build the library twice and read the cache stored, then reused.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt"
            ],
            "check": "neither build reports a configuration-cache problem",
            "link": "plan.md#58-the-nonfunctional-set"
          },
          {
            "id": "nonfunctional-isolated",
            "what": "Publish both modules under isolated projects.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt"
            ],
            "check": "each module's own repository holds its files",
            "link": "plan.md#58-the-nonfunctional-set"
          },
          {
            "id": "verify-isolated",
            "what": "Run the module's own two nested-build sets once with isolated projects on.",
            "files": [],
            "check": "both sets pass",
            "link": "plan.md#95-runs-r-1025"
          }
        ],
        "tests": [
          "nonfunctional — `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest`, new: three nested builds"
        ],
        "risks": [
          "A failure of the aggregate under isolated projects that is the plugins' is a defect to report, not a case to drop."
        ],
        "source": "plan.md §5.8, §9.5",
        "link": "plan.md#58-the-nonfunctional-set"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Built a library of two modules, with both framework plugins and the Dokka aggregate at its root, and asserted that the first build stores a configuration cache entry with no problem.",
            "state": "as-planned"
          },
          {
            "text": "Ran the same build again, and asserted that it reuses the entry with no problem.",
            "state": "as-planned"
          },
          {
            "text": "Published both modules to their own repositories under isolated projects, and asserted no problem and a jar and a POM in each.",
            "state": "as-planned"
          },
          {
            "text": "Left the upload to Maven Central out of that run: it publishes to the modules' own repositories alone.",
            "state": "as-planned"
          },
          {
            "text": "Ran the module's own end-to-end and nonfunctional sets once with isolated projects on, in the verification; both passed.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "framework-files",
      "group": "Tests",
      "name": "The framework's own published files",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "The framework's own files are held to no check. A build cannot apply the plugins it produces to its own modules, so nothing asserts their jars, POMs, module metadata, marker artifacts or class versions as published.",
        "evidence": [
          "#1's `architecture.md:597-600` — each module's files, Java 17 classes, metadata a Gradle 9.7.1 script compiler reads, the three marker artifacts and the catalog's three ids",
          "#1's `architecture.md:1044-1047` — a plugin module compiled above what Gradle's embedded Kotlin reads breaks every library's script compile",
          "#1's `architecture.md:207` — assumption A11: Maven Central accepts the marker artifacts and the catalog, proved here as far as a file repository can",
          "`10-published-version-catalog/consequences.md:88-89` — the catalog module has its `.toml`, POM and module metadata, and no jar of any kind",
          "`7-jvm-library-plugin/consequences.md:136-137` — the JVM library plugin's javadoc jar has no page"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "assert-published-files",
          "name": "Assertions on the published files of every module of the framework line",
          "verdict": "accepted",
          "summary": "The jars, the POM and module metadata, the plugin classes' Java and metadata versions, the three marker artifacts and the catalog's plugins.",
          "why": "It stands in for the checks the framework's own modules cannot apply.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        },
        {
          "id": "own-checks",
          "name": "The framework's own checks applied to the framework's modules",
          "verdict": "declined",
          "why": "Not possible in a build that produces them; these tests assert the same facts from the published files.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each plugin module's version folder holds exactly its jar, sources jar, javadoc jar, POM and module metadata, each with its checksums, and no signature file.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "Every class of the three plugin jars has the class-file major version 61.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "Every class with Kotlin metadata carries the metadata version 2.4.0.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "Each plugin module's metadata declares `org.gradle.jvm.version` 17.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "Each POM's dependencies are asserted by group, artifact, version and scope, save the scope of `build-base` in `build-jvm-library`'s.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "Each POM's name, description, address, licence, developer and SCM entries are present and not blank, with no SCM scheme or licence text pinned.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "The three marker artifacts are POMs of `pom` packaging whose one dependency is the implementation at the same version.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "Every group the four repositories hold is the namespace `io.github.spartanlaboratories` or one of its subgroups.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "The catalog's version folder holds its `.toml`, POM and module metadata, with no jar of any kind.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "The published catalog holds exactly the three framework plugins at the build's version and the five carried tools at the repository's versions.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          },
          {
            "text": "The tests hold at a release version as at a snapshot, each reading the build's version.",
            "ref": "plan.md#53-the-frameworks-own-files",
            "excerpt": {
              "ref": "plan.md#53-the-frameworks-own-files",
              "heading": "5.3 The framework's own files",
              "paragraph": "`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in `<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.",
              "hash": "bbde5d669ade"
            }
          }
        ],
        "defense": "The framework's modules cannot run the framework's own checks, so these tests read the published files for the same facts. They start no nested build and read the build's version, so they hold on a release's commit too. They also prove A11 as far as a file repository can for the framework's own artifacts.",
        "steps": [
          {
            "id": "own-files-fixture",
            "what": "Write the fixture that finds a module's version folder and names its files, a snapshot's timestamp replaced.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/FrameworkFilesFixture.kt"
            ],
            "check": "the files are named as published at a release version too",
            "link": "plan.md#53-the-frameworks-own-files"
          },
          {
            "id": "own-files-plugins",
            "what": "Check the three plugin modules' files and the three marker artifacts.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/MarkerArtifactsEndToEndTest.kt"
            ],
            "check": "both classes pass, each assertion naming its module",
            "link": "plan.md#53-the-frameworks-own-files"
          },
          {
            "id": "own-files-catalog",
            "what": "Check the published catalog.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PublishedCatalogEndToEndTest.kt"
            ],
            "check": "three plugins and five tools, at their versions",
            "link": "plan.md#53-the-frameworks-own-files"
          }
        ],
        "tests": [
          "e2e — `PluginModuleFilesEndToEndTest`, new: files, class and metadata versions and POM of each plugin module",
          "e2e — `MarkerArtifactsEndToEndTest`, new: the three markers, and every group under the namespace",
          "e2e — `PublishedCatalogEndToEndTest`, new: the catalog's files, packaging and entries"
        ],
        "risks": [
          "The POMs' SCM scheme and licence text are an open defect (#33), so the tests ask only that each entry is present.",
          "The scope of `build-base` in the JVM library plugin's POM changes with #34, so it is left unasserted.",
          "What the first published jar, javadoc jar and marker hold is assumed until the first run reads them."
        ],
        "source": "plan.md §5.3, §5.5",
        "link": "plan.md#53-the-frameworks-own-files"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "Asserted that the version folder of `build-base`, `build-jvm-library` and `build-publishing` holds exactly the jar, sources jar, javadoc jar, POM and module metadata, each with its four checksum files, and no signature; at a snapshot version it also holds the `maven-metadata.xml` that names the timestamped files. The javadoc jars of `build-base` and `build-publishing`, the two with public API, are held to Dokka's own files.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Asserted that every class of the three plugin jars has the class-file major version 61, and that each jar holds its plugin's class and descriptor.",
            "state": "as-planned"
          },
          {
            "text": "Asserted, with the harness's `JarClasses.kotlinMetadataVersions`, that every class with Kotlin metadata carries 2.4.0 and that each jar has at least one such class.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that the API and the runtime variant of each plugin module's metadata both declare `org.gradle.jvm.version` 17, with the dependencies of both and a sources variant that names the sources jar. The API variant of `build-jvm-library` is held to nothing beside `build-base`.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Asserted each POM's dependencies by group, artifact, version and scope, with `build-base` in `build-jvm-library`'s held to its group, artifact and version alone; also that none is a logging library and that only the framework's own dependency may be a snapshot.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that the ten entries Maven Central asks for (name, description, address, licence, developer and SCM) are present and not blank in every POM, their wording left unpinned.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that each of the three markers is a POM of `pom` packaging whose one dependency is its implementation at the same version, with no jar, module metadata or signature beside it.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that the group of every POM in the four test repositories is `io.github.spartanlaboratories` or one of its subgroups.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that the catalog's version folder holds its `.toml`, POM and module metadata, with checksums, and no jar or signature; the POM has `toml` packaging and the module metadata one variant.",
            "state": "as-planned"
          },
          {
            "text": "Asserted that the published catalog holds exactly the three framework plugins at the build's version and the five carried tools at the versions of `gradle/libs.versions.toml`.",
            "state": "as-planned"
          },
          {
            "text": "Wrote every expected name from the build's version: `FrameworkFilesFixture` replaces the timestamp only at a snapshot version, and the snapshot's `maven-metadata.xml` is expected only there. The tests have run at `1.0.0-SNAPSHOT`, the version the build has today.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`PluginModuleFilesEndToEndTest` also asserts the dependencies of each module metadata's API and runtime variants and its sources variant, and holds the javadoc jars of the two modules with public API to Dokka's own files.",
            "why": "A library's build reads its dependencies from the module metadata, not the POM. In `build-jvm-library`'s API variant the test accepts `build-base` or nothing, since its place there is #34's.",
            "when": "Correction of Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#53-the-frameworks-own-files"
          }
        ]
      }
    },
    {
      "id": "job-time",
      "group": "Code",
      "name": "The plugin-test job's time, and its split if it is too slow",
      "system": "acceptance-tests",
      "where": ".github/workflows/ci.yml",
      "gap": {
        "kind": "risk",
        "summary": "One CI job runs every nested-build set, and this unit adds more. At the baseline it took 10 minutes 26 seconds on a hosted runner, under the 15 minutes set as acceptable, before any test of this unit.",
        "evidence": [
          "[Run 51142779183](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/51142779183) — `Plugin tests (TestKit)` on `main` at the baseline, 10 min 26 s",
          "`.github/workflows/ci.yml:84` — the job's one command, over the three sets that start nested builds",
          "#1's `architecture.md:205` — assumption A9: one job runs them all in acceptable time",
          "`5-ci/plan.md:141` — acceptable is under 15 minutes for the job, and this unit measures it again"
        ],
        "source": "../architecture.md §3",
        "link": "../architecture.md#3-assumptions"
      },
      "options": [
        {
          "id": "one-job",
          "name": "One job for every set, measured again",
          "verdict": "accepted",
          "summary": "The workflow stays as it is while the job is under its limit; a module joins it by declaring its sets.",
          "why": "The commands name sets and never modules, so a new module needs no change to the workflow.",
          "source": "../architecture.md §3",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "split-by-set",
          "name": "The job split by test set",
          "verdict": "deferred",
          "summary": "The change is written and ready in the CI unit's plan, section 6.4.",
          "why": "It is made only where the measurement shows assumption A9 to be false.",
          "source": "../architecture.md §3",
          "link": "../architecture.md#3-assumptions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The three nested-build sets are measured from an empty TestKit home on the work machine.",
            "ref": "plan.md#59-assumption-a9-and-the-split",
            "excerpt": {
              "ref": "plan.md#59-assumption-a9-and-the-split",
              "heading": "5.9 Assumption A9 and the split",
              "paragraph": "A9 says one CI job runs every nested-build set in acceptable time on a hosted runner; it is false if the job takes 15 minutes or more. Before this change the job took 10 min 26 s on `main` and 10 min 59 s on the pull request of #50.",
              "hash": "9615ffa15f86"
            }
          },
          {
            "text": "The README's and `CONTRIBUTING.md`'s figures follow that measure where it moves them.",
            "ref": "plan.md#59-assumption-a9-and-the-split",
            "excerpt": {
              "ref": "plan.md#59-assumption-a9-and-the-split",
              "heading": "5.9 Assumption A9 and the split",
              "paragraph": "A9 says one CI job runs every nested-build set in acceptable time on a hosted runner; it is false if the job takes 15 minutes or more. Before this change the job took 10 min 26 s on `main` and 10 min 59 s on the pull request of #50.",
              "hash": "9615ffa15f86"
            }
          },
          {
            "text": "The plugin-test job's time on the branch's first hosted run is read before the merge.",
            "ref": "plan.md#59-assumption-a9-and-the-split",
            "excerpt": {
              "ref": "plan.md#59-assumption-a9-and-the-split",
              "heading": "5.9 Assumption A9 and the split",
              "paragraph": "A9 says one CI job runs every nested-build set in acceptable time on a hosted runner; it is false if the job takes 15 minutes or more. Before this change the job took 10 min 26 s on `main` and 10 min 59 s on the pull request of #50.",
              "hash": "9615ffa15f86"
            }
          },
          {
            "text": "At 15 minutes or more the job is split by test set on the branch before the merge, with the patch the plan holds.",
            "ref": "plan.md#59-assumption-a9-and-the-split",
            "excerpt": {
              "ref": "plan.md#59-assumption-a9-and-the-split",
              "heading": "5.9 Assumption A9 and the split",
              "paragraph": "A9 says one CI job runs every nested-build set in acceptable time on a hosted runner; it is false if the job takes 15 minutes or more. Before this change the job took 10 min 26 s on `main` and 10 min 59 s on the pull request of #50.",
              "hash": "9615ffa15f86"
            }
          },
          {
            "text": "Below 15 minutes the workflow stays one job.",
            "ref": "plan.md#59-assumption-a9-and-the-split",
            "excerpt": {
              "ref": "plan.md#59-assumption-a9-and-the-split",
              "heading": "5.9 Assumption A9 and the split",
              "paragraph": "A9 says one CI job runs every nested-build set in acceptable time on a hosted runner; it is false if the job takes 15 minutes or more. Before this change the job took 10 min 26 s on `main` and 10 min 59 s on the pull request of #50.",
              "hash": "9615ffa15f86"
            }
          }
        ],
        "defense": "The unit adds thirty nested builds to a job that took 10 min 26 s. The work machine's measure gives an early figure, and the hosted run decides before the merge. The split is already written and checked against the files as they are, so a slow job costs one more commit.",
        "steps": [
          {
            "id": "verify-sets",
            "what": "Run the three nested-build sets from an empty TestKit home, and measure the time and the home's size.",
            "files": [
              "README.md",
              "CONTRIBUTING.md"
            ],
            "check": "the documents' figures match the measure",
            "link": "plan.md#59-assumption-a9-and-the-split"
          },
          {
            "id": "hosted-run",
            "what": "Read the job's time on the branch's first hosted run, before the merge, and apply the split at 15 minutes or more.",
            "files": [
              ".github/workflows/ci.yml",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
              "CONTRIBUTING.md"
            ],
            "check": "the job is under 15 minutes, or the split's jobs all pass on the next run",
            "link": "plan.md#59-assumption-a9-and-the-split"
          }
        ],
        "tests": [
          "gating — `WorkflowsGatingTest`, changed only if the job is split: the names, the commands and the one new condition"
        ],
        "risks": [
          "A split job fills three cold TestKit homes, where Maven Central's rate limit bites hardest (#46).",
          "The work machine's time only stands in for the hosted job's, so the hosted run decides."
        ],
        "source": "plan.md §5.9",
        "link": "plan.md#59-assumption-a9-and-the-split"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "`WorkflowsGatingTest` holds more than the split's patch: the three Gradle commands whole, the set job's `strategy` block and the whole of the job that sums up the sets, and no `run` line may carry on to the next.",
            "why": "Matching single lines let an appended `|| true`, a matrix `exclude` or a moved `if: always()` pass.",
            "when": "The split, after the pull request's first hosted run",
            "ref": "final-implementation.md#deviations",
            "link": "plan.md#59-assumption-a9-and-the-split"
          }
        ],
        "statements": [
          {
            "text": "Measured the three nested-build sets from an empty TestKit home on the work machine: 12 min 52 s, and a home of 1.5 GB. The run came before the last nested builds were added. Three tests failed in it when the machine's test JVM crashed, and each passed when run again.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.",
              "hash": "d9444523886a"
            }
          },
          {
            "text": "Moved the README's and `CONTRIBUTING.md`'s figure from about eleven minutes to about thirteen; the size they give, about 1.5 GB, stays.",
            "state": "as-planned"
          },
          {
            "text": "Read the job's time on the pull request's first hosted run, before the merge: 19 min 51 s, over the 15 minutes, so assumption A9 is false.",
            "state": "as-planned"
          },
          {
            "text": "Split the job on the branch with the plan's patch: each nested-build set has a job of its own, and `Plugin tests (TestKit)`, the required check, starts no build and passes only when every set did. `WorkflowsGatingTest` holds more of the workflow than the patch had it hold. On the pull request's last run the three jobs took 5 min 27 s to 7 min 49 s, and all passed.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`JarClasses.kotlinMetadataVersions` has no `@throws` tag (section 6.4). Every failure of the reader is the returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational failure in their `Result` (`../4-test-harness/plan.md` section 6.5). · `JarClassesComponentTest` covers the reader further than section 6.5 lists (section 6.5). Beside the annotated and plain classes, the entry that is not a class file and the missing file, it …",
              "hash": "549a25c81ec7"
            }
          },
          {
            "text": "Did not arise: the job took more than 15 minutes, so the workflow does not keep it as one job.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "The README, the CHANGELOG and CONTRIBUTING",
      "system": "acceptance-tests",
      "where": "README.md, CHANGELOG.md, CONTRIBUTING.md",
      "gap": {
        "kind": "missing",
        "summary": "The documents do not know the module yet. The README's Testing section names the harness alone, the framework line's CHANGELOG has no entry for the acceptance tests, and `CONTRIBUTING.md` lists no commit scope for them.",
        "evidence": [
          "`README.md:388-399` — the Testing section",
          "`CHANGELOG.md:9` — the `Unreleased` section of the framework line",
          "`CONTRIBUTING.md:207-208` — the commit scopes, each module adding its own as it arrives",
          "#1's `architecture.md:991-993` — each unit adds its part to the README and its entry under `## [Unreleased]`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-prose",
          "name": "The unit's part in the README and its entry in the CHANGELOG",
          "verdict": "accepted",
          "summary": "What the module proves and how to run it, and an entry under `## [Unreleased]` in the root CHANGELOG.",
          "why": "What lands on the default branch is described where a reader looks first.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's Testing section gains a paragraph on the module, its sets, and what the file-repository proof of A11 covers and what waits for the first release.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (inline documentation): the KDoc of every new public member of the harness (6.4), each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of `BuildSupportGatingTest` for the harness's parts. · Level 2 (the API reference): none. The harness and the module are not members of the Dokka aggregate. A `./gradlew …",
              "hash": "bb710c649e96"
            }
          },
          {
            "text": "The README's Building list gains the module's gating tests.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (inline documentation): the KDoc of every new public member of the harness (6.4), each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of `BuildSupportGatingTest` for the harness's parts. · Level 2 (the API reference): none. The harness and the module are not members of the Dokka aggregate. A `./gradlew …",
              "hash": "bb710c649e96"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains a command row for the module's gating tests.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (inline documentation): the KDoc of every new public member of the harness (6.4), each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of `BuildSupportGatingTest` for the harness's parts. · Level 2 (the API reference): none. The harness and the module are not members of the Dokka aggregate. A `./gradlew …",
              "hash": "bb710c649e96"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains a short section for the module.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (inline documentation): the KDoc of every new public member of the harness (6.4), each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of `BuildSupportGatingTest` for the harness's parts. · Level 2 (the API reference): none. The harness and the module are not members of the Dokka aggregate. A `./gradlew …",
              "hash": "bb710c649e96"
            }
          },
          {
            "text": "The commit scope `acceptance-tests` joins `CONTRIBUTING.md`'s list.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (inline documentation): the KDoc of every new public member of the harness (6.4), each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of `BuildSupportGatingTest` for the harness's parts. · Level 2 (the API reference): none. The harness and the module are not members of the Dokka aggregate. A `./gradlew …",
              "hash": "bb710c649e96"
            }
          },
          {
            "text": "The root `CHANGELOG.md` gets one `### Added` entry under `## [Unreleased]`, the harness's changes in the same entry.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (inline documentation): the KDoc of every new public member of the harness (6.4), each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of `BuildSupportGatingTest` for the harness's parts. · Level 2 (the API reference): none. The harness and the module are not members of the Dokka aggregate. A `./gradlew …",
              "hash": "bb710c649e96"
            }
          },
          {
            "text": "`markers-core/CHANGELOG.md` gets no entry, since nothing of the markers moves.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (inline documentation): the KDoc of every new public member of the harness (6.4), each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of `BuildSupportGatingTest` for the harness's parts. · Level 2 (the API reference): none. The harness and the module are not members of the Dokka aggregate. A `./gradlew …",
              "hash": "bb710c649e96"
            }
          }
        ],
        "defense": "The README tells a reader what the module proves and what still waits for the first release. `CONTRIBUTING.md` tells a contributor how to run it and how a new framework module joins it.",
        "steps": [
          {
            "id": "prose-readme",
            "what": "Write the README's Testing paragraph and its Building list.",
            "files": [
              "README.md"
            ],
            "check": "the paragraph says what A11's proof covers and what waits",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "prose-contributing",
            "what": "Write the command row, the harness's new members, the module's section and the commit scope.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the section says that a new framework module joins the list of four",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "prose-changelog",
            "what": "Write the one entry under `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the harness's changes stand in the same entry",
            "link": "plan.md#8-documentation-impact"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §8",
        "link": "plan.md#8-documentation-impact"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Wrote the README's Testing paragraph: the module, its three sets, the publication its nested builds take the framework from, what a file repository proves, and that the signature of the framework's own files and Maven Central's acceptance wait for the first release.",
            "state": "as-planned"
          },
          {
            "text": "Added the gating tests of `acceptance-tests` to the README's list of what `./gradlew build` runs.",
            "state": "as-planned"
          },
          {
            "text": "Added a row for `./gradlew :acceptance-tests:gatingTest` to the commands table of `CONTRIBUTING.md`.",
            "state": "as-planned"
          },
          {
            "text": "Wrote the section \"The acceptance tests\" in `CONTRIBUTING.md`: the wiring to the four framework modules, and the two lists a new framework module joins. The harness's section gained its moved readers and the settings parameter.",
            "state": "as-planned"
          },
          {
            "text": "Added `acceptance-tests` to the commit scopes in `CONTRIBUTING.md`.",
            "state": "as-planned"
          },
          {
            "text": "Wrote one entry under `### Added` in the root `CHANGELOG.md`, for the module and what its tests check, with the harness's additions in the same entry.",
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
      "id": "release-checks",
      "group": "Left for later",
      "name": "The README's script snippets, and Maven Central itself",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "Two proofs wait for the first release. The README's account of applying the framework is written there, with the test in this module that compiles each of its snippets, and Maven Central meets the marker artifacts and the catalog there first.",
        "evidence": [
          "#1's `architecture.md:1008` — the first release's scope, the snippet test in `acceptance-tests` among it",
          "#1's `consequences.md:169` — the module is where that test is added",
          "#1's `architecture.md:207` — assumption A11, settled by this unit for a file repository and by the first release for Central",
          "`README.md:8-9` — nothing is published yet, and Maven Central takes no `-SNAPSHOT`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "first-release",
          "name": "Left to the first release (#14)",
          "verdict": "accepted",
          "summary": "The snippet test joins this module there, and Central's acceptance is met by the release itself.",
          "why": "The snippets do not exist before that unit writes them, and Central takes no snapshot.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The test that compiles each of the README's snippets joins this module with the first release, which writes those snippets.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A fix for any open issue the tests come near: #20, #26, #27, #33 to #39, #46. No plugin, convention or harness change makes a test pass. Where a test comes near one, the section that builds it says how it avoids asserting the defect as correct, or names the issue as the reason a case is left out (10). · The README's account of how a library applies the framework, and the test that compiles its snippets: both are [#14][i14]'s (12). · A signature on any published file of the framework's own modules at the test publication, and Central's acceptance of the three marker artifacts and the catalog: …",
              "hash": "7c75b0091a5b"
            }
          },
          {
            "text": "Central's acceptance of the three marker artifacts and the catalog waits for the first release, which uploads them.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A fix for any open issue the tests come near: #20, #26, #27, #33 to #39, #46. No plugin, convention or harness change makes a test pass. Where a test comes near one, the section that builds it says how it avoids asserting the defect as correct, or names the issue as the reason a case is left out (10). · The README's account of how a library applies the framework, and the test that compiles its snippets: both are [#14][i14]'s (12). · A signature on any published file of the framework's own modules at the test publication, and Central's acceptance of the three marker artifacts and the catalog: …",
              "hash": "7c75b0091a5b"
            }
          }
        ],
        "defense": "Neither proof can be made before the first release (#14): the README's account and its snippets are written there, and Maven Central takes no snapshot. This unit leaves #14 the module, its end-to-end set and a sample library to model the snippets on.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until the first upload, A11 is proved only as far as a file repository shows: no signature on the framework's own test publication, and no acceptance by Central."
        ],
        "source": "plan.md §4, §5.5",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No snippet test was added: the README's account of how a library applies the framework, and the test that compiles its snippets, stay with #14, which is open. The module's end-to-end set and its sample library are there for it.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, and the first row is section 5.9's.",
              "hash": "e0055a2a04aa"
            }
          },
          {
            "text": "Nothing was uploaded: both version lines stay at `1.0.0-SNAPSHOT`, and Maven Central's validation of the framework's own signed files, the three markers and the catalog among them, stays with #14.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, and the first row is section 5.9's.",
              "hash": "e0055a2a04aa"
            }
          }
        ]
      }
    },
    {
      "id": "built-by-release",
      "group": "Left for later",
      "name": "`acceptance-tests` built by the latest release",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "The module is built by `build-logic`, not by the framework. Nothing is on Maven Central to build it with, so its own build proves nothing about the framework as Central serves it.",
        "evidence": [
          "#1's `architecture.md:320-325` — after the first release, the latest release builds the two unpublished test modules",
          "#1's `architecture.md:254` — follow-up F10, in its own issue",
          "#1's `consequences.md:226` — what it changes: the pinned release and the two modules on the JVM library plugin by catalog alias"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "follow-up-f10",
          "name": "Left to follow-up F10 (#23)",
          "verdict": "accepted",
          "summary": "The two test modules move onto the latest release once `1.0.0` is on Maven Central.",
          "why": "The first release can be built no other way than by this repository's own conventions.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The module is built by `build-logic`'s conventions, as `test-harness` is, since no release exists before the first one.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A fix for any open issue the tests come near: #20, #26, #27, #33 to #39, #46. No plugin, convention or harness change makes a test pass. Where a test comes near one, the section that builds it says how it avoids asserting the defect as correct, or names the issue as the reason a case is left out (10). · The README's account of how a library applies the framework, and the test that compiles its snippets: both are [#14][i14]'s (12). · A signature on any published file of the framework's own modules at the test publication, and Central's acceptance of the three marker artifacts and the catalog: …",
              "hash": "7c75b0091a5b"
            }
          },
          {
            "text": "Its move onto the latest release, with the harness's, is left to #23.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A fix for any open issue the tests come near: #20, #26, #27, #33 to #39, #46. No plugin, convention or harness change makes a test pass. Where a test comes near one, the section that builds it says how it avoids asserting the defect as correct, or names the issue as the reason a case is left out (10). · The README's account of how a library applies the framework, and the test that compiles its snippets: both are [#14][i14]'s (12). · A signature on any published file of the framework's own modules at the test publication, and Central's acceptance of the three marker artifacts and the catalog: …",
              "hash": "7c75b0091a5b"
            }
          }
        ],
        "defense": "No release exists to build the module with. It takes the conventions `test-harness` takes, so #23 can move the two together once `1.0.0` is on Maven Central.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Built the module with the conventions of `build-logic` that `test-harness` takes: Kotlin/JVM, the test sets and the nested-build tests.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#46][i46], open: the plugin-test job's nested builds get HTTP 429 from Maven Central. This unit adds 32 nested builds to that job (`final-implementation.md`). They take only versions that other sets already fetch, make one build per case and carry no retry property (`plan.md` section 9.1), and the repository's retries do not reach them. A failure on a 429 is that issue's; the remedy it settles applies to these builds as to the others. A split job (section 2) fills three cold TestKit homes, where the issue bites hardest. · [#33][i33], open: the POMs' `git://` address. The assertions on the …",
              "hash": "b6be2d07af00"
            }
          },
          {
            "text": "Neither test module moved onto a release: none exists yet, and the move of both stays with #23, which is open.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#46][i46], open: the plugin-test job's nested builds get HTTP 429 from Maven Central. This unit adds 32 nested builds to that job (`final-implementation.md`). They take only versions that other sets already fetch, make one build per case and carry no retry property (`plan.md` section 9.1), and the repository's retries do not reach them. A failure on a 429 is that issue's; the remedy it settles applies to these builds as to the others. A split job (section 2) fills three cold TestKit homes, where the issue bites hardest. · [#33][i33], open: the POMs' `git://` address. The assertions on the …",
              "hash": "b6be2d07af00"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published, and a library that uses the framework sees no difference. The repository gains the unpublished module `acceptance-tests`, and `test-harness` gains the readers and the settings parameter its tests need. The nested-build sets first publish the four framework modules to their `test` repositories and then start thirty-two builds more, and the plugin-test job, too slow as one, is split by test set. The first release gets the module as the home of its snippet test.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; `acceptance-tests` and `test-harness` are never published"
    },
    "downstream": [
      {
        "who": "Anyone building the repository",
        "kind": "operator",
        "system": "acceptance-tests",
        "effect": "additive",
        "summary": "`./gradlew build` also runs the module's gating tests. `e2eTest` and `nonfunctionalTest`, run at the root, first publish the four framework modules to their `test` repositories, unsigned, and then start thirty-two nested builds more from the shared TestKit home. The three nested-build sets take about thirteen minutes and 1.5 GB from an empty home on the work machine.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The plugin-test job",
        "kind": "operator",
        "system": "acceptance-tests",
        "effect": "additive",
        "summary": "It is three jobs now, one for each nested-build set, and one job more that starts no build, keeps the required check's name `Plugin tests (TestKit)` and passes only when every set did. As one job it took 19 min 51 s on the pull request's first hosted run, over the 15 minutes set as acceptable. A later module still joins by declaring its sets.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`test-harness`",
        "kind": "system",
        "system": "test-harness",
        "effect": "additive",
        "summary": "Its main sources gain the catalog reader, the published-file helpers, the problem reader, the reader of Kotlin metadata versions and a settings parameter with a default. No sample's text changes, and the harness stays unpublished.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-catalog`'s tests",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "They take the catalog reader from the harness, and their own copy and its test are gone. With no deterministic test left, the module's script declares the gating set alone, and `TestSetsGatingTest` expects that one folder. What the module publishes is unchanged.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#14, the first release",
        "kind": "system",
        "system": "acceptance-tests",
        "effect": "additive",
        "summary": "It adds the test of the README's snippets to the module's end-to-end set, with the sample library as their model, and it takes from here what a file repository proved of A11 and what is left to Central. The tests read the build's version, so they run unchanged at `1.0.0`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#23, the test modules built by the latest release",
        "kind": "system",
        "system": "acceptance-tests",
        "effect": "additive",
        "summary": "`acceptance-tests` applies the Kotlin/JVM conventions of this repository's own build, as `test-harness` does, and moves with it.",
        "link": "consequences.md#5-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "A library that uses the framework",
        "system": null,
        "need": "none",
        "summary": "Nothing to change: the four framework modules publish the same files as before, and the new module only reads them.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A change that adds a framework module",
        "system": "acceptance-tests",
        "need": "required",
        "summary": "It adds the module to the list of four in the acceptance tests' script, and to the tests of the framework's own files. #16's umbrella module is one such change.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "A change to how a library applies the framework",
        "system": "acceptance-tests",
        "need": "required",
        "summary": "It adds its case to the module, or changes the case that pins today's result: a plugin for a library's root (#17) changes the table of root scripts, and a new home for the ABI check (#19) changes the rows of the API dump.",
        "link": "consequences.md#5-neighbouring-issues"
      }
    ],
    "api": [
      {
        "surface": "`com.spartanlabs.testing.support.build`: `CatalogToml`, the published-file helpers, `configurationCacheProblems` and `JarClasses.kotlinMetadataVersions`",
        "system": "test-harness",
        "change": "added",
        "tier": null,
        "extendTier": null,
        "summary": "Public members of the unpublished harness, for which the plan states no stability tier; all but the metadata reader move there from the tests of two modules.",
        "link": "plan.md#64-test-harness-main"
      },
      {
        "surface": "`dependencyResolutionStatements`, a parameter of `SampleProject.settings`, `singleProject` and `multiProject`",
        "system": "test-harness",
        "change": "added",
        "tier": null,
        "extendTier": null,
        "summary": "It comes last and has a default, so every existing call stays as it is and gives the same text.",
        "link": "plan.md#64-test-harness-main"
      }
    ],
    "conversion": [],
    "changes": [
      {
        "entry": "downstream.3",
        "what": "`build-catalog`'s build script declares the gating set alone, where the accepted plan left the script unchanged.",
        "why": "Its only deterministic test moved to the harness with the catalog reader, and a declared set without a test fails its task.",
        "when": "The plan's correction after the verification",
        "ref": "plan.md#68-build-catalog"
      },
      {
        "entry": "downstream.0",
        "what": "The nested-build sets start thirty-two builds more, where the plan counted thirty.",
        "why": "The library's test has a fourth build and the base plugin's test a third, each of which runs detekt without the library's own configuration file.",
        "when": "Corrections of Quality Reviews 1 and 2",
        "ref": "final-implementation.md#deviations"
      },
      {
        "entry": "downstream.1",
        "what": "The plugin-test job is split: each nested-build set has a job of its own, and one job more keeps the required check's name.",
        "why": "The job took 19 min 51 s on the pull request's first hosted run, over the 15 minutes.",
        "when": "The split, after the pull request's first hosted run",
        "ref": "final-implementation.md#as-built"
      },
      {
        "entry": "downstream.0",
        "what": "The nested-build sets take about thirteen minutes from an empty TestKit home on the work machine, where the README and `CONTRIBUTING.md` said about eleven; the home's size stays at about 1.5 GB.",
        "why": "Measured with this unit's nested builds, all but the last few added: 12 min 52 s.",
        "when": "The verification",
        "ref": "final-implementation.md#verification"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "5d69a9e",
        "merge": "07b4680",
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
    "updated": "2026-12-22T22:56:56Z",
    "added": [
      {
        "class": "CatalogTomlDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/CatalogTomlDeterministicTest.kt",
        "tests": 22,
        "stage": "harness",
        "rows": [
          "harness-support"
        ],
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublishedFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PublishedFilesComponentTest.kt",
        "tests": 2,
        "stage": "harness",
        "rows": [
          "harness-support"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublishedFilesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PublishedFilesDeterministicTest.kt",
        "tests": 2,
        "stage": "harness",
        "rows": [
          "harness-support"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildOutputDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/BuildOutputDeterministicTest.kt",
        "tests": 3,
        "stage": "harness",
        "rows": [
          "harness-support"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
        "tests": 1,
        "stage": "module",
        "rows": [
          "module"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "AcceptanceModuleGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
        "tests": 4,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "module"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PluginModuleFilesEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt",
        "tests": 14,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "framework-files"
        ],
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MarkerArtifactsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/MarkerArtifactsEndToEndTest.kt",
        "tests": 4,
        "stage": "own-files",
        "rows": [
          "framework-files"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublishedCatalogEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/PublishedCatalogEndToEndTest.kt",
        "tests": 5,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "framework-files"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LibraryConventionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt",
        "tests": 13,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "library-acceptance",
          "catalog-import"
        ],
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LibraryReleaseEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryReleaseEndToEndTest.kt",
        "tests": 7,
        "stage": "library",
        "rows": [
          "publication-consumer"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "RootScriptsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt",
        "tests": 13,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "multi-module-library",
          "plugin-versions"
        ],
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BasePluginEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/BasePluginEndToEndTest.kt",
        "tests": 3,
        "stage": "Quality Review 2 fixes",
        "rows": [
          "multi-module-library"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FrameworkVersionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt",
        "tests": 1,
        "stage": "roots",
        "rows": [
          "plugin-versions"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LibraryConventionEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionEndToEndTest.kt",
        "tests": 2,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "library-acceptance"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ConfigurationCacheAndIsolatedProjectsNonFunctionalTest",
        "module": "acceptance-tests",
        "testSet": "nonfunctional",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt",
        "tests": 3,
        "stage": "nonfunctional",
        "rows": [
          "cache-and-isolation",
          "module"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      }
    ],
    "amended": [
      {
        "class": "JarClassesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt",
        "tests": 17,
        "stage": "Quality Review 2 fixes",
        "rows": [
          "harness-support"
        ],
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SampleProjectDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/SampleProjectDeterministicTest.kt",
        "tests": 45,
        "stage": "harness",
        "rows": [
          "harness-support"
        ],
        "result": {
          "state": "passed",
          "passed": 45,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildSupportGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
        "tests": 18,
        "stage": "Quality Review 1 fixes",
        "rows": [
          "harness-support"
        ],
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 18,
        "stage": "module",
        "rows": [
          "module"
        ],
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CatalogPluginsGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogPluginsGatingTest.kt",
        "tests": 3,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/TestSetsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "NestedBuildSmokeIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt",
        "tests": 19,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MultiModulePublicationSigningIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationSigningIntegrationTest.kt",
        "tests": 3,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MultiplatformLibraryConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiplatformLibraryConventionsIntegrationTest.kt",
        "tests": 9,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
        "tests": 11,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ResolutionReportNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ResolutionReportNonFunctionalTest.kt",
        "tests": 4,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt",
        "tests": 6,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "IsolatedProjectsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/IsolatedProjectsNonFunctionalTest.kt",
        "tests": 5,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "RefusalsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MarkersPublicationGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersPublicationGatingTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CatalogPublicationGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogPublicationGatingTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PluginAppliesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CatalogAliasesGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogAliasesGatingTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "InMemoryProjectsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/InMemoryProjectsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SettingsBlocksGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/SettingsBlocksGatingTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CatalogContentGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogContentGatingTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/TestSetsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BrandingGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "DetektBaselineGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/DetektBaselineGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LogbackProviderSessionListenerGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/LogbackProviderSessionListenerGatingTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestEnvironmentGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/TestEnvironmentGatingTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/BuildVersionsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ChecksNamesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/ChecksNamesGatingTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestSetsGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "UploadWithoutReleaseGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/UploadWithoutReleaseGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestEnvironmentGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestEnvironmentGatingTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ApiDocsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
        "tests": 19,
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "DetektConventionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CommonCheckConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/CommonCheckConventionComponentTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ApiValidationComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformPublicationComponentTest.kt",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ThrowawayPgpKeyComponentTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "tests": 27,
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CompilerSettingsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PomComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PomComponentTest.kt",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ChecksRegistrationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublicationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MultiplatformLibraryConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformLibraryConventionComponentTest.kt",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsMultiplatformConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsMultiplatformConventionComponentTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "UnsupportedModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SpartanBuildExtensionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TargetSeamComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "KotlinJvmConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/KotlinJvmConventionComponentTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ModuleMetadataComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt",
        "tests": 23,
        "result": {
          "state": "passed",
          "passed": 23,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "VerifyJavaFloorComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyJavaFloorComponentTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildLogicSourceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "VerifyUmbrellaJarsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ProjectWorkspaceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt",
        "tests": 22,
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ResolutionReportComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ResolutionReportComponentTest.kt",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MarkersLineConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MarkersLineConventionComponentTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ChecksSettingsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksSettingsComponentTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "VerifyNoLoggingBackendComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyNoLoggingBackendComponentTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublishedOutputsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublishedOutputsComponentTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestReportsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/TestReportsComponentTest.kt",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "NestedBuildTestsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/NestedBuildTestsConventionComponentTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "VerifyReleasableMetadataComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyReleasableMetadataComponentTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSourceSetComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "InMemoryProjectsComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/InMemoryProjectsComponentTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PomFileComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PomFileComponentTest.kt",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "VerifySharedSourcesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/VerifySharedSourcesComponentTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "NestedBuildComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/NestedBuildComponentTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "JavaFloorScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FileRepositoryComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/FileRepositoryComponentTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SupportedExtensionComponentTest",
        "module": "markers-core",
        "testSet": "component",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/component/annotation/SupportedExtensionComponentTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "WriteDetektBaselineConfigComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "GenerateBuildVersionsComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/GenerateBuildVersionsComponentTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "RepositoryFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/RepositoryFilesComponentTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LoggingBackendScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/LoggingBackendScanComponentTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ReleasableMetadataScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ReleasableMetadataScanComponentTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "UmbrellaJarScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UmbrellaJarScanComponentTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "HarnessLogsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/HarnessLogsComponentTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LogbackProviderSessionListenerComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/LogbackProviderSessionListenerComponentTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SpartanBuildFrameworkComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildFrameworkComponentTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestEnvironmentComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestEnvironmentComponentTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CommonCheckConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/CommonCheckConventionsIntegrationTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ReleaseIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ReleasableMetadataIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableMetadataIntegrationTest.kt",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "KotlinModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ConfigurationCacheReuseIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MissingSettingIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/MissingSettingIntegrationTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ApiValidationIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/ApiValidationIntegrationTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ApiDocsIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ApiDocsIntegrationTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "UmbrellaJarsIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "DetektLayeringIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/DetektLayeringIntegrationTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SigningIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SigningIntegrationTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ChecksWiringIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildScriptIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "InvalidSettingIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MultiplatformIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/MultiplatformIntegrationTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildFeaturesIntegrationTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "StaticAnalysisIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/StaticAnalysisIntegrationTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "JavaFloorCheckIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/JavaFloorCheckIntegrationTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CompilationIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SettingsBlocksIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LoggingBackendCheckIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/LoggingBackendCheckIntegrationTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetSelectionIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/TestSetSelectionIntegrationTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CreationRecordIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/CreationRecordIntegrationTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LoggingBackendRegistrationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/LoggingBackendRegistrationIntegrationTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FrameworkVersionIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/FrameworkVersionIntegrationTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FrameworkVersionIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ModuleWithoutKotlinIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/ModuleWithoutKotlinIntegrationTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "JavaFloorScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ReleasableMetadataScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/ReleasableMetadataScanDeterministicTest.kt",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "LoggingBackendScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/LoggingBackendScanDeterministicTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FrameworkVersionDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/FrameworkVersionDeterministicTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetDeterministicTest",
        "module": "build-base",
        "testSet": "deterministic",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/TestSetDeterministicTest.kt",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "UmbrellaJarScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UmbrellaJarScanDeterministicTest.kt",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "GitHubRepositoryDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/GitHubRepositoryDeterministicTest.kt",
        "tests": 31,
        "result": {
          "state": "passed",
          "passed": 31,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SettingValuesDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt",
        "tests": 28,
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FilePathDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/FilePathDeterministicTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "UploadWithoutReleaseDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UploadWithoutReleaseDeterministicTest.kt",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CatalogNotationsDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/CatalogNotationsDeterministicTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ConventionSamplesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PluginSourceDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FrameworkVersionDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/FrameworkVersionDeterministicTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PomFileDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PomFileDeterministicTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ResolutionReportDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ResolutionReportDeterministicTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SigningDecisionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/SigningDecisionDeterministicTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "CheckResultsDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CheckResultsDeterministicTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "RequiredSettingDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/RequiredSettingDeterministicTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "FileRepositoryDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/FileRepositoryDeterministicTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetDeterministicTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestSetSelectionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetSelectionDeterministicTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "KotlinPluginDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinPluginDeterministicTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "KotlinTextDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinTextDeterministicTest.kt",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ModuleMetadataDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ModuleMetadataDeterministicTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "NestedBuildDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/NestedBuildDeterministicTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ThrowawayPgpKeyDeterministicTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "MarkersConsumersEndToEndTest",
        "module": "markers-core",
        "testSet": "e2e",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/e2e/annotation/MarkersConsumersEndToEndTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "NestedBuildNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/NestedBuildNonFunctionalTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PluginSourceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PluginSourceNonFunctionalTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ThrowawayPgpKeyNonFunctionalTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "SampleProjectNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/SampleProjectNonFunctionalTest.kt",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "ProjectWorkspaceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ProjectWorkspaceNonFunctionalTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "PomFileNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PomFileNonFunctionalTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      },
      {
        "class": "TestReportsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/TestReportsNonFunctionalTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-23T00:23:30Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-22",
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 7,
        "title": "The JVM library plugin",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 8,
        "title": "The publishing plugin: publication and API documentation",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 9,
        "title": "The published-output checks",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 10,
        "title": "The published version catalog",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 11,
        "title": "The markers module",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
  "notes": {},
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html",
    "5": "../5-ci/dashboard.html",
    "6": "../6-base-plugin/dashboard.html",
    "7": "../7-jvm-library-plugin/dashboard.html",
    "8": "../8-publishing-plugin/dashboard.html",
    "9": "../9-published-output-checks/dashboard.html",
    "10": "../10-published-version-catalog/dashboard.html",
    "11": "../11-markers/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "acceptance-tests": "../../../dashboards/acceptance-tests/index.html",
      "test-harness": "../../../dashboards/test-harness/index.html",
      "continuous-integration": "../../../dashboards/continuous-integration/index.html"
    }
  }
}
);
