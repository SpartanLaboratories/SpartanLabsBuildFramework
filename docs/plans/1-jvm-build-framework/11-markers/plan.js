/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 11,
  "slug": "11-markers",
  "folder": "docs/plans/1-jvm-build-framework/11-markers",
  "kind": "issue",
  "title": "The markers module",
  "issueTitle": "The markers module",
  "function": "Adds `markers-core`, the organization's markers: a Kotlin Multiplatform library with one JVM target that holds `@SupportedExtension` in the package `com.spartanlabs.annotation`, on the markers' own version line, so every library can take one annotation in place of the three copies kept today. Its root POM depends on `markers-core-jvm`, so a consumer that reads only the POM resolves the classes, and its JVM variants are Java 11 at language and API version 2.3 with the standard library at 2.3.0, which a Kotlin 2.2.0 compiler reads. Beside it, the unpublished `markers-core-commoncheck` compiles the shared sources for JavaScript, with a guard that they are there, and both take their conventions from `build-logic`. Tests prove the publication against a file repository: a Kotlin 2.2.0 build on Java 11 and a consumer that reads only the POM. `markers-core/CHANGELOG.md` starts with its `Unreleased` section, the README gets the unit's part, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-21T17:24:44Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-11-markers",
  "baseline": {
    "ref": "main",
    "sha": "3571fa9982ef0487e03462c95b307f92a817abed",
    "date": "2026-12-21"
  },
  "asBuilt": {
    "sha": "aa4fb16d2b85e2536aa51ff72bb2a10949e93a42",
    "merge": "aa4fb16d2b85e2536aa51ff72bb2a10949e93a42",
    "pr": 50,
    "date": "2026-12-22",
    "at": "2026-12-22T18:58:42Z",
    "footprint": {
      "computed": {
        "base": "3571fa9",
        "merge": "aa4fb16",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 84,
        "add": 42465,
        "del": 5207,
        "byKind": {
          "code": {
            "files": 1,
            "add": 20,
            "del": 0
          },
          "tests": {
            "files": 33,
            "add": 3064,
            "del": 98
          },
          "dump": {
            "files": 1,
            "add": 3,
            "del": 0
          },
          "build": {
            "files": 16,
            "add": 560,
            "del": 71
          },
          "documents": {
            "files": 17,
            "add": 1878,
            "del": 25
          },
          "boards": {
            "files": 16,
            "add": 36940,
            "del": 5013
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 29,
          "add": 38709,
          "del": 5022,
          "kinds": {
            "documents": 1778,
            "boards": 41953
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 25,
              "add": 38623,
              "del": 4945,
              "kinds": {
                "documents": 1778,
                "boards": 41790
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 22,
                  "add": 37267,
                  "del": 4798,
                  "kinds": {
                    "documents": 1778,
                    "boards": 40287
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/11-markers/",
                      "files": 6,
                      "add": 23235,
                      "del": 0,
                      "kinds": {
                        "documents": 1688,
                        "boards": 21547
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/",
                      "files": 4,
                      "add": 3284,
                      "del": 781,
                      "kinds": {
                        "documents": 7,
                        "boards": 4058
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 1,
                      "add": 9,
                      "del": 2,
                      "kinds": {
                        "documents": 11
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/",
                      "files": 1,
                      "add": 7,
                      "del": 1,
                      "kinds": {
                        "documents": 8
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/5-ci/",
                      "files": 1,
                      "add": 7,
                      "del": 0,
                      "kinds": {
                        "documents": 7
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/research/",
                      "files": 1,
                      "add": 7,
                      "del": 0,
                      "kinds": {
                        "documents": 7
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 1,
                      "add": 4,
                      "del": 1,
                      "kinds": {
                        "documents": 5
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/",
                      "files": 1,
                      "add": 4,
                      "del": 1,
                      "kinds": {
                        "documents": 5
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/4-test-harness/",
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
              "files": 4,
              "add": 86,
              "del": 77,
              "kinds": {
                "boards": 163
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 26,
          "add": 1741,
          "del": 143,
          "kinds": {
            "tests": 1350,
            "build": 534
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 25,
              "add": 1688,
              "del": 128,
              "kinds": {
                "tests": 1350,
                "build": 466
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 16,
                  "add": 1277,
                  "del": 73,
                  "kinds": {
                    "tests": 1350
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 16,
                      "add": 1277,
                      "del": 73,
                      "kinds": {
                        "tests": 1350
                      },
                      "system": "repository-build"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 9,
                  "add": 411,
                  "del": 55,
                  "kinds": {
                    "build": 466
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 9,
                      "add": 411,
                      "del": 55,
                      "kinds": {
                        "build": 466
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
          "files": 11,
          "add": 1070,
          "del": 25,
          "kinds": {
            "tests": 1095
          },
          "system": "test-harness",
          "children": [
            {
              "path": "test-harness/src/",
              "files": 11,
              "add": 1070,
              "del": 25,
              "kinds": {
                "tests": 1095
              },
              "system": "test-harness",
              "children": [
                {
                  "path": "test-harness/src/test/",
                  "files": 11,
                  "add": 1070,
                  "del": 25,
                  "kinds": {
                    "tests": 1095
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/test/kotlin/",
                      "files": 11,
                      "add": 1070,
                      "del": 25,
                      "kinds": {
                        "tests": 1095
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
          "path": "markers-core/",
          "files": 10,
          "add": 841,
          "del": 0,
          "kinds": {
            "code": 20,
            "tests": 717,
            "dump": 3,
            "build": 75,
            "documents": 26
          },
          "system": "markers",
          "children": [
            {
              "path": "markers-core/src/",
              "files": 7,
              "add": 737,
              "del": 0,
              "kinds": {
                "code": 20,
                "tests": 717
              },
              "system": "markers",
              "children": [
                {
                  "path": "markers-core/src/jvmTest/",
                  "files": 6,
                  "add": 717,
                  "del": 0,
                  "kinds": {
                    "tests": 717
                  },
                  "system": "markers",
                  "children": [
                    {
                      "path": "markers-core/src/jvmTest/kotlin/",
                      "files": 6,
                      "add": 717,
                      "del": 0,
                      "kinds": {
                        "tests": 717
                      },
                      "system": "markers"
                    }
                  ]
                },
                {
                  "path": "markers-core/src/commonMain/",
                  "files": 1,
                  "add": 20,
                  "del": 0,
                  "kinds": {
                    "code": 20
                  },
                  "system": "markers",
                  "children": [
                    {
                      "path": "markers-core/src/commonMain/kotlin/",
                      "files": 1,
                      "add": 20,
                      "del": 0,
                      "kinds": {
                        "code": 20
                      },
                      "system": "markers"
                    }
                  ]
                }
              ]
            },
            {
              "path": "markers-core/api/",
              "files": 1,
              "add": 3,
              "del": 0,
              "kinds": {
                "dump": 3
              },
              "system": "markers"
            }
          ]
        },
        {
          "path": "markers-core-commoncheck/",
          "files": 1,
          "add": 7,
          "del": 0,
          "kinds": {
            "build": 7
          },
          "system": "markers"
        },
        {
          "path": "gradle/",
          "files": 1,
          "add": 5,
          "del": 0,
          "kinds": {
            "build": 5
          },
          "system": "repository-build"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/dashboard.html",
          "add": 10944,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/plan.js",
          "add": 5303,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/plan.json",
          "add": 5300,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 3558,
          "del": 1336,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 3558,
          "del": 1336,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 3558,
          "del": 1336,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/plan.js",
          "add": 1094,
          "del": 262,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/plan.json",
          "add": 1094,
          "del": 262,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/dashboard.html",
          "add": 1089,
          "del": 257,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/plan.md",
          "add": 1092,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 452,
          "del": 49,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 452,
          "del": 49,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 452,
          "del": 49,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/consequences.md",
          "add": 316,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformPublicationComponentTest.kt",
          "add": 285,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/11-markers/final-implementation.md",
          "add": 280,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiplatformLibraryConventionsIntegrationTest.kt",
          "add": 221,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsMultiplatformConventionComponentTest.kt",
          "add": 216,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt",
          "add": 175,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/MarkersConsumers.kt",
          "add": 146,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformLibraryConventionComponentTest.kt",
          "add": 142,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/e2e/annotation/MarkersConsumersEndToEndTest.kt",
          "add": 141,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/IsolatedProjectsNonFunctionalTest.kt",
          "add": 139,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
          "add": 126,
          "del": 12,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationSigningIntegrationTest.kt",
          "add": 137,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersPublicationGatingTest.kt",
          "add": 132,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/component/annotation/SupportedExtensionComponentTest.kt",
          "add": 130,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
          "add": 121,
          "del": 8,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/PublishedMarkers.kt",
          "add": 128,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/CommonCheckConventionComponentTest.kt",
          "add": 119,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 59,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/CommonCheckConventionsIntegrationTest.kt",
          "add": 96,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
          "add": 56,
          "del": 36,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MarkersLineConventionComponentTest.kt",
          "add": 83,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/VerifySharedSourcesComponentTest.kt",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt",
          "add": 75,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "markers-core/build.gradle.kts",
          "add": 75,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "markers"
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 53,
          "del": 15,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts",
          "add": 42,
          "del": 22,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt",
          "add": 63,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt",
          "add": 53,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/SigningDecisionDeterministicTest.kt",
          "add": 58,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
          "add": 52,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.common-check.gradle.kts",
          "add": 52,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/VerifySharedSources.kt",
          "add": 50,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 38,
          "del": 10,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "README.md",
          "add": 41,
          "del": 6,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/harness/BuildOutputDeterministicTest.kt",
          "add": 44,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/TestSetsGatingTest.kt",
          "add": 40,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "markers"
        }
      ],
      "rest": {
        "files": 34,
        "add": 379,
        "del": 95
      }
    }
  },
  "systems": [
    {
      "slug": "markers",
      "name": "Markers",
      "slot": 7,
      "top": "Markers",
      "status": "built",
      "board": "docs/dashboards/markers/index.html"
    },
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
    "since": "2026-12-22T19:04:16Z",
    "updated": "2026-12-22T19:04:16Z",
    "detail": "Landed in PR #50.",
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
    "plan": null,
    "stages": [
      {
        "id": "signing",
        "name": "The signing rule",
        "state": "done",
        "rows": [
          "test-publication-signing",
          "prose"
        ],
        "brief": "A build that publishes only to the test repository signs nothing at any version, and the checks prove it.",
        "kind": "work",
        "steps": [
          {
            "id": "signing-rule",
            "name": "Write leaveTestPublicationsUnsigned and the derived suffix, and read the suffix in addTestRepository",
            "state": "done",
            "finished": "2026-12-21T23:39:29Z"
          },
          {
            "id": "signing-hook",
            "name": "Call the rule from buildframework.publication after the test repository",
            "state": "done",
            "finished": "2026-12-21T23:39:45Z"
          },
          {
            "id": "signing-component",
            "name": "Add the signing-rule region to PublicationConventionComponentTest",
            "state": "done",
            "finished": "2026-12-21T23:44:53Z"
          },
          {
            "id": "signing-integration",
            "name": "Give the plugin-module sample a throwaway key and add the two release-version builds to PluginModuleConventionsIntegrationTest",
            "state": "done",
            "finished": "2026-12-21T23:45:01Z"
          },
          {
            "id": "signing-changelog",
            "name": "Write the root CHANGELOG's Fixed entry",
            "state": "done",
            "finished": "2026-12-21T23:45:06Z"
          }
        ],
        "started": "2026-12-21T23:37:35Z",
        "finished": "2026-12-21T23:45:12Z",
        "report": "leaveTestPublicationsUnsigned() in PublicationDefaults.kt skips every Sign task of a module in a build whose scheduled publish tasks all go to the test repository; buildframework.publication calls it after addTestRepository(), which now reads the same derived task-name suffix. The plugin-module sample now holds a throwaway key: both snapshot publications and a 2.0.0 publication to the test repository carry no signature, and a 2.0.0 publishToMavenLocal signs every file of both publications. The root CHANGELOG has the Fixed entry. Runs: :build-logic:componentTest and :build-logic:gatingTest passed (64 and 48 tests); :test-harness:integrationTest --tests *PluginModuleConventionsIntegrationTest passed (10 tests)."
      },
      {
        "id": "test-sets",
        "name": "The test-set convention",
        "state": "done",
        "rows": [
          "markers-conventions"
        ],
        "brief": "Test sets work on a multiplatform module, and the five existing modules build as before.",
        "kind": "work",
        "steps": [
          {
            "id": "sets-convention",
            "name": "Rewrite buildframework.test-sets over the test source set of the module's kind",
            "state": "done",
            "finished": "2026-12-21T23:45:55Z"
          },
          {
            "id": "sets-extension",
            "name": "Read the test source set through a provider in TestSetsExtension and refuse a declaration without one",
            "state": "done",
            "finished": "2026-12-21T23:46:05Z"
          },
          {
            "id": "sets-existing-tests",
            "name": "Apply java first in TestSetsConventionComponentTest and NestedBuildTestsConventionComponentTest",
            "state": "done",
            "finished": "2026-12-21T23:47:53Z"
          },
          {
            "id": "sets-multiplatform-test",
            "name": "Write TestSetsMultiplatformConventionComponentTest",
            "state": "done",
            "finished": "2026-12-21T23:47:59Z"
          }
        ],
        "started": "2026-12-21T23:45:12Z",
        "finished": "2026-12-21T23:48:04Z",
        "report": "buildframework.test-sets no longer applies java: it serves the test source set of the module's kind, test with java or jvmTest with the Kotlin Multiplatform plugin, where it also registers a test task that depends on jvmTest. TestSetsExtension reads that source set through a provider and refuses a declaration without one, naming the project, after the duplicate check. Runs: :build-logic:componentTest, gatingTest and deterministicTest passed (70, 48 and 13 tests); :build-base:test, :build-jvm-library:test, :build-publishing:test, :build-catalog:check and :test-harness:test passed (56, 68, 231, 40 plus 18 gating, and 240 tests)."
      },
      {
        "id": "conventions",
        "name": "The markers' conventions",
        "state": "done",
        "rows": [
          "markers-conventions",
          "kotlin-java-levels",
          "js-compile-check",
          "root-pom",
          "markers-tests"
        ],
        "brief": "The three conventions, the multiplatform publication kind and the stdlib pin exist and are pinned by tests.",
        "kind": "work",
        "steps": [
          {
            "id": "conventions-pin",
            "name": "Add the markers' standard library to gradle/build.versions.toml and to the generated constants",
            "state": "done",
            "finished": "2026-12-21T23:48:33Z"
          },
          {
            "id": "conventions-constants",
            "name": "Add the multiplatform library's Java and Kotlin levels to RepositoryBuild",
            "state": "done",
            "finished": "2026-12-21T23:48:39Z"
          },
          {
            "id": "conventions-markers-line",
            "name": "Write buildframework.markers-line",
            "state": "done",
            "finished": "2026-12-21T23:51:02Z"
          },
          {
            "id": "conventions-multiplatform",
            "name": "Write buildframework.multiplatform-library",
            "state": "done",
            "finished": "2026-12-21T23:51:08Z"
          },
          {
            "id": "conventions-common-check",
            "name": "Write buildframework.common-check and VerifySharedSources, and switch off the warning for a JavaScript target with no environment",
            "state": "done",
            "finished": "2026-12-21T23:51:14Z"
          },
          {
            "id": "conventions-publication",
            "name": "Add the multiplatform kind to buildframework.publication, with themeDokka for both Kotlin plugins and dependOnJvmPublication",
            "state": "done",
            "finished": "2026-12-21T23:51:20Z"
          },
          {
            "id": "conventions-component",
            "name": "Write the five new component test classes",
            "state": "done",
            "finished": "2026-12-21T23:54:34Z"
          },
          {
            "id": "conventions-gating",
            "name": "Change ConventionIdsGatingTest, CatalogsGatingTest, ConventionsApplyGatingTest and the switches of RootBuildFilesGatingTest",
            "state": "done",
            "finished": "2026-12-21T23:54:41Z"
          },
          {
            "id": "conventions-sample",
            "name": "Add the multiplatform library sample and its deterministic case",
            "state": "done",
            "finished": "2026-12-21T23:57:55Z"
          },
          {
            "id": "conventions-integration",
            "name": "Write MultiplatformLibraryConventionsIntegrationTest",
            "state": "done",
            "finished": "2026-12-22T00:00:00Z"
          }
        ],
        "started": "2026-12-21T23:48:04Z",
        "finished": "2026-12-22T00:00:13Z",
        "report": "New conventions buildframework.markers-line, buildframework.multiplatform-library and buildframework.common-check, the task VerifySharedSources, the RepositoryBuild constants for Java 11 and Kotlin 2.3, the markers' standard library 2.3.0 in gradle/build.versions.toml with its BuildVersions constant, the switch for a JavaScript target with no environment in gradle.properties, and the multiplatform kind of buildframework.publication with themeDokka for both Kotlin plugins and the root POM rewritten to depend on the JVM artifact. Runs: :build-logic:componentTest, gatingTest and deterministicTest passed (95, 52 and 13 tests); the five consumers' tests passed (build-base 56, build-jvm-library 68, build-publishing 231, build-catalog 40, test-harness 241); :test-harness:deterministicTest passed (92); MultiplatformLibraryConventionsIntegrationTest passed (7), the configuration cache stored then reused."
      },
      {
        "id": "module",
        "name": "The markers module",
        "state": "done",
        "rows": [
          "markers-module",
          "js-compile-check",
          "markers-tests"
        ],
        "brief": "`markers-core` holds the annotation, builds, dumps its API and has the JavaScript check beside it.",
        "kind": "work",
        "steps": [
          {
            "id": "module-include",
            "name": "Include both modules in the settings and add markers-core to the API reference aggregate",
            "state": "done",
            "finished": "2026-12-22T00:00:51Z"
          },
          {
            "id": "module-script",
            "name": "Write markers-core/build.gradle.kts with the gating and component sets",
            "state": "done",
            "finished": "2026-12-22T00:01:33Z"
          },
          {
            "id": "module-annotation",
            "name": "Write SupportedExtension",
            "state": "done",
            "finished": "2026-12-22T00:01:39Z"
          },
          {
            "id": "module-dump",
            "name": "Write the API dump with apiDump",
            "state": "done",
            "finished": "2026-12-22T00:01:48Z"
          },
          {
            "id": "module-component",
            "name": "Write SupportedExtensionComponentTest",
            "state": "done",
            "finished": "2026-12-22T00:02:38Z"
          },
          {
            "id": "module-gating",
            "name": "Write PublishedMarkers, TestSetsGatingTest and MarkersPublicationGatingTest",
            "state": "done",
            "finished": "2026-12-22T00:02:46Z"
          },
          {
            "id": "module-check",
            "name": "Write markers-core-commoncheck/build.gradle.kts",
            "state": "done",
            "finished": "2026-12-22T00:03:24Z"
          },
          {
            "id": "module-root-test",
            "name": "Add both modules and the aggregate member to RootBuildFilesGatingTest",
            "state": "done",
            "finished": "2026-12-22T00:03:31Z"
          }
        ],
        "started": "2026-12-22T00:00:13Z",
        "finished": "2026-12-22T00:03:42Z",
        "report": "markers-core and markers-core-commoncheck are included, markers-core joins the root API reference aggregate. markers-core holds SupportedExtension in com.spartanlabs.annotation, its KDoc and annotations word for word from KotlinBottools; its script applies the five conventions in order, declares the gating and component sets and makes the generated POMs and module metadata inputs of the gating runs. The API dump holds the one annotation class. Runs: :markers-core:apiDump wrote markers-core/api/markers-core.api; :markers-core:check passed (apiCheck, detektMainJvm, detektTestJvm, jvmTest with 16 tests); :markers-core-commoncheck:check passed, verifySharedSources found 1 shared source file and compileKotlinJs ran with no Node.js or Yarn task; :build-logic:gatingTest passed (52)."
      },
      {
        "id": "consumers",
        "name": "The consumer proof",
        "state": "done",
        "rows": [
          "consumer-proofs"
        ],
        "brief": "Two Kotlin 2.2.0 consumers on Java 11 read the published files.",
        "kind": "work",
        "steps": [
          {
            "id": "consumers-sample",
            "name": "Write MarkersConsumers, the two consumers",
            "state": "done",
            "finished": "2026-12-22T00:04:00Z"
          },
          {
            "id": "consumers-wiring",
            "name": "Declare the e2e set and give e2eTest the published files and their version",
            "state": "done",
            "finished": "2026-12-22T00:04:13Z"
          },
          {
            "id": "consumers-test",
            "name": "Write MarkersConsumersEndToEndTest",
            "state": "done",
            "finished": "2026-12-22T00:05:34Z"
          }
        ],
        "started": "2026-12-22T00:03:42Z",
        "finished": "2026-12-22T00:05:40Z",
        "report": "The consumer proof: a nested build of two Kotlin 2.2.0 JVM consumers, one reading Gradle's module metadata and one only the POMs, compiles an interface marked with SupportedExtension for Java 11 with every warning an error, against the files markers-core publishes to its test repository. e2eTest publishes them first, has them as an input, and passes the repository and the version as system properties; markers-core declares the e2e set. Run: :markers-core:e2eTest passed (5 tests, the nested build in 36 s); markers-core's TestSetsGatingTest now expects component, e2e and gating."
      },
      {
        "id": "prose",
        "name": "The documents",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "README, changelogs and contributing say what the module is and promises.",
        "kind": "work",
        "steps": [
          {
            "id": "prose-readme",
            "name": "Write the README's markers section and its Building and Testing sentences",
            "state": "done",
            "finished": "2026-12-22T00:06:23Z"
          },
          {
            "id": "prose-changelog",
            "name": "Write markers-core/CHANGELOG.md",
            "state": "done",
            "finished": "2026-12-22T00:06:29Z"
          },
          {
            "id": "prose-contributing",
            "name": "Write CONTRIBUTING's part",
            "state": "done",
            "finished": "2026-12-22T00:06:35Z"
          }
        ],
        "started": "2026-12-22T00:05:40Z",
        "finished": "2026-12-22T00:06:41Z",
        "report": "The README has a section The markers after The version catalog: what SupportedExtension marks, the coordinates and the artifact a Gradle consumer and a POM reader each get, not yet published, the api snippet at 1.0.0, JVM only with more targets in #20, the own version line and changelog, and the promise of the two floors; Building names the markers' tests, the JavaScript compile and their API reference pages. markers-core/CHANGELOG.md is new, with its Unreleased Added entries. CONTRIBUTING has the markers' commands, three new conventions rows and the changed test-sets and publication rows, the section A multiplatform library, the stdlib pin under The catalogs, the two commit scopes and the floors rule under Versioning. The Testing figures wait for the measure of the verification stage."
      },
      {
        "id": "verification",
        "name": "The whole build",
        "state": "done",
        "rows": [
          "markers-module",
          "root-pom",
          "test-publication-signing",
          "consumer-proofs",
          "prose"
        ],
        "brief": "The full build, the nested-build sets, the aggregate and an isolated-projects publication pass.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "Run ./gradlew build",
            "state": "done",
            "finished": "2026-12-22T00:10:53Z"
          },
          {
            "id": "verify-logic",
            "name": "Run ./gradlew :build-logic:check",
            "state": "done",
            "finished": "2026-12-22T00:11:00Z"
          },
          {
            "id": "verify-docs",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml",
            "state": "done",
            "finished": "2026-12-22T00:11:12Z"
          },
          {
            "id": "verify-nested",
            "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
            "state": "done",
            "finished": "2026-12-22T00:26:33Z"
          },
          {
            "id": "verify-isolated",
            "name": "Publish markers-core to its test repository with isolated projects on",
            "state": "done",
            "finished": "2026-12-22T00:27:05Z"
          },
          {
            "id": "verify-measure",
            "name": "Measure build/testkit/home and the nested-build time, and correct the README and CONTRIBUTING figures if they moved",
            "state": "done",
            "finished": "2026-12-22T00:41:43Z"
          },
          {
            "id": "verify-versions",
            "name": "Confirm both version lines are 1.0.0-SNAPSHOT",
            "state": "done",
            "finished": "2026-12-22T00:27:12Z"
          }
        ],
        "started": "2026-12-22T00:06:41Z",
        "finished": "2026-12-22T00:41:50Z",
        "report": "./gradlew build passed (build-logic 160, build-base 56, build-jvm-library 68, build-publishing 231, build-catalog 40, test-harness 241, markers-core 16, the JavaScript compile of the shared sources); :build-logic:check passed (component 95, gating 52, deterministic 13); dokkaGeneratePublicationHtml passed with the markers-core pages; integrationTest e2eTest nonfunctionalTest --continue passed (integration: build-base 21, build-jvm-library 22, build-publishing 63, test-harness 41; markers-core e2e 5; test-harness nonfunctional 27); :markers-core:publishAllPublicationsToTestRepository with isolated projects passed twice, the cache reused, nothing signed; both version lines are 1.0.0-SNAPSHOT. Measured on an empty TestKit home: 11 min 40 s and 1448 MB, the README and CONTRIBUTING figures corrected to about 1.4 GB and about twelve minutes.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 6,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Make the four minor fixes",
          "state": "done",
          "started": "2026-12-22T15:17:36Z",
          "finished": "2026-12-22T15:30:38Z",
          "report": "The four minor fixes are in. The build ran 844 tests and the change's own tests 538, with no failure."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-22T19:04:16Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-21T17:24:44Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-21T17:24:44Z",
          "ended": "2026-12-21T18:16:31Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-21T17:24:44Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-21T17:24:44Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-21T17:24:44Z"
              },
              {
                "id": "write",
                "state": "todo"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Is #32, a test publication signed with the machine's own key, fixed inside #11?",
              "options": [
                "Yes, and #11 closes #32",
                "No, it stays with #12"
              ],
              "answer": "Yes, and #11 closes #32",
              "asked": "2026-12-21T18:16:31Z",
              "answered": "2026-12-21T21:47:31Z"
            },
            {
              "text": "Does the markers line promise its floor, Java 11 and code a Kotlin 2.2.0 compiler can read, for all of 1.x?",
              "options": [
                "Promise both",
                "State both as facts of the release, with no promise",
                "Promise Java 11 and state the Kotlin floor as a fact"
              ],
              "answer": "Promise both",
              "asked": "2026-12-21T18:16:31Z",
              "answered": "2026-12-21T21:47:31Z"
            }
          ]
        },
        {
          "since": "2026-12-21T21:47:31Z",
          "ended": "2026-12-21T23:18:12Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-21T23:16:21Z"
          },
          "detail": "The consequences record the markers' two publications and their promise, the test publications every published module leaves unsigned, what changes in the build and its tests, what the acceptance, site and release units take from this unit, the neighbouring issues, the landed units' rows and the follow-ups, four dated corrections to the design among them.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-21T17:24:44Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-21T17:24:44Z",
                "finished": "2026-12-21T22:14:59Z",
                "report": "The markers module's slice holds against the code as it is, its scope, seams and stability tier unchanged, with the fix that leaves test publications unsigned joining it and nothing outside the repository needing research."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-21T22:14:59Z",
                "finished": "2026-12-21T22:31:40Z",
                "report": "The draft plans the markers module as a multiplatform library with its JVM target, its conventions, the root POM's rewrite, the JavaScript compile check, the consumer proofs and the rule that leaves test publications unsigned, in seven stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-21T22:31:40Z",
                "finished": "2026-12-21T23:00:56Z",
                "report": "The check corrected the cause the plan gave for signed test publications and the file names the consumer proof reads, moved facts already established out of the assumptions, read the test repository's task suffix from one constant, removed an issue that is no unit of the design and named each stage's steps, and accepted the plan.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-21T23:00:56Z",
                "finished": "2026-12-21T23:16:21Z",
                "report": "The consequences record the markers' two publications and their promise, the test publications every published module leaves unsigned, what changes in the build and its tests, what the acceptance, site and release units take from this unit, the neighbouring issues, the landed units' rows and the follow-ups, four dated corrections to the design among them."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-21T23:16:21Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Are two more dated corrections added to the parent design: section 3, that A5 and A6 hold; section 6.2, that the multiplatform plugin needs no entry in the second catalog file?",
              "options": [
                "Add both",
                "Add only the section 3 note",
                "Add neither"
              ],
              "answer": "Add both",
              "asked": "2026-12-21T23:18:12Z",
              "answered": "2026-12-21T23:36:09Z"
            }
          ]
        },
        {
          "since": "2026-12-21T23:36:09Z",
          "ended": "2026-12-21T23:36:20Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-21T23:36:09Z"
          },
          "detail": "Answered: both dated corrections go into the parent design, section 3 for A5 and A6 and section 6.2 for the multiplatform plugin's catalog entry.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-21T17:24:44Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-21T17:24:44Z",
                "finished": "2026-12-21T22:14:59Z",
                "report": "The markers module's slice holds against the code as it is, its scope, seams and stability tier unchanged, with the fix that leaves test publications unsigned joining it and nothing outside the repository needing research."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-21T22:14:59Z",
                "finished": "2026-12-21T22:31:40Z",
                "report": "The draft plans the markers module as a multiplatform library with its JVM target, its conventions, the root POM's rewrite, the JavaScript compile check, the consumer proofs and the rule that leaves test publications unsigned, in seven stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-21T22:31:40Z",
                "finished": "2026-12-21T23:00:56Z",
                "report": "The check corrected the cause the plan gave for signed test publications and the file names the consumer proof reads, moved facts already established out of the assumptions, read the test repository's task suffix from one constant, removed an issue that is no unit of the design and named each stage's steps, and accepted the plan.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-21T23:00:56Z",
                "finished": "2026-12-21T23:16:21Z",
                "report": "The consequences record the markers' two publications and their promise, the test publications every published module leaves unsigned, what changes in the build and its tests, what the acceptance, site and release units take from this unit, the neighbouring issues, the landed units' rows and the follow-ups, four dated corrections to the design among them."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-21T23:16:21Z",
                "finished": "2026-12-21T23:36:20Z",
                "report": "The plan is accepted: the markers module in six stages, with the signing rule for test publications in the same change."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-21T23:36:20Z",
          "ended": "2026-12-21T23:37:35Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-21T23:36:20Z"
          },
          "detail": "The plan is accepted: the markers module in six stages, with the signing rule for test publications in the same change.",
          "branch": "feat/issue-11-markers"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-21T23:37:35Z",
          "ended": "2026-12-22T00:42:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T00:41:50Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "./gradlew build passed (build-logic 160, build-base 56, build-jvm-library 68, build-publishing 231, build-catalog 40, test-harness 241, markers-core 16, the JavaScript compile of the shared sources); :build-logic:check passed (component 95, gating 52, deterministic 13); dokkaGeneratePublicationHtml passed with the markers-core pages; integrationTest e2eTest nonfunctionalTest --continue passed (integration: build-base 21, build-jvm-library 22, build-publishing 63, test-harness 41; markers-core e2e 5; test-harness nonfunctional 27); :markers-core:publishAllPublicationsToTestRepository with isolated projects passed twice, the cache reused, nothing signed; both version lines are 1.0.0-SNAPSHOT. Measured on an empty TestKit home: 11 min 40 s and 1448 MB, the README and CONTRIBUTING figures corrected to about 1.4 GB and about twelve minutes.",
          "stages": [
            {
              "id": "signing",
              "name": "The signing rule",
              "state": "done",
              "rows": [
                "test-publication-signing",
                "prose"
              ],
              "brief": "A build that publishes only to the test repository signs nothing at any version, and the checks prove it.",
              "kind": "work",
              "steps": [
                {
                  "id": "signing-rule",
                  "name": "Write leaveTestPublicationsUnsigned and the derived suffix, and read the suffix in addTestRepository",
                  "state": "done",
                  "finished": "2026-12-21T23:39:29Z"
                },
                {
                  "id": "signing-hook",
                  "name": "Call the rule from buildframework.publication after the test repository",
                  "state": "done",
                  "finished": "2026-12-21T23:39:45Z"
                },
                {
                  "id": "signing-component",
                  "name": "Add the signing-rule region to PublicationConventionComponentTest",
                  "state": "done",
                  "finished": "2026-12-21T23:44:53Z"
                },
                {
                  "id": "signing-integration",
                  "name": "Give the plugin-module sample a throwaway key and add the two release-version builds to PluginModuleConventionsIntegrationTest",
                  "state": "done",
                  "finished": "2026-12-21T23:45:01Z"
                },
                {
                  "id": "signing-changelog",
                  "name": "Write the root CHANGELOG's Fixed entry",
                  "state": "done",
                  "finished": "2026-12-21T23:45:06Z"
                }
              ],
              "started": "2026-12-21T23:37:35Z",
              "finished": "2026-12-21T23:45:12Z",
              "report": "leaveTestPublicationsUnsigned() in PublicationDefaults.kt skips every Sign task of a module in a build whose scheduled publish tasks all go to the test repository; buildframework.publication calls it after addTestRepository(), which now reads the same derived task-name suffix. The plugin-module sample now holds a throwaway key: both snapshot publications and a 2.0.0 publication to the test repository carry no signature, and a 2.0.0 publishToMavenLocal signs every file of both publications. The root CHANGELOG has the Fixed entry. Runs: :build-logic:componentTest and :build-logic:gatingTest passed (64 and 48 tests); :test-harness:integrationTest --tests *PluginModuleConventionsIntegrationTest passed (10 tests)."
            },
            {
              "id": "test-sets",
              "name": "The test-set convention",
              "state": "done",
              "rows": [
                "markers-conventions"
              ],
              "brief": "Test sets work on a multiplatform module, and the five existing modules build as before.",
              "kind": "work",
              "steps": [
                {
                  "id": "sets-convention",
                  "name": "Rewrite buildframework.test-sets over the test source set of the module's kind",
                  "state": "done",
                  "finished": "2026-12-21T23:45:55Z"
                },
                {
                  "id": "sets-extension",
                  "name": "Read the test source set through a provider in TestSetsExtension and refuse a declaration without one",
                  "state": "done",
                  "finished": "2026-12-21T23:46:05Z"
                },
                {
                  "id": "sets-existing-tests",
                  "name": "Apply java first in TestSetsConventionComponentTest and NestedBuildTestsConventionComponentTest",
                  "state": "done",
                  "finished": "2026-12-21T23:47:53Z"
                },
                {
                  "id": "sets-multiplatform-test",
                  "name": "Write TestSetsMultiplatformConventionComponentTest",
                  "state": "done",
                  "finished": "2026-12-21T23:47:59Z"
                }
              ],
              "started": "2026-12-21T23:45:12Z",
              "finished": "2026-12-21T23:48:04Z",
              "report": "buildframework.test-sets no longer applies java: it serves the test source set of the module's kind, test with java or jvmTest with the Kotlin Multiplatform plugin, where it also registers a test task that depends on jvmTest. TestSetsExtension reads that source set through a provider and refuses a declaration without one, naming the project, after the duplicate check. Runs: :build-logic:componentTest, gatingTest and deterministicTest passed (70, 48 and 13 tests); :build-base:test, :build-jvm-library:test, :build-publishing:test, :build-catalog:check and :test-harness:test passed (56, 68, 231, 40 plus 18 gating, and 240 tests)."
            },
            {
              "id": "conventions",
              "name": "The markers' conventions",
              "state": "done",
              "rows": [
                "markers-conventions",
                "kotlin-java-levels",
                "js-compile-check",
                "root-pom",
                "markers-tests"
              ],
              "brief": "The three conventions, the multiplatform publication kind and the stdlib pin exist and are pinned by tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "conventions-pin",
                  "name": "Add the markers' standard library to gradle/build.versions.toml and to the generated constants",
                  "state": "done",
                  "finished": "2026-12-21T23:48:33Z"
                },
                {
                  "id": "conventions-constants",
                  "name": "Add the multiplatform library's Java and Kotlin levels to RepositoryBuild",
                  "state": "done",
                  "finished": "2026-12-21T23:48:39Z"
                },
                {
                  "id": "conventions-markers-line",
                  "name": "Write buildframework.markers-line",
                  "state": "done",
                  "finished": "2026-12-21T23:51:02Z"
                },
                {
                  "id": "conventions-multiplatform",
                  "name": "Write buildframework.multiplatform-library",
                  "state": "done",
                  "finished": "2026-12-21T23:51:08Z"
                },
                {
                  "id": "conventions-common-check",
                  "name": "Write buildframework.common-check and VerifySharedSources, and switch off the warning for a JavaScript target with no environment",
                  "state": "done",
                  "finished": "2026-12-21T23:51:14Z"
                },
                {
                  "id": "conventions-publication",
                  "name": "Add the multiplatform kind to buildframework.publication, with themeDokka for both Kotlin plugins and dependOnJvmPublication",
                  "state": "done",
                  "finished": "2026-12-21T23:51:20Z"
                },
                {
                  "id": "conventions-component",
                  "name": "Write the five new component test classes",
                  "state": "done",
                  "finished": "2026-12-21T23:54:34Z"
                },
                {
                  "id": "conventions-gating",
                  "name": "Change ConventionIdsGatingTest, CatalogsGatingTest, ConventionsApplyGatingTest and the switches of RootBuildFilesGatingTest",
                  "state": "done",
                  "finished": "2026-12-21T23:54:41Z"
                },
                {
                  "id": "conventions-sample",
                  "name": "Add the multiplatform library sample and its deterministic case",
                  "state": "done",
                  "finished": "2026-12-21T23:57:55Z"
                },
                {
                  "id": "conventions-integration",
                  "name": "Write MultiplatformLibraryConventionsIntegrationTest",
                  "state": "done",
                  "finished": "2026-12-22T00:00:00Z"
                }
              ],
              "started": "2026-12-21T23:48:04Z",
              "finished": "2026-12-22T00:00:13Z",
              "report": "New conventions buildframework.markers-line, buildframework.multiplatform-library and buildframework.common-check, the task VerifySharedSources, the RepositoryBuild constants for Java 11 and Kotlin 2.3, the markers' standard library 2.3.0 in gradle/build.versions.toml with its BuildVersions constant, the switch for a JavaScript target with no environment in gradle.properties, and the multiplatform kind of buildframework.publication with themeDokka for both Kotlin plugins and the root POM rewritten to depend on the JVM artifact. Runs: :build-logic:componentTest, gatingTest and deterministicTest passed (95, 52 and 13 tests); the five consumers' tests passed (build-base 56, build-jvm-library 68, build-publishing 231, build-catalog 40, test-harness 241); :test-harness:deterministicTest passed (92); MultiplatformLibraryConventionsIntegrationTest passed (7), the configuration cache stored then reused."
            },
            {
              "id": "module",
              "name": "The markers module",
              "state": "done",
              "rows": [
                "markers-module",
                "js-compile-check",
                "markers-tests"
              ],
              "brief": "`markers-core` holds the annotation, builds, dumps its API and has the JavaScript check beside it.",
              "kind": "work",
              "steps": [
                {
                  "id": "module-include",
                  "name": "Include both modules in the settings and add markers-core to the API reference aggregate",
                  "state": "done",
                  "finished": "2026-12-22T00:00:51Z"
                },
                {
                  "id": "module-script",
                  "name": "Write markers-core/build.gradle.kts with the gating and component sets",
                  "state": "done",
                  "finished": "2026-12-22T00:01:33Z"
                },
                {
                  "id": "module-annotation",
                  "name": "Write SupportedExtension",
                  "state": "done",
                  "finished": "2026-12-22T00:01:39Z"
                },
                {
                  "id": "module-dump",
                  "name": "Write the API dump with apiDump",
                  "state": "done",
                  "finished": "2026-12-22T00:01:48Z"
                },
                {
                  "id": "module-component",
                  "name": "Write SupportedExtensionComponentTest",
                  "state": "done",
                  "finished": "2026-12-22T00:02:38Z"
                },
                {
                  "id": "module-gating",
                  "name": "Write PublishedMarkers, TestSetsGatingTest and MarkersPublicationGatingTest",
                  "state": "done",
                  "finished": "2026-12-22T00:02:46Z"
                },
                {
                  "id": "module-check",
                  "name": "Write markers-core-commoncheck/build.gradle.kts",
                  "state": "done",
                  "finished": "2026-12-22T00:03:24Z"
                },
                {
                  "id": "module-root-test",
                  "name": "Add both modules and the aggregate member to RootBuildFilesGatingTest",
                  "state": "done",
                  "finished": "2026-12-22T00:03:31Z"
                }
              ],
              "started": "2026-12-22T00:00:13Z",
              "finished": "2026-12-22T00:03:42Z",
              "report": "markers-core and markers-core-commoncheck are included, markers-core joins the root API reference aggregate. markers-core holds SupportedExtension in com.spartanlabs.annotation, its KDoc and annotations word for word from KotlinBottools; its script applies the five conventions in order, declares the gating and component sets and makes the generated POMs and module metadata inputs of the gating runs. The API dump holds the one annotation class. Runs: :markers-core:apiDump wrote markers-core/api/markers-core.api; :markers-core:check passed (apiCheck, detektMainJvm, detektTestJvm, jvmTest with 16 tests); :markers-core-commoncheck:check passed, verifySharedSources found 1 shared source file and compileKotlinJs ran with no Node.js or Yarn task; :build-logic:gatingTest passed (52)."
            },
            {
              "id": "consumers",
              "name": "The consumer proof",
              "state": "done",
              "rows": [
                "consumer-proofs"
              ],
              "brief": "Two Kotlin 2.2.0 consumers on Java 11 read the published files.",
              "kind": "work",
              "steps": [
                {
                  "id": "consumers-sample",
                  "name": "Write MarkersConsumers, the two consumers",
                  "state": "done",
                  "finished": "2026-12-22T00:04:00Z"
                },
                {
                  "id": "consumers-wiring",
                  "name": "Declare the e2e set and give e2eTest the published files and their version",
                  "state": "done",
                  "finished": "2026-12-22T00:04:13Z"
                },
                {
                  "id": "consumers-test",
                  "name": "Write MarkersConsumersEndToEndTest",
                  "state": "done",
                  "finished": "2026-12-22T00:05:34Z"
                }
              ],
              "started": "2026-12-22T00:03:42Z",
              "finished": "2026-12-22T00:05:40Z",
              "report": "The consumer proof: a nested build of two Kotlin 2.2.0 JVM consumers, one reading Gradle's module metadata and one only the POMs, compiles an interface marked with SupportedExtension for Java 11 with every warning an error, against the files markers-core publishes to its test repository. e2eTest publishes them first, has them as an input, and passes the repository and the version as system properties; markers-core declares the e2e set. Run: :markers-core:e2eTest passed (5 tests, the nested build in 36 s); markers-core's TestSetsGatingTest now expects component, e2e and gating."
            },
            {
              "id": "prose",
              "name": "The documents",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "README, changelogs and contributing say what the module is and promises.",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-readme",
                  "name": "Write the README's markers section and its Building and Testing sentences",
                  "state": "done",
                  "finished": "2026-12-22T00:06:23Z"
                },
                {
                  "id": "prose-changelog",
                  "name": "Write markers-core/CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-22T00:06:29Z"
                },
                {
                  "id": "prose-contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-22T00:06:35Z"
                }
              ],
              "started": "2026-12-22T00:05:40Z",
              "finished": "2026-12-22T00:06:41Z",
              "report": "The README has a section The markers after The version catalog: what SupportedExtension marks, the coordinates and the artifact a Gradle consumer and a POM reader each get, not yet published, the api snippet at 1.0.0, JVM only with more targets in #20, the own version line and changelog, and the promise of the two floors; Building names the markers' tests, the JavaScript compile and their API reference pages. markers-core/CHANGELOG.md is new, with its Unreleased Added entries. CONTRIBUTING has the markers' commands, three new conventions rows and the changed test-sets and publication rows, the section A multiplatform library, the stdlib pin under The catalogs, the two commit scopes and the floors rule under Versioning. The Testing figures wait for the measure of the verification stage."
            },
            {
              "id": "verification",
              "name": "The whole build",
              "state": "done",
              "rows": [
                "markers-module",
                "root-pom",
                "test-publication-signing",
                "consumer-proofs",
                "prose"
              ],
              "brief": "The full build, the nested-build sets, the aggregate and an isolated-projects publication pass.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-22T00:10:53Z"
                },
                {
                  "id": "verify-logic",
                  "name": "Run ./gradlew :build-logic:check",
                  "state": "done",
                  "finished": "2026-12-22T00:11:00Z"
                },
                {
                  "id": "verify-docs",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml",
                  "state": "done",
                  "finished": "2026-12-22T00:11:12Z"
                },
                {
                  "id": "verify-nested",
                  "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
                  "state": "done",
                  "finished": "2026-12-22T00:26:33Z"
                },
                {
                  "id": "verify-isolated",
                  "name": "Publish markers-core to its test repository with isolated projects on",
                  "state": "done",
                  "finished": "2026-12-22T00:27:05Z"
                },
                {
                  "id": "verify-measure",
                  "name": "Measure build/testkit/home and the nested-build time, and correct the README and CONTRIBUTING figures if they moved",
                  "state": "done",
                  "finished": "2026-12-22T00:41:43Z"
                },
                {
                  "id": "verify-versions",
                  "name": "Confirm both version lines are 1.0.0-SNAPSHOT",
                  "state": "done",
                  "finished": "2026-12-22T00:27:12Z"
                }
              ],
              "started": "2026-12-22T00:06:41Z",
              "finished": "2026-12-22T00:41:50Z",
              "report": "./gradlew build passed (build-logic 160, build-base 56, build-jvm-library 68, build-publishing 231, build-catalog 40, test-harness 241, markers-core 16, the JavaScript compile of the shared sources); :build-logic:check passed (component 95, gating 52, deterministic 13); dokkaGeneratePublicationHtml passed with the markers-core pages; integrationTest e2eTest nonfunctionalTest --continue passed (integration: build-base 21, build-jvm-library 22, build-publishing 63, test-harness 41; markers-core e2e 5; test-harness nonfunctional 27); :markers-core:publishAllPublicationsToTestRepository with isolated projects passed twice, the cache reused, nothing signed; both version lines are 1.0.0-SNAPSHOT. Measured on an empty TestKit home: 11 min 40 s and 1448 MB, the README and CONTRIBUTING figures corrected to about 1.4 GB and about twelve minutes."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-22T00:42:10Z",
          "ended": "2026-12-22T00:59:00Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T00:42:10Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T00:59:00Z",
              "findings": {
                "test": 8,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 7
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/ca070e8d/tests/index.html",
              "note": "Changes requested: 8 findings, all on the tests (1 minor, 7 other), none on the code. They touch four Rows: test publications left unsigned, the markers' conventions, the JavaScript compile check and the annotation's and conventions' own tests. Every test the review ran passed, 490 of 490 in 68 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T01:38:35Z",
          "ended": "2026-12-22T01:55:26Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T01:38:35Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T01:55:26Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/949b5d33/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (4 other), none on the code. They touch three Rows: test publications left unsigned, the root POM's dependency on `markers-core-jvm` and the JavaScript compile check. Every test the review ran passed, 506 of 506 in 70 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T02:54:36Z",
          "ended": "2026-12-22T03:29:57Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T02:54:36Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T03:29:57Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 3
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/dda89436/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (1 minor, 3 other), none on the code. They touch three Rows: the module `markers-core` and `@SupportedExtension`, the JavaScript compile check and the annotation's and the conventions' own tests. Every test the review ran passed, 523 of 523 in 72 classes, before the Correction; the integration tests ran a second time after a JVM crash in one nested build stopped the first run."
            }
          ]
        },
        {
          "since": "2026-12-22T03:45:15Z",
          "ended": "2026-12-22T04:17:32Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T03:45:15Z",
            "note": "Quality Review 4: running"
          },
          "detail": "Quality Review 4 running.",
          "qa": [
            {
              "pass": 4,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T04:17:32Z",
              "findings": {
                "test": 6,
                "code": 1
              },
              "severity": {
                "minor": 5,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/f2745465/tests/index.html",
              "note": "Changes requested: 7 findings, 6 on the tests and 1 on the code (5 minor, 2 other). They touch three Rows: the annotation's and the conventions' own tests, test publications left unsigned and the root POM's dependency on `markers-core-jvm`. Every test the review ran passed, 528 of 528 in 72 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T05:30:54Z",
          "ended": "2026-12-22T06:21:04Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T05:30:54Z",
            "note": "Quality Review 5: running"
          },
          "detail": "Quality Review 5 running.",
          "qa": [
            {
              "pass": 5,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T06:21:04Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/1279cb9b/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (3 minor, 1 other), none on the code. They touch two Rows: the annotation's and the conventions' own tests and the JavaScript compile check. Every test the review ran passed, 534 of 534 in 73 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T14:56:29Z",
          "ended": "2026-12-22T15:17:36Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T14:56:29Z",
            "note": "Quality Review 6: running"
          },
          "detail": "Quality Review 6 running.",
          "qa": [
            {
              "pass": 6,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T15:17:36Z",
              "findings": {
                "test": 2,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/800cefaa/tests/index.html",
              "note": "Changes requested: 4 findings, 2 on the tests and 2 on the code (4 minor). They touch three Rows: the annotation's and the conventions' own tests, the JavaScript compile check and the markers' CHANGELOG, the README and CONTRIBUTING. Every test the review ran passed, 537 of 537 in 73 classes, before the Correction, whose minor fixes are made on the spot with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-22T00:59:00Z",
          "ended": "2026-12-22T01:38:35Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T00:59:00Z",
            "note": "Quality Review 1: changes-requested"
          },
          "detail": "Quality Review 1: changes requested, 8 findings (1 minor, 7 other; 8 test); a Correction, then the next review.",
          "remediation": {
            "pass": 1,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T00:59:00Z",
              "findings": {
                "test": 8,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 7
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/ca070e8d/tests/index.html",
              "note": "Changes requested: 8 findings, all on the tests (1 minor, 7 other), none on the code. They touch four Rows: test publications left unsigned, the markers' conventions, the JavaScript compile check and the annotation's and conventions' own tests. Every test the review ran passed, 490 of 490 in 68 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T01:55:26Z",
          "ended": "2026-12-22T02:16:08Z",
          "endedBy": "run-restarted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T01:55:26Z",
            "note": "Quality Review 2: changes-requested"
          },
          "detail": "Quality Review 2: changes requested, 4 findings (4 other; 4 test); a Correction, then the next review.",
          "remediation": {
            "pass": 2,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T01:55:26Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/949b5d33/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (4 other), none on the code. They touch three Rows: test publications left unsigned, the root POM's dependency on `markers-core-jvm` and the JavaScript compile check. Every test the review ran passed, 506 of 506 in 70 classes, before the Correction."
            }
          ],
          "outage": "The machine blue-screened while the fixes for review pass 2 were being checked."
        },
        {
          "since": "2026-12-22T02:22:05Z",
          "ended": "2026-12-22T02:54:36Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T02:54:08Z",
            "note": "Correction of Quality Review 2"
          },
          "detail": "All four test gaps are closed. From a clean tree the build ran 833 tests and the nested-build sets 191, with no failure.",
          "remediation": {
            "pass": 2,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T01:55:26Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/949b5d33/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (4 other), none on the code. They touch three Rows: test publications left unsigned, the root POM's dependency on `markers-core-jvm` and the JavaScript compile check. Every test the review ran passed, 506 of 506 in 70 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T03:29:57Z",
          "ended": "2026-12-22T03:45:15Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T03:44:56Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "All four test gaps are closed. The build ran 837 tests and the harness's integration set and the consumer proof 52, with no failure.",
          "remediation": {
            "pass": 3,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Close the four test gaps",
                "state": "done",
                "finished": "2026-12-22T03:44:56Z",
                "report": "All four test gaps are closed. The build ran 837 tests and the harness's integration set and the consumer proof 52, with no failure."
              },
              {
                "id": "review",
                "name": "Fourth review",
                "state": "current",
                "started": "2026-12-22T03:44:56Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T03:29:57Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 3
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/dda89436/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (1 minor, 3 other), none on the code. They touch three Rows: the module `markers-core` and `@SupportedExtension`, the JavaScript compile check and the annotation's and the conventions' own tests. Every test the review ran passed, 523 of 523 in 72 classes, before the Correction; the integration tests ran a second time after a JVM crash in one nested build stopped the first run."
            }
          ]
        },
        {
          "since": "2026-12-22T04:17:32Z",
          "ended": "2026-12-22T05:30:54Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T05:30:14Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Every loose check is tightened. The build ran 841 tests and the nested-build sets 194, with no failure.",
          "remediation": {
            "pass": 4,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Tighten the loose checks",
                "state": "done",
                "finished": "2026-12-22T05:30:14Z",
                "report": "Every loose check is tightened. The build ran 841 tests and the nested-build sets 194, with no failure."
              },
              {
                "id": "review",
                "name": "Fifth review",
                "state": "current",
                "started": "2026-12-22T05:30:14Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 4,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T04:17:32Z",
              "findings": {
                "test": 6,
                "code": 1
              },
              "severity": {
                "minor": 5,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/f2745465/tests/index.html",
              "note": "Changes requested: 7 findings, 6 on the tests and 1 on the code (5 minor, 2 other). They touch three Rows: the annotation's and the conventions' own tests, test publications left unsigned and the root POM's dependency on `markers-core-jvm`. Every test the review ran passed, 528 of 528 in 72 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T06:21:04Z",
          "ended": "2026-12-22T06:25:32Z",
          "endedBy": "run-restarted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T06:21:04Z",
            "note": "Quality Review 5: changes-requested"
          },
          "detail": "Quality Review 5: changes requested, 4 findings (3 minor, 1 other; 4 test); a Correction, then the next review.",
          "remediation": {
            "pass": 5,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 5,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T06:21:04Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/1279cb9b/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (3 minor, 1 other), none on the code. They touch two Rows: the annotation's and the conventions' own tests and the JavaScript compile check. Every test the review ran passed, 534 of 534 in 73 classes, before the Correction."
            }
          ],
          "outage": "the PC was shut down while the fifth review findings were being fixed"
        },
        {
          "since": "2026-12-22T14:36:03Z",
          "ended": "2026-12-22T14:56:29Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T14:56:08Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The four test findings are fixed. The build ran 843 tests and the nested-build sets 195 from an empty home in 11 min 2 s, with no failure.",
          "remediation": {
            "pass": 5,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fix the four test findings and measure again",
                "state": "done",
                "started": "2026-12-22T14:36:03Z",
                "finished": "2026-12-22T14:56:08Z",
                "report": "The four test findings are fixed. The build ran 843 tests and the nested-build sets 195 from an empty home in 11 min 2 s, with no failure."
              },
              {
                "id": "review",
                "name": "Sixth review",
                "state": "current",
                "started": "2026-12-22T14:56:08Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 5,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T06:21:04Z",
              "findings": {
                "test": 4,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/1279cb9b/tests/index.html",
              "note": "Changes requested: 4 findings, all on the tests (3 minor, 1 other), none on the code. They touch two Rows: the annotation's and the conventions' own tests and the JavaScript compile check. Every test the review ran passed, 534 of 534 in 73 classes, before the Correction."
            }
          ]
        },
        {
          "since": "2026-12-22T15:17:36Z",
          "ended": "2026-12-22T15:31:13Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T15:30:38Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The four minor fixes are in. The build ran 844 tests and the change's own tests 538, with no failure.",
          "remediation": {
            "pass": 6,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Make the four minor fixes",
                "state": "done",
                "started": "2026-12-22T15:17:36Z",
                "finished": "2026-12-22T15:30:38Z",
                "report": "The four minor fixes are in. The build ran 844 tests and the change's own tests 538, with no failure."
              }
            ]
          },
          "qa": [
            {
              "pass": 6,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T15:17:36Z",
              "findings": {
                "test": 2,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/11-markers/800cefaa/tests/index.html",
              "note": "Changes requested: 4 findings, 2 on the tests and 2 on the code (4 minor). They touch three Rows: the annotation's and the conventions' own tests, the JavaScript compile check and the markers' CHANGELOG, the README and CONTRIBUTING. Every test the review ran passed, 537 of 537 in 73 classes, before the Correction, whose minor fixes are made on the spot with no further review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-22T15:31:13Z",
          "ended": "2026-12-22T18:06:58Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-22T17:09:12Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T15:34:07Z",
                "finished": "2026-12-22T15:51:48Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T15:51:48Z",
                "finished": "2026-12-22T16:22:40Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-22T16:22:40Z",
                "finished": "2026-12-22T16:24:29Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T16:24:29Z",
                "finished": "2026-12-22T16:53:17Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-22T16:53:17Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T16:53:52Z",
                "finished": "2026-12-22T17:07:47Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-22T17:07:47Z",
                "finished": "2026-12-22T17:09:12Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "May the failed API docs check of pull request 50 be run again?",
              "options": [
                "Yes, run it again",
                "No"
              ],
              "answer": null,
              "asked": "2026-12-22T18:06:58Z",
              "answered": "2026-12-22T18:55:31Z"
            }
          ]
        }
      ],
      "landing": [
        {
          "since": "2026-12-22T18:55:31Z",
          "ended": "2026-12-22T18:58:46Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-22T18:55:31Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-22T18:58:46Z",
          "ended": "2026-12-22T19:04:16Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-22T18:59:57Z"
          },
          "detail": "Landed in PR #50."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T00:59:00Z",
        "findings": {
          "test": 8,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 7
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/11-markers/ca070e8d/tests/index.html",
        "note": "Changes requested: 8 findings, all on the tests (1 minor, 7 other), none on the code. They touch four Rows: test publications left unsigned, the markers' conventions, the JavaScript compile check and the annotation's and conventions' own tests. Every test the review ran passed, 490 of 490 in 68 classes, before the Correction."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T01:55:26Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 4
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/11-markers/949b5d33/tests/index.html",
        "note": "Changes requested: 4 findings, all on the tests (4 other), none on the code. They touch three Rows: test publications left unsigned, the root POM's dependency on `markers-core-jvm` and the JavaScript compile check. Every test the review ran passed, 506 of 506 in 70 classes, before the Correction."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T03:29:57Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 3
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/11-markers/dda89436/tests/index.html",
        "note": "Changes requested: 4 findings, all on the tests (1 minor, 3 other), none on the code. They touch three Rows: the module `markers-core` and `@SupportedExtension`, the JavaScript compile check and the annotation's and the conventions' own tests. Every test the review ran passed, 523 of 523 in 72 classes, before the Correction; the integration tests ran a second time after a JVM crash in one nested build stopped the first run."
      },
      {
        "pass": 4,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T04:17:32Z",
        "findings": {
          "test": 6,
          "code": 1
        },
        "severity": {
          "minor": 5,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/11-markers/f2745465/tests/index.html",
        "note": "Changes requested: 7 findings, 6 on the tests and 1 on the code (5 minor, 2 other). They touch three Rows: the annotation's and the conventions' own tests, test publications left unsigned and the root POM's dependency on `markers-core-jvm`. Every test the review ran passed, 528 of 528 in 72 classes, before the Correction."
      },
      {
        "pass": 5,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T06:21:04Z",
        "findings": {
          "test": 4,
          "code": 0
        },
        "severity": {
          "minor": 3,
          "other": 1
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/11-markers/1279cb9b/tests/index.html",
        "note": "Changes requested: 4 findings, all on the tests (3 minor, 1 other), none on the code. They touch two Rows: the annotation's and the conventions' own tests and the JavaScript compile check. Every test the review ran passed, 534 of 534 in 73 classes, before the Correction."
      },
      {
        "pass": 6,
        "verdict": "changes-requested",
        "date": "2026-12-22",
        "at": "2026-12-22T15:17:36Z",
        "findings": {
          "test": 2,
          "code": 2
        },
        "severity": {
          "minor": 4,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/11-markers/800cefaa/tests/index.html",
        "note": "Changes requested: 4 findings, 2 on the tests and 2 on the code (4 minor). They touch three Rows: the annotation's and the conventions' own tests, the JavaScript compile check and the markers' CHANGELOG, the README and CONTRIBUTING. Every test the review ran passed, 537 of 537 in 73 classes, before the Correction, whose minor fixes are made on the spot with no further review."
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
        "text": "Is #32, a test publication signed with the machine's own key, fixed inside #11?",
        "options": [
          "Yes, and #11 closes #32",
          "No, it stays with #12"
        ],
        "answer": "Yes, and #11 closes #32",
        "asked": "2026-12-21T18:16:31Z",
        "answered": "2026-12-21T21:47:31Z"
      },
      {
        "step": "plan",
        "text": "Does the markers line promise its floor, Java 11 and code a Kotlin 2.2.0 compiler can read, for all of 1.x?",
        "options": [
          "Promise both",
          "State both as facts of the release, with no promise",
          "Promise Java 11 and state the Kotlin floor as a fact"
        ],
        "answer": "Promise both",
        "asked": "2026-12-21T18:16:31Z",
        "answered": "2026-12-21T21:47:31Z"
      },
      {
        "step": "plan",
        "text": "Are two more dated corrections added to the parent design: section 3, that A5 and A6 hold; section 6.2, that the multiplatform plugin needs no entry in the second catalog file?",
        "options": [
          "Add both",
          "Add only the section 3 note",
          "Add neither"
        ],
        "answer": "Add both",
        "asked": "2026-12-21T23:18:12Z",
        "answered": "2026-12-21T23:36:09Z"
      },
      {
        "step": "document",
        "text": "May the failed API docs check of pull request 50 be run again?",
        "options": [
          "Yes, run it again",
          "No"
        ],
        "answer": null,
        "asked": "2026-12-22T18:06:58Z",
        "answered": "2026-12-22T18:55:31Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-21T18:16:31Z",
        "ended": "2026-12-21T21:47:31Z",
        "by": "halted"
      },
      {
        "step": "plan",
        "since": "2026-12-21T23:18:12Z",
        "ended": "2026-12-21T23:36:09Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-22T18:06:58Z",
        "ended": "2026-12-22T18:55:31Z",
        "by": "halted"
      }
    ],
    "outages": [
      {
        "step": "remediation",
        "since": "2026-12-22T02:16:08Z",
        "ended": "2026-12-22T02:22:05Z",
        "reason": "The machine blue-screened while the fixes for review pass 2 were being checked."
      },
      {
        "step": "remediation",
        "since": "2026-12-22T06:25:32Z",
        "ended": "2026-12-22T14:36:03Z",
        "reason": "the PC was shut down while the fifth review findings were being fixed"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-22T15:34:07Z",
          "finished": "2026-12-22T15:51:48Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-22T15:51:48Z",
          "finished": "2026-12-22T16:22:40Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-22T16:22:40Z",
          "finished": "2026-12-22T16:24:29Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-22T16:24:29Z",
          "finished": "2026-12-22T16:53:17Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-22T16:53:17Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-22T16:53:52Z",
          "finished": "2026-12-22T17:07:47Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-22T17:07:47Z",
          "finished": "2026-12-22T17:09:12Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-21",
      "ref": "../architecture.md#67-the-markers-markers-core-markers-core-commoncheck",
      "note": "The parent's design of the markers and its research on publishing a multiplatform library with one JVM target, checked against the code at the baseline: no project of the build is a markers module, `gradle.properties` already declares the markers' version line, and `build-logic`'s publication convention gives a publication only to a Gradle plugin module or a catalog. The research built and ran nothing, so the root-POM rewrite and the reading by a Kotlin 2.2.0 compiler are this unit's tests to prove."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit ninth in the landing order, after the repository's own build and the test harness, with the modules of its section 6.7, the fallbacks of assumptions A5 and A6 in its section 3, and the alternatives its section 10 and the research on the markers' publication weighed."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-21",
      "ref": "plan.md",
      "note": "A plan in six stages and a verification: the rule that leaves test publications unsigned, fixing #32 in the same change; the test-set convention served on a multiplatform module; the markers' three conventions and the multiplatform publication kind; the module with its annotation and API dump; the consumer proof; and the documents. Its check corrected the cause given for signed test publications and the file names the consumer proof reads, and read the test repository's task suffix from one constant. No version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-22",
      "ref": "PR #50",
      "note": "merged as aa4fb16"
    }
  ],
  "trail": [
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (two answers on the scope and the promises of the markers module)"
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The markers module's slice holds against the code as it is, its scope, seams and stability tier unchanged, with the fix that leaves test publications unsigned joining it and nothing outside the repository needing research."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft plans the markers module as a multiplatform library with its JVM target, its conventions, the root POM's rewrite, the JavaScript compile check, the consumer proofs and the rule that leaves test publications unsigned, in seven stages."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check corrected the cause the plan gave for signed test publications and the file names the consumer proof reads, moved facts already established out of the assumptions, read the test repository's task suffix from one constant, removed an issue that is no unit of the design and named each stage's steps, and accepted the plan."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record the markers' two publications and their promise, the test publications every published module leaves unsigned, what changes in the build and its tests, what the acceptance, site and release units take from this unit, the neighbouring issues, the landed units' rows and the follow-ups, four dated corrections to the design among them."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (an answer on two dated corrections to the parent design)"
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Branch `feat/issue-11-markers` cut; implementation starts at signing"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "signing done; test-sets current: The test-set convention"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "test-sets done; conventions current: The markers' conventions"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "conventions done; module current: The markers module"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "module done; consumers current: The consumer proof"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "consumers done; prose current: The documents"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "prose done; verification current: The whole build"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: changes requested, 8 findings (1 minor, 7 other; 8 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: changes requested, 4 findings (4 other; 4 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 2"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: changes requested, 4 findings (1 minor, 3 other; 4 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; Fourth review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 4: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 4: changes requested, 7 findings (5 minor, 2 other; 6 test, 1 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 4: 1 stage done; Fifth review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 5: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 5: changes requested, 4 findings (3 minor, 1 other; 4 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 5: Fix the four test findings and measure again current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 5: 1 stage done; Sixth review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 6: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 6: changes requested, 4 findings (4 minor; 2 test, 2 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 6: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: 0 of 7 stages done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (The landing waits on you: may the API docs check of pull request 50, which Maven Central refused with HTTP 429, be run again?)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landed in PR #50, merge aa4fb16",
      "ref": "PR #50"
    }
  ],
  "rows": [
    {
      "id": "markers-module",
      "group": "Code",
      "name": "The module `markers-core` and `@SupportedExtension`",
      "system": "markers",
      "where": "markers-core/, settings.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "No module holds the organization's markers. `@SupportedExtension` exists three times, in three packages, and none of the build's five projects is `markers-core`, though `gradle.properties` already declares the markers' version line for it.",
        "evidence": [
          "`settings.gradle.kts:23-28` — the build's five projects, `markers-core` not among them",
          "`gradle.properties:8-9` — the markers line, `markersVersion`, set for `markers-core` alone",
          "#1's `architecture.md:132-136` — the three copies of `@SupportedExtension`, in KotlinBottools, MyGameTools and GeneralTools, GeneralTools' without the `CONSTRUCTOR` target",
          "#1's `architecture.md:545-548` — `markers-core`: Kotlin Multiplatform, one `jvm()` target, sources in `commonMain`, package `com.spartanlabs.annotation`, on the markers' version line",
          "#1's `consequences.md:23` — what `markers-core` and `markers-core-jvm` publish"
        ],
        "source": "../architecture.md §6.7",
        "link": "../architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
      },
      "options": [
        {
          "id": "multiplatform-one-jvm-target",
          "name": "A Kotlin Multiplatform `markers-core` with one JVM target, on its own version line",
          "verdict": "accepted",
          "summary": "`@SupportedExtension` alone, in KotlinBottools' shape, in the package `com.spartanlabs.annotation`, its sources in `commonMain`.",
          "why": "Targets can be added later with no change for its users, and no plugin module depends on the markers, so the two version lines share nothing.",
          "source": "../architecture.md §6.7",
          "link": "../architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
        },
        {
          "id": "jvm-only-artifact",
          "name": "A separate JVM-only markers artifact",
          "verdict": "declined",
          "why": "Adding targets later would change what its users depend on.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`markers-core` is a Kotlin Multiplatform library with the single target `jvm()`, directly under the repository root.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `markers-core` is a project of the root build, directly under the repository root in a directory of the same name, with the coordinates `io.github.spartanlaboratories:markers-core:<markers version>`. It is a Kotlin Multiplatform library with the single target `jvm()`. It publishes two publications: `kotlinMultiplatform`, artifact `markers-core`, and `jvm`, artifact `markers-core-jvm`. Its version is `markersVersion` of the root `gradle.properties` (`1.0.0-SNAPSHOT`), set by a convention, not by the module. · The annotation. `com.spartanlabs.annotation.SupportedExtension`, in …",
              "hash": "bf0ec07c3bb0"
            }
          },
          {
            "text": "The module publishes two publications, `markers-core` and `markers-core-jvm`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `markers-core` is a project of the root build, directly under the repository root in a directory of the same name, with the coordinates `io.github.spartanlaboratories:markers-core:<markers version>`. It is a Kotlin Multiplatform library with the single target `jvm()`. It publishes two publications: `kotlinMultiplatform`, artifact `markers-core`, and `jvm`, artifact `markers-core-jvm`. Its version is `markersVersion` of the root `gradle.properties` (`1.0.0-SNAPSHOT`), set by a convention, not by the module. · The annotation. `com.spartanlabs.annotation.SupportedExtension`, in …",
              "hash": "bf0ec07c3bb0"
            }
          },
          {
            "text": "`com.spartanlabs.annotation.SupportedExtension` is KotlinBottools' annotation word for word, KDoc included.",
            "ref": "plan.md#67-markers-core-sources-and-the-api-dump-new",
            "excerpt": {
              "ref": "plan.md#67-markers-core-sources-and-the-api-dump-new",
              "heading": "6.7 `markers-core` sources and the API dump (new)",
              "paragraph": "`markers-core/src/commonMain/kotlin/com/spartanlabs/annotation/SupportedExtension.kt`:",
              "hash": "49ec062d6f7d"
            }
          },
          {
            "text": "The module's version is `markersVersion`, which `buildframework.markers-line` sets before the publication convention reads it.",
            "ref": "plan.md#51-the-conventions-and-their-order",
            "excerpt": {
              "ref": "plan.md#51-the-conventions-and-their-order",
              "heading": "5.1 The conventions and their order",
              "paragraph": "`markers-core/build.gradle.kts` applies, in this order: `buildframework.markers-line`, `buildframework.multiplatform-library`, `buildframework.test-sets`, `buildframework.nested-build-tests`, `buildframework.publication`.",
              "hash": "2c5eb0e8614c"
            }
          },
          {
            "text": "`check` compares the module's API with the committed dump `markers-core/api/markers-core.api`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `markers-core` is a project of the root build, directly under the repository root in a directory of the same name, with the coordinates `io.github.spartanlaboratories:markers-core:<markers version>`. It is a Kotlin Multiplatform library with the single target `jvm()`. It publishes two publications: `kotlinMultiplatform`, artifact `markers-core`, and `jvm`, artifact `markers-core-jvm`. Its version is `markersVersion` of the root `gradle.properties` (`1.0.0-SNAPSHOT`), set by a convention, not by the module. · The annotation. `com.spartanlabs.annotation.SupportedExtension`, in …",
              "hash": "bf0ec07c3bb0"
            }
          },
          {
            "text": "The annotation's name, package, targets and retention, and the two coordinates, are Stable Core on the markers' version line.",
            "ref": "plan.md#59-stability-tiers",
            "excerpt": {
              "ref": "plan.md#59-stability-tiers",
              "heading": "5.9 Stability tiers",
              "paragraph": "",
              "hash": "6b8f0ccebdbd"
            }
          }
        ],
        "defense": "The module is a plain multiplatform library: everything that is not the annotation or its own tests is a convention of `build-logic`, so its script holds only its plugins, its POM text, its test sets and the wiring of the files its tests read. The annotation moves over unchanged but for its package, so each library's later move is a change of import alone.",
        "steps": [
          {
            "id": "module-include",
            "what": "Include `markers-core` and `markers-core-commoncheck` in the settings, and add `markers-core` to the root API reference as its fourth member.",
            "files": [
              "settings.gradle.kts",
              "build.gradle.kts"
            ],
            "check": "`RootBuildFilesGatingTest` passes with the new includes and aggregate member",
            "link": "plan.md#61-settingsgradlekts-and-buildgradlekts-changed"
          },
          {
            "id": "module-script",
            "what": "Write the module's script: the five conventions in their order, the POM's name and description, the gating and component sets and the files the gating tests read.",
            "files": [
              "markers-core/build.gradle.kts"
            ],
            "check": "`./gradlew :markers-core:check` runs the declared sets",
            "link": "plan.md#66-markers-corebuildgradlekts-new"
          },
          {
            "id": "module-annotation",
            "what": "Write `SupportedExtension` in `commonMain`, KotlinBottools' annotations and KDoc with the organization's package.",
            "files": [
              "markers-core/src/commonMain/kotlin/com/spartanlabs/annotation/SupportedExtension.kt"
            ],
            "check": "the module compiles in explicit API mode and Dokka renders the KDoc with no warning",
            "link": "plan.md#67-markers-core-sources-and-the-api-dump-new"
          },
          {
            "id": "module-dump",
            "what": "Write the API dump with `apiDump`, then read it.",
            "files": [
              "markers-core/api/markers-core.api"
            ],
            "check": "`apiCheck` passes under `check`",
            "link": "plan.md#67-markers-core-sources-and-the-api-dump-new"
          },
          {
            "id": "module-root-test",
            "what": "Add both modules and the aggregate member to the root build files' gating test.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest` passes",
            "link": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness"
          }
        ],
        "tests": [
          "gating — `MarkersPublicationGatingTest`, new: the POM names and descriptions, and the published version is `markersVersion`",
          "gating — `TestSetsGatingTest`, new: the module's set folders are exactly the sets its script declares",
          "gating — `RootBuildFilesGatingTest`, changed: the include list gains both modules, and the API reference has four members"
        ],
        "risks": [
          "A detekt finding in the annotation file or the module's tests fails `check`; the baseline is the one the plugin modules share.",
          "Dokka fails a publication on a warning, so the annotation's KDoc has to render clean."
        ],
        "source": "plan.md §1, §5.1, §5.9, §6.1, §6.6, §6.7",
        "link": "plan.md#1-requirements"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Added `markers-core` directly under the repository root as a Kotlin Multiplatform library with the single target `jvm()`, included in `settings.gradle.kts` beside its check module.",
            "state": "as-planned"
          },
          {
            "text": "Published `markers-core` and `markers-core-jvm`: the module's publication to the test repository writes both, and the verification ran it twice with isolated projects, the first run storing the configuration cache and the second reusing it. The root's sources jar holds a manifest alone, Kotlin's output for a library with one target; the shared sources are in `markers-core-jvm`'s sources jar.",
            "state": "amended",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.",
              "hash": "06e8c00ab98d"
            }
          },
          {
            "text": "Wrote `com.spartanlabs.annotation.SupportedExtension` as KotlinBottools' annotation, its annotations word for word and its KDoc with one sentence more at the end, on what the binary retention means, as the module's one source.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The annotation's KDoc has one sentence more. Section 1, requirement 2, and section 6.7 give the annotation the KDoc of KotlinBottools' copy word for word. The KDoc ends with one sentence that copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\" It says what the binary retention means for a reader of the KDoc and the API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape …",
              "hash": "866c5005a39d"
            }
          },
          {
            "text": "Applied `buildframework.markers-line` first in the module's script, before `buildframework.publication`, so the module's version is `markersVersion`, `1.0.0-SNAPSHOT`.",
            "state": "as-planned"
          },
          {
            "text": "Committed the dump `markers-core/api/markers-core.api`, which holds the one annotation class, and the module's `check` compares its API with it.",
            "state": "as-planned"
          },
          {
            "text": "Made the annotation's name, package, targets and retention, and the two coordinates, Stable Core on the markers' version line in the README and `markers-core/CHANGELOG.md`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The root publication's sources jar, one of the published files plan 2.3 lists for the root, holds a manifest alone; the shared sources are in `markers-core-jvm`'s sources jar.",
            "why": "That is Kotlin's output for a library with one target: with a second target, a JavaScript one tried in a copy of the repository, the root's sources jar holds `commonMain` too.",
            "when": "The Correction after Quality Review 4",
            "ref": "consequences.md#1-published-artifacts",
            "link": "consequences.md#1-published-artifacts"
          },
          {
            "what": "The annotation's KDoc ends with one sentence KotlinBottools' copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\"",
            "why": "It says what the binary retention means for a reader of the KDoc and the API reference; the rest of the text is KotlinBottools', and `SupportedExtensionComponentTest` pins the retention.",
            "when": "The Document step",
            "ref": "final-implementation.md#deviations",
            "link": "../architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
          }
        ]
      }
    },
    {
      "id": "root-pom",
      "group": "Code",
      "name": "The root POM's dependency on `markers-core-jvm`",
      "system": "markers",
      "where": "markers-core/, build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing writes the dependency a consumer that reads only the POM needs. A multiplatform library's root POM names no `-jvm` artifact, neither the Kotlin plugin, the publishing plugin nor Gradle has an option that adds one, and Gradle's only hook for a POM's dependencies is `withXml`.",
        "evidence": [
          "#1's `research/markers-multiplatform-publication.md:68-84` — nothing in the Kotlin plugin 2.5.0, `com.vanniktech.maven.publish` 0.37.0 or Gradle rewrites the root POM",
          "#1's `research/markers-multiplatform-publication.md:85-110` — Okio and AndroidX annotation both rewrite it",
          "#1's `research/markers-multiplatform-publication.md:111-120` — the rewrite has to read `markers-core-jvm`'s coordinates after the publishing plugin sets them",
          "#1's `architecture.md:201` — assumption A5: the rewrite works with the configuration cache",
          "`gradle.properties:18-19` — this build stores and reuses the configuration cache"
        ],
        "source": "../research/markers-multiplatform-publication.md",
        "link": "../research/markers-multiplatform-publication.md#bottom-line"
      },
      "options": [
        {
          "id": "root-pom-withxml",
          "name": "The root publication's POM rewritten with `pom.withXml`, as Okio and AndroidX annotation do",
          "verdict": "accepted",
          "summary": "One compile-scope dependency on `markers-core-jvm`, its coordinates captured as strings once the publishing plugin has set them; the root's module metadata already sends Gradle consumers to the `-jvm` module.",
          "why": "It keeps both coordinates and lets targets be added later, and no plugin offers another way.",
          "source": "../research/markers-multiplatform-publication.md, Recommendation",
          "link": "../research/markers-multiplatform-publication.md#recommendation-for-this-repo"
        },
        {
          "id": "cache-incompatible-publication",
          "name": "The markers' publication tasks declared incompatible with the configuration cache",
          "verdict": "deferred",
          "why": "Assumption A5's fallback, taken only if the rewrite fails with the configuration cache; it would affect this repository's build alone, and the unit's tests settle it.",
          "source": "../architecture.md §3",
          "link": "../architecture.md#3-assumptions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`dependOnJvmPublication()` rewrites the root POM with `pom.withXml` to hold exactly one dependency, `markers-core-jvm` at the module's version, scope `compile`.",
            "ref": "plan.md#53-the-root-pom-and-the-jvm-pom",
            "excerpt": {
              "ref": "plan.md#53-the-root-pom-and-the-jvm-pom",
              "heading": "5.3 The root POM and the JVM POM",
              "paragraph": "Kotlin writes the root `markers-core` POM with no dependency; a consumer that reads only the POM would resolve an empty artifact. `Project.dependOnJvmPublication()` rewrites it: in `afterEvaluate` it reads `groupId`, `artifactId` and `version` of the `jvm` publication into strings, and `pom.withXml` on `kotlinMultiplatform` removes every `dependencies` child of the root node and appends one `dependency` (`groupId`, `artifactId` `markers-core-jvm`, `version`, scope `compile`). Capturing strings only keeps the lambda configuration-cache safe. The `.module` file is not touched: it already sends …",
              "hash": "da27870f6804"
            }
          },
          {
            "text": "The rewrite captures the JVM publication's coordinates as strings in `afterEvaluate`, so the configuration cache stores and reuses it.",
            "ref": "plan.md#53-the-root-pom-and-the-jvm-pom",
            "excerpt": {
              "ref": "plan.md#53-the-root-pom-and-the-jvm-pom",
              "heading": "5.3 The root POM and the JVM POM",
              "paragraph": "Kotlin writes the root `markers-core` POM with no dependency; a consumer that reads only the POM would resolve an empty artifact. `Project.dependOnJvmPublication()` rewrites it: in `afterEvaluate` it reads `groupId`, `artifactId` and `version` of the `jvm` publication into strings, and `pom.withXml` on `kotlinMultiplatform` removes every `dependencies` child of the root node and appends one `dependency` (`groupId`, `artifactId` `markers-core-jvm`, `version`, scope `compile`). Capturing strings only keeps the lambda configuration-cache safe. The `.module` file is not touched: it already sends …",
              "hash": "da27870f6804"
            }
          },
          {
            "text": "The root module metadata stays as Kotlin writes it, since it already sends a Gradle consumer to `markers-core-jvm`.",
            "ref": "plan.md#53-the-root-pom-and-the-jvm-pom",
            "excerpt": {
              "ref": "plan.md#53-the-root-pom-and-the-jvm-pom",
              "heading": "5.3 The root POM and the JVM POM",
              "paragraph": "Kotlin writes the root `markers-core` POM with no dependency; a consumer that reads only the POM would resolve an empty artifact. `Project.dependOnJvmPublication()` rewrites it: in `afterEvaluate` it reads `groupId`, `artifactId` and `version` of the `jvm` publication into strings, and `pom.withXml` on `kotlinMultiplatform` removes every `dependencies` child of the root node and appends one `dependency` (`groupId`, `artifactId` `markers-core-jvm`, `version`, scope `compile`). Capturing strings only keeps the lambda configuration-cache safe. The `.module` file is not touched: it already sends …",
              "hash": "da27870f6804"
            }
          }
        ],
        "defense": "Kotlin writes the root POM with no dependency, so a consumer that reads only the POM would resolve an empty artifact. One rewrite of the POM alone gives it the JVM artifact and leaves the module metadata, which already serves a Gradle consumer, as it is. A trial build on the baseline showed the configuration cache stored and then reused with the rewrite in place, so the cache-incompatible fallback is not needed.",
        "steps": [
          {
            "id": "conventions-publication",
            "what": "Add `dependOnJvmPublication()` to `PublicationDefaults.kt` and call it from the multiplatform kind of `buildframework.publication`.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "the generated root POM holds the one dependency, in `MultiplatformPublicationComponentTest`",
            "link": "plan.md#64-publicationdefaultskt-changed"
          }
        ],
        "tests": [
          "gating — `MarkersPublicationGatingTest`, new: the root POM holds exactly one dependency, `markers-core-jvm` at the module's version, scope `compile`, and the root module metadata sends the JVM variants to `markers-core-jvm`",
          "component — `MultiplatformPublicationComponentTest`, new: the generated root POM holds the one dependency",
          "integration — `MultiplatformLibraryConventionsIntegrationTest`, new: two publications, the configuration cache stored, then reused, and the root POM's one dependency"
        ],
        "risks": [
          "The rewrite's `afterEvaluate` has to run after the JVM publication has its coordinates; the gating test reads the generated POM, so a wrong order fails visibly."
        ],
        "source": "plan.md §5.3, §6.4",
        "link": "plan.md#53-the-root-pom-and-the-jvm-pom"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Wrote `dependOnJvmPublication()` in `PublicationDefaults.kt`, called by the multiplatform kind of `buildframework.publication`: it rewrites the root publication's POM with `pom.withXml` to hold one dependency, the JVM artifact at the module's version, scope `compile`, replacing the shared sources' own `kotlin-stdlib` at scope `runtime` that Kotlin writes there.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The annotation's KDoc has one sentence more. Section 1, requirement 2, and section 6.7 give the annotation the KDoc of KotlinBottools' copy word for word. The KDoc ends with one sentence that copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\" It says what the binary retention means for a reader of the KDoc and the API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape …",
              "hash": "866c5005a39d"
            }
          },
          {
            "text": "Captured the `jvm` publication's group, artifact and version as strings in `afterEvaluate`; a published multiplatform sample stored the configuration cache, then reused it, and so did the module's own publication with isolated projects.",
            "state": "as-planned"
          },
          {
            "text": "Left the root module metadata as Kotlin writes it; its JVM variants send a Gradle consumer to `markers-core-jvm`.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Kotlin writes the root publication's POM with the shared sources' own dependency, `kotlin-stdlib` at scope `runtime`, and none on the JVM artifact, where the plan says it writes no dependency; the rewrite, as planned, replaces it, and `dependOnJvmPublication()`'s KDoc says what Kotlin writes.",
            "why": "The plan's premise about the POM Kotlin writes was wrong; what the rewrite leaves, the one dependency on the JVM artifact, is the plan's.",
            "when": "The Correction after Quality Review 3",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "kotlin-java-levels",
      "group": "Code",
      "name": "Java 11, language and API version 2.3, the standard library at 2.3.0",
      "system": "markers",
      "where": "markers-core/, build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "A Kotlin 2.2.0 consumer cannot read what this build compiles by default. The build compiles with Kotlin 2.5.0, whose default language version and standard library a 2.2.0 compiler cannot read, the Kotlin plugin sets no Java version on a multiplatform JVM target, and the one floor `build-logic` holds is the plugin modules' 17.",
        "evidence": [
          "`gradle/libs.versions.toml:6` — Kotlin 2.5.0",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:17-21` — the plugin modules' Java floor, 17, the only floor the conventions hold",
          "#1's `architecture.md:388` — the markers' floor is 11",
          "#1's `research/markers-multiplatform-publication.md:157-188` — language version 2.3 is the lowest the 2.5.0 compiler takes without a warning, and a 2.2.0 compiler reads its metadata",
          "#1's `research/markers-multiplatform-publication.md:189-205` — the Kotlin plugin's own standard library, at 2.5.0, lands in the published requirements unless one is declared",
          "`gradle.properties:14-16` — the Kotlin plugin adds no standard library here: each convention declares the one it wants",
          "#1's `research/markers-multiplatform-publication.md:206-217` — the Kotlin plugin never sets `org.gradle.jvm.version` on a multiplatform JVM target"
        ],
        "source": "../architecture.md §6.7",
        "link": "../architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
      },
      "options": [
        {
          "id": "levels-2-3",
          "name": "Language and API version 2.3, the standard library pinned at 2.3.0, Java 11 set by hand on the JVM target",
          "verdict": "accepted",
          "summary": "A consumer on Kotlin 2.2.0 resolves the standard library 2.3.0 through the markers.",
          "why": "2.3 is the lowest value the 2.5.0 compiler takes without a deprecation warning, and a Kotlin 2.2.0 compiler reads its metadata.",
          "source": "../research/markers-multiplatform-publication.md, Recommendation",
          "link": "../research/markers-multiplatform-publication.md#recommendation-for-this-repo"
        },
        {
          "id": "levels-2-2",
          "name": "Language and API version 2.2 with the standard library at 2.2.0",
          "verdict": "deferred",
          "why": "Assumption A6's fallback, taken only if a Kotlin 2.2.0 compiler on Java 11 cannot compile against the 2.3 publication: 2.2 is deprecated on Kotlin 2.5.0, and the build would carry its warning until the value is removed.",
          "source": "../architecture.md §3",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "plugin-default-stdlib",
          "name": "The Kotlin plugin's own standard library, at 2.5.0",
          "verdict": "declined",
          "why": "It lands in the published POM and module as a requirement and moves a Kotlin 2.2.0 consumer to a standard library its compiler cannot read.",
          "source": "../research/markers-multiplatform-publication.md, Pitfalls and regrets",
          "link": "../research/markers-multiplatform-publication.md#pitfalls-and-regrets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The main compilation targets Java 11, with `jvmTarget` 11 and `-Xjdk-release=11`.",
            "ref": "plan.md#52-the-two-floors",
            "excerpt": {
              "ref": "plan.md#52-the-two-floors",
              "heading": "5.2 The two floors",
              "paragraph": "The stdlib is declared, because Kotlin's default stdlib dependency is replaced by a declared one and the repository turns the default off (`gradle.properties:16`). A consumer on Kotlin 2.2.0 whose own stdlib is lower resolves the markers' 2.3.0 through the metadata. · The test compilation asks for the toolchain's level (21), not 11: the harness's variants are Java 17, and a test class path that asks for 11 would not resolve them. The floor is a promise of the main compilation. · Why not language 2.2. On Kotlin 2.5.0 a compile at 2.2 warns as deprecated; 2.3 is the lowest level a clean build …",
              "hash": "aa139055dd75"
            }
          },
          {
            "text": "The JVM target's attributes carry `org.gradle.jvm.version` 11, set by hand.",
            "ref": "plan.md#52-the-two-floors",
            "excerpt": {
              "ref": "plan.md#52-the-two-floors",
              "heading": "5.2 The two floors",
              "paragraph": "The stdlib is declared, because Kotlin's default stdlib dependency is replaced by a declared one and the repository turns the default off (`gradle.properties:16`). A consumer on Kotlin 2.2.0 whose own stdlib is lower resolves the markers' 2.3.0 through the metadata. · The test compilation asks for the toolchain's level (21), not 11: the harness's variants are Java 17, and a test class path that asks for 11 would not resolve them. The floor is a promise of the main compilation. · Why not language 2.2. On Kotlin 2.5.0 a compile at 2.2 warns as deprecated; 2.3 is the lowest level a clean build …",
              "hash": "aa139055dd75"
            }
          },
          {
            "text": "Language and API version are 2.3 on the whole Kotlin extension.",
            "ref": "plan.md#52-the-two-floors",
            "excerpt": {
              "ref": "plan.md#52-the-two-floors",
              "heading": "5.2 The two floors",
              "paragraph": "The stdlib is declared, because Kotlin's default stdlib dependency is replaced by a declared one and the repository turns the default off (`gradle.properties:16`). A consumer on Kotlin 2.2.0 whose own stdlib is lower resolves the markers' 2.3.0 through the metadata. · The test compilation asks for the toolchain's level (21), not 11: the harness's variants are Java 17, and a test class path that asks for 11 would not resolve them. The floor is a promise of the main compilation. · Why not language 2.2. On Kotlin 2.5.0 a compile at 2.2 warns as deprecated; 2.3 is the lowest level a clean build …",
              "hash": "aa139055dd75"
            }
          },
          {
            "text": "The standard library 2.3.0 is declared as `api` of `commonMain`, from `markers-kotlin` in `gradle/build.versions.toml`.",
            "ref": "plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed",
            "excerpt": {
              "ref": "plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed",
              "heading": "6.2 `gradle.properties` and `gradle/build.versions.toml` (changed)",
              "paragraph": "`gradle.properties`: the comment at `:8` becomes \"The markers line, which `buildframework.markers-line` sets as the module's version before the publication convention reads it.\" and a new line",
              "hash": "835ca90b8a96"
            }
          },
          {
            "text": "The test compilation stays at the toolchain's Java 21, so the harness's Java 17 variants resolve.",
            "ref": "plan.md#52-the-two-floors",
            "excerpt": {
              "ref": "plan.md#52-the-two-floors",
              "heading": "5.2 The two floors",
              "paragraph": "The stdlib is declared, because Kotlin's default stdlib dependency is replaced by a declared one and the repository turns the default off (`gradle.properties:16`). A consumer on Kotlin 2.2.0 whose own stdlib is lower resolves the markers' 2.3.0 through the metadata. · The test compilation asks for the toolchain's level (21), not 11: the harness's variants are Java 17, and a test class path that asks for 11 would not resolve them. The floor is a promise of the main compilation. · Why not language 2.2. On Kotlin 2.5.0 a compile at 2.2 warns as deprecated; 2.3 is the lowest level a clean build …",
              "hash": "aa139055dd75"
            }
          },
          {
            "text": "Raising the Java 11 floor or the reading by a Kotlin 2.2.0 compiler is a major release of the markers line.",
            "ref": "plan.md#59-stability-tiers",
            "excerpt": {
              "ref": "plan.md#59-stability-tiers",
              "heading": "5.9 Stability tiers",
              "paragraph": "",
              "hash": "6b8f0ccebdbd"
            }
          }
        ],
        "defense": "Two floors a consumer can rely on, each held by one constant: Java 11 classes, and class metadata a Kotlin 2.2.0 compiler reads. 2.3 is the lowest language version the build's compiler takes without a deprecation warning, and a trial build showed a Kotlin 2.2.0 consumer on Java 11 compiling against it, so the 2.2 fallback is not needed. The floor binds the main compilation only, so the tests keep the toolchain's level and read the harness.",
        "steps": [
          {
            "id": "conventions-pin",
            "what": "Add the markers' standard library to `gradle/build.versions.toml` and to the generated build constants.",
            "files": [
              "gradle/build.versions.toml",
              "build-logic/build.gradle.kts"
            ],
            "check": "`CatalogsGatingTest` passes with the new entries",
            "link": "plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed"
          },
          {
            "id": "conventions-constants",
            "what": "Add the multiplatform library's Java floor and Kotlin version to `RepositoryBuild`.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt"
            ],
            "check": "`build-logic` compiles and its component tests pass",
            "link": "plan.md#65-the-three-new-conventions-new"
          },
          {
            "id": "conventions-multiplatform",
            "what": "Write `buildframework.multiplatform-library`: explicit API, language and API version 2.3, the JVM target at Java 11 with its attribute, the test compilation at 21, the standard-library pin, the API check and detekt.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts"
            ],
            "check": "`MultiplatformLibraryConventionComponentTest` passes",
            "link": "plan.md#65-the-three-new-conventions-new"
          }
        ],
        "tests": [
          "component — `MultiplatformLibraryConventionComponentTest`, new: language and API version 2.3, main `jvmTarget` 11 and `-Xjdk-release=11`, `org.gradle.jvm.version` 11 on the target and 21 on the test compilation, and the standard library as `api` of `commonMain`",
          "component — `SupportedExtensionComponentTest`, new: the annotation's class is class-file major 55 and its metadata version 2.3.0",
          "gating — `CatalogsGatingTest`, changed: `markers-kotlin` is 2.3.0, the Kotlin version of the floor plus a patch number",
          "gating — `MarkersPublicationGatingTest`, new: the JVM POM's only dependency is the standard library 2.3.0, and the JVM variants carry `org.gradle.jvm.version` 11"
        ],
        "risks": [
          "A Kotlin release that drops language version 2.3 forces the markers off the floor: a major release of the markers line, by the promise itself.",
          "A newer Gradle that refuses the Kotlin 2.2.0 plugin breaks the consumer proof that holds the second floor."
        ],
        "source": "plan.md §5.2, §5.9, §6.2, §6.5",
        "link": "plan.md#52-the-two-floors"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Compiled the main compilation of a multiplatform library's JVM target with `jvmTarget` 11 and `-Xjdk-release=11` in `buildframework.multiplatform-library`; `markers-core`'s class file is Java 11 bytecode, major 55.",
            "state": "as-planned"
          },
          {
            "text": "Set `org.gradle.jvm.version` 11 by hand on the JVM target's attributes; `markers-core`'s API, runtime and sources variants declare Java 11.",
            "state": "as-planned"
          },
          {
            "text": "Set language and API version 2.3 on the whole Kotlin extension, from the new `RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN`; `markers-core`'s Kotlin metadata is version 2.3.0.",
            "state": "as-planned"
          },
          {
            "text": "Declared the standard library 2.3.0 as `api` of `commonMain`, from `markers-kotlin` in `gradle/build.versions.toml` through the generated `BuildVersions` constant; the JVM POM and module depend on it alone.",
            "state": "as-planned"
          },
          {
            "text": "Left the test compilation at the toolchain's Java 21, so the harness's Java 17 variants resolve.",
            "state": "as-planned"
          },
          {
            "text": "Stated in the README, `markers-core/CHANGELOG.md` and `CONTRIBUTING.md`'s Versioning that raising the Java 11 floor or the reading by a Kotlin 2.2.0 compiler is a major release of the markers line.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "js-compile-check",
      "group": "Code",
      "name": "The JavaScript compile check, `markers-core-commoncheck`",
      "system": "markers",
      "where": "markers-core-commoncheck/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing compiles the markers' shared sources for anything but the JVM. The organization's rules ask a multiplatform library for a non-JVM compile, and a JavaScript target inside the published module cannot be left unpublished.",
        "evidence": [
          "#1's `architecture.md:545-548` — `markers-core-commoncheck`: unpublished, compiles the shared sources for JavaScript, with a guard that the shared directory holds sources",
          "#1's `research/markers-multiplatform-publication.md:121-133` — a target's publishability cannot be set, and disabling its publish tasks leaves the root module pointing at a module never published",
          "#1's `research/markers-multiplatform-publication.md:134-156` — the check-only module, and why it needs a guard: with no `expect` declaration, a wrong source path compiles nothing and passes",
          "`settings.gradle.kts:23-28` — no check module among the build's projects"
        ],
        "source": "../architecture.md §6.7",
        "link": "../architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
      },
      "options": [
        {
          "id": "check-only-module",
          "name": "A check-only module that compiles the shared sources for JavaScript, with a guard that they are there",
          "verdict": "accepted",
          "summary": "`js()` with no environment, `check` wired to the JavaScript compile, the sources read from `markers-core`'s `commonMain`, no publishing plugin.",
          "why": "It is WebTools' pattern, and it leaves no publication to forget.",
          "source": "../research/markers-multiplatform-publication.md, Recommendation",
          "link": "../research/markers-multiplatform-publication.md#recommendation-for-this-repo"
        },
        {
          "id": "unpublished-js-target",
          "name": "An unpublished JavaScript target inside `markers-core`",
          "verdict": "declined",
          "why": "A target's publishability cannot be set, and disabling its publish tasks leaves the root module sending consumers to an artifact never published.",
          "source": "../research/markers-multiplatform-publication.md, Bottom line",
          "link": "../research/markers-multiplatform-publication.md#bottom-line"
        },
        {
          "id": "published-js-target",
          "name": "A published JavaScript target now",
          "verdict": "declined",
          "why": "It adds coordinates, and a Kotlin 2.5 floor for JavaScript consumers, while the requirement is the JVM alone; more targets are follow-up F6.",
          "source": "../research/markers-multiplatform-publication.md, Recommendation",
          "link": "../research/markers-multiplatform-publication.md#recommendation-for-this-repo"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`markers-core-commoncheck` applies `buildframework.common-check`, which compiles `markers-core/src/commonMain/kotlin` for `js()` and runs nothing.",
            "ref": "plan.md#55-the-javascript-compile-check",
            "excerpt": {
              "ref": "plan.md#55-the-javascript-compile-check",
              "heading": "5.5 The JavaScript compile check",
              "paragraph": "`markers-core-commoncheck` applies only `buildframework.common-check`. The convention reads the library's name from the project's own (`<library>-commoncheck`), points the `commonMain` source directory of a `js()` target at `<library>/src/commonMain/kotlin`, compiles at language and API version 2.3, depends on the standard library, adds a `verifySharedSources` task that `compileKotlinJs` depends on and puts `compileKotlinJs` on `check`. A project not named `<library>-commoncheck` fails with `buildframework.common-check: '<name>' is not named <library>-commoncheck`. The module publishes …",
              "hash": "e22d2ec49540"
            }
          },
          {
            "text": "A `verifySharedSources` task fails the build before `compileKotlinJs` when that directory holds no Kotlin file.",
            "ref": "plan.md#55-the-javascript-compile-check",
            "excerpt": {
              "ref": "plan.md#55-the-javascript-compile-check",
              "heading": "5.5 The JavaScript compile check",
              "paragraph": "`markers-core-commoncheck` applies only `buildframework.common-check`. The convention reads the library's name from the project's own (`<library>-commoncheck`), points the `commonMain` source directory of a `js()` target at `<library>/src/commonMain/kotlin`, compiles at language and API version 2.3, depends on the standard library, adds a `verifySharedSources` task that `compileKotlinJs` depends on and puts `compileKotlinJs` on `check`. A project not named `<library>-commoncheck` fails with `buildframework.common-check: '<name>' is not named <library>-commoncheck`. The module publishes …",
              "hash": "e22d2ec49540"
            }
          },
          {
            "text": "The JavaScript target chooses no environment, so no Node.js or Yarn is downloaded.",
            "ref": "plan.md#23-outside-world-facts-this-unit-rests-on",
            "excerpt": {
              "ref": "plan.md#23-outside-world-facts-this-unit-rests-on",
              "heading": "2.3 Outside-world facts this unit rests on",
              "paragraph": "Each was established by a trial build of this design on `3571fa9` (a nested build in a throwaway workspace, JDK 21) unless a source is named.",
              "hash": "00793271a97f"
            }
          },
          {
            "text": "The root `gradle.properties` switches off the Kotlin plugin's warning for a JavaScript target with no environment.",
            "ref": "plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed",
            "excerpt": {
              "ref": "plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed",
              "heading": "6.2 `gradle.properties` and `gradle/build.versions.toml` (changed)",
              "paragraph": "`gradle.properties`: the comment at `:8` becomes \"The markers line, which `buildframework.markers-line` sets as the module's version before the publication convention reads it.\" and a new line",
              "hash": "835ca90b8a96"
            }
          },
          {
            "text": "The check module publishes nothing.",
            "ref": "plan.md#55-the-javascript-compile-check",
            "excerpt": {
              "ref": "plan.md#55-the-javascript-compile-check",
              "heading": "5.5 The JavaScript compile check",
              "paragraph": "`markers-core-commoncheck` applies only `buildframework.common-check`. The convention reads the library's name from the project's own (`<library>-commoncheck`), points the `commonMain` source directory of a `js()` target at `<library>/src/commonMain/kotlin`, compiles at language and API version 2.3, depends on the standard library, adds a `verifySharedSources` task that `compileKotlinJs` depends on and puts `compileKotlinJs` on `check`. A project not named `<library>-commoncheck` fails with `buildframework.common-check: '<name>' is not named <library>-commoncheck`. The module publishes …",
              "hash": "e22d2ec49540"
            }
          }
        ],
        "defense": "A separate module that compiles the shared sources for JavaScript keeps them target-neutral with no publication to forget, and a target with no environment downloads nothing, so the settings keep refusing a project's own repositories. The guard is what lets the check fail: with no `expect` declaration, a wrong source path would compile nothing and pass.",
        "steps": [
          {
            "id": "conventions-common-check",
            "what": "Write `buildframework.common-check` and the task type `VerifySharedSources`, and switch off the warning for a JavaScript target with no environment.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.common-check.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/VerifySharedSources.kt",
              "gradle.properties"
            ],
            "check": "`CommonCheckConventionComponentTest` and `VerifySharedSourcesComponentTest` pass",
            "link": "plan.md#65-the-three-new-conventions-new"
          },
          {
            "id": "module-check",
            "what": "Write the check module's script, which applies the convention alone.",
            "files": [
              "markers-core-commoncheck/build.gradle.kts"
            ],
            "check": "`./gradlew :markers-core-commoncheck:check` compiles the shared sources for JavaScript",
            "link": "plan.md#68-markers-core-commoncheck-new"
          }
        ],
        "tests": [
          "component — `CommonCheckConventionComponentTest`, new: the `js()` target, the shared source directory, `compileKotlinJs` after the guard and on `check`, and the named failure for a module not named `<library>-commoncheck`",
          "component — `VerifySharedSourcesComponentTest`, new: an empty directory fails naming it, one `.kt` file passes, and a `.java` file alone does not count",
          "gating — `RootBuildFilesGatingTest`, changed: `gradle.properties` switches off the warning for a JavaScript target with no environment"
        ],
        "risks": [
          "An in-memory test project that applies `js()` keeps its temporary directory unless the warning switch is in the test's own Gradle user home, so the component tests write it there."
        ],
        "source": "plan.md §2.3, §5.5, §6.2, §6.5, §6.8",
        "link": "plan.md#55-the-javascript-compile-check"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Added `markers-core-commoncheck`, which applies `buildframework.common-check` alone: it compiles `markers-core/src/commonMain/kotlin` for `js()`, has no sources of its own and runs nothing.",
            "state": "as-planned"
          },
          {
            "text": "Made `compileKotlinJs` depend on `verifySharedSources`, a `VerifySharedSources` task that fails the build, naming the directory, when it holds no Kotlin file; in the module's run it found one shared source file.",
            "state": "as-planned"
          },
          {
            "text": "Left the JavaScript target with no environment: the module's `check` ran its JavaScript compile with no Node.js or Yarn task.",
            "state": "as-planned"
          },
          {
            "text": "Switched off the Kotlin plugin's warning for a JavaScript target with no environment in the root `gradle.properties` (`kotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly`).",
            "state": "as-planned"
          },
          {
            "text": "Gave the check module no publishing plugin and no API reference, so it publishes nothing.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "markers-conventions",
      "group": "Code",
      "name": "The markers' conventions in `build-logic`, and the root's API reference",
      "system": "repository-build",
      "where": "build-logic/, gradle/build.versions.toml, build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` has no convention for the markers. Its conventions cover Kotlin/JVM, plugin modules, test sets, nested-build tests and publication, and the publication convention gives a publication only to a Gradle plugin module or a catalog and Dokka only to a Gradle plugin module, while the markers need a Dokka javadoc jar on every publication.",
        "evidence": [
          "`build-logic/src/main/kotlin/` — five conventions: `buildframework.kotlin-jvm`, `buildframework.plugin-module`, `buildframework.test-sets`, `buildframework.nested-build-tests` and `buildframework.publication`",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:38-47` — the platform follows `java-gradle-plugin` or `version-catalog`; a module with neither has no publication",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:50-60` — Dokka goes only to a module with both `java-gradle-plugin` and the Kotlin JVM plugin",
          "#1's `research/markers-multiplatform-publication.md:218-228` — the publishing plugin puts Dokka's output in the javadoc jar of every multiplatform publication",
          "`gradle/build.versions.toml:4-18` — no entry for the multiplatform plugin or the markers' standard-library pin, which #1's `architecture.md:403-404` places in this file",
          "`build.gradle.kts:13-20` — the root API reference aggregates the published modules that render one, each joined when it is added",
          "#1's `architecture.md:372` — the conventions for the markers: the multiplatform library with its JVM target, and the JavaScript compile check"
        ],
        "source": "../architecture.md §6.1",
        "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
      },
      "options": [
        {
          "id": "build-logic-conventions",
          "name": "Conventions for the markers in the included `build-logic`, beside the others",
          "verdict": "accepted",
          "summary": "The multiplatform library with its JVM target, and the JavaScript compile check, laid out by concern as the other conventions are.",
          "why": "The markers are multiplatform, which no plugin of the framework covers, and the organization's rules keep a multiplatform library's conventions in an included `build-logic`.",
          "source": "../architecture.md §5",
          "link": "../architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "framework-plugins-build-markers",
          "name": "The plugin modules in an included build, so the markers apply the framework's plugins",
          "verdict": "declined",
          "why": "No plugin of the framework supports a multiplatform module, and a markers release would be built by unreleased plugin code, tying the markers' line to the framework line's state on the day of the release.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`buildframework.markers-line`, `buildframework.multiplatform-library` and `buildframework.common-check` are new conventions in `build-logic`.",
            "ref": "plan.md#65-the-three-new-conventions-new",
            "excerpt": {
              "ref": "plan.md#65-the-three-new-conventions-new",
              "heading": "6.5 The three new conventions (new)",
              "paragraph": "`BL/buildframework.markers-line.gradle.kts`:",
              "hash": "134337727e18"
            }
          },
          {
            "text": "`buildframework.publication` gains a multiplatform kind that applies Dokka with the theme and gives both publications a Dokka javadoc jar and a sources jar.",
            "ref": "plan.md#65-the-three-new-conventions-new",
            "excerpt": {
              "ref": "plan.md#65-the-three-new-conventions-new",
              "heading": "6.5 The three new conventions (new)",
              "paragraph": "`BL/buildframework.markers-line.gradle.kts`:",
              "hash": "134337727e18"
            }
          },
          {
            "text": "`themeDokka()` themes a Kotlin JVM and a multiplatform module alike.",
            "ref": "plan.md#64-publicationdefaultskt-changed",
            "excerpt": {
              "ref": "plan.md#64-publicationdefaultskt-changed",
              "heading": "6.4 `PublicationDefaults.kt` (changed)",
              "paragraph": "`themeDokka()` (`:58-80`): `compilerOptions` is read as `(extensions.getByType(KotlinProjectExtension::class.java) as HasConfigurableKotlinCompilerOptions<*>).compilerOptions` so the function themes a Kotlin JVM and a multiplatform module alike; the KDoc \"Requires the Kotlin JVM plugin\" becomes \"the Kotlin JVM or multiplatform plugin\" and `@throws` follows. Imports: `KotlinJvmProjectExtension` (`:15`) goes; `KotlinProjectExtension` and `HasConfigurableKotlinCompilerOptions` come. · `fun Project.dependOnJvmPublication()` (new, 5.3). KDoc: what it rewrites, why a POM-only consumer needs it, the …",
              "hash": "289bd5923e06"
            }
          },
          {
            "text": "`buildframework.test-sets` serves the test source set of the module's kind, `test` or `jvmTest`.",
            "ref": "plan.md#56-the-test-sets-on-a-multiplatform-module",
            "excerpt": {
              "ref": "plan.md#56-the-test-sets-on-a-multiplatform-module",
              "heading": "5.6 The test sets on a multiplatform module",
              "paragraph": "`buildframework.test-sets` stops applying `java` and serves the kind's test source set through a `testSources` `Property<SourceSet>`:",
              "hash": "3f1ade1aa498"
            }
          },
          {
            "text": "The markers' standard-library pin lives in `gradle/build.versions.toml`, which is never published.",
            "ref": "plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed",
            "excerpt": {
              "ref": "plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed",
              "heading": "6.2 `gradle.properties` and `gradle/build.versions.toml` (changed)",
              "paragraph": "`gradle.properties`: the comment at `:8` becomes \"The markers line, which `buildframework.markers-line` sets as the module's version before the publication convention reads it.\" and a new line",
              "hash": "835ca90b8a96"
            }
          },
          {
            "text": "`markers-core` joins the root API reference as its fourth member.",
            "ref": "plan.md#61-settingsgradlekts-and-buildgradlekts-changed",
            "excerpt": {
              "ref": "plan.md#61-settingsgradlekts-and-buildgradlekts-changed",
              "heading": "6.1 `settings.gradle.kts` and `build.gradle.kts` (changed)",
              "paragraph": "`settings.gradle.kts`: after `include(\"build-publishing\")` (`:24-28`, before `include(\"test-harness\")`) add `include(\"markers-core\")` and `include(\"markers-core-commoncheck\")`. The repositories mode is not touched. · `build.gradle.kts`: add `dokka(project(\":markers-core\"))` after `dokka(project(\":build-publishing\"))` (`:13-20`); the comment above the list (`:14-15`) stays true. The header comment (`:1-3`) says \"published modules that render an API reference\" and needs no change. The `markers-core-commoncheck` module is not added.",
              "hash": "c839ab42cb82"
            }
          }
        ],
        "defense": "The markers are this repository's one multiplatform module, so their conventions sit in the included `build-logic` beside the others, each by concern. The test-set convention stops applying `java` and serves whichever test source set the module's kind gives it, so the markers declare their sets as every module does, and the five existing modules, which apply their kind's plugin first, build as before.",
        "steps": [
          {
            "id": "sets-convention",
            "what": "Rewrite `buildframework.test-sets` over the test source set of the module's kind, with a `test` task over `jvmTest` on a multiplatform module.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts"
            ],
            "check": "the five existing modules' tests pass as before",
            "link": "plan.md#63-the-test-sets-convention-changed"
          },
          {
            "id": "sets-extension",
            "what": "Read the test source set through a provider in `TestSetsExtension` and refuse a declaration without one.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSetsExtension.kt"
            ],
            "check": "`TestSetsMultiplatformConventionComponentTest` passes",
            "link": "plan.md#63-the-test-sets-convention-changed"
          },
          {
            "id": "sets-tests",
            "what": "Apply `java` first in the two existing test-set component tests, and write the multiplatform one.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/"
            ],
            "check": "`./gradlew :build-logic:componentTest` passes",
            "link": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness"
          },
          {
            "id": "conventions-markers-line",
            "what": "Write `buildframework.markers-line`, which sets the module's version to `markersVersion` and fails when it comes after the publication convention or the property is missing.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.markers-line.gradle.kts"
            ],
            "check": "`MarkersLineConventionComponentTest` passes",
            "link": "plan.md#65-the-three-new-conventions-new"
          },
          {
            "id": "conventions-publication",
            "what": "Add the multiplatform kind to `buildframework.publication`, with `themeDokka()` reading either Kotlin plugin's extension.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
            ],
            "check": "`MultiplatformPublicationComponentTest` passes, and the Gradle plugin kind's Dokka is unchanged",
            "link": "plan.md#64-publicationdefaultskt-changed"
          },
          {
            "id": "conventions-gating",
            "what": "Change the convention ids, the catalogs, the conventions-apply and the root build files' gating tests.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/"
            ],
            "check": "`./gradlew :build-logic:gatingTest` passes",
            "link": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness"
          },
          {
            "id": "conventions-sample",
            "what": "Add the multiplatform library sample to the harness's tests, with its deterministic case and its nested-build test class.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiplatformLibraryConventionsIntegrationTest.kt"
            ],
            "check": "`./gradlew :test-harness:deterministicTest` and the new integration class pass",
            "link": "plan.md#69-the-harnesss-tests-and-samples-changed-new"
          }
        ],
        "tests": [
          "component — `MarkersLineConventionComponentTest`, new: the version set to `markersVersion`, and the two named failures",
          "component — `MultiplatformPublicationComponentTest`, new: the kind in either order, both publications with a Dokka javadoc jar and a sources jar",
          "component — `TestSetsMultiplatformConventionComponentTest`, new: a set over `jvmTest`'s classes with the multiplatform plugin first and last, and the refusal with no kind's plugin",
          "component — `TestSetsConventionComponentTest` and `NestedBuildTestsConventionComponentTest`, changed: `java` applied first, no case changing meaning",
          "gating — `ConventionIdsGatingTest` and `ConventionsApplyGatingTest`, changed: eight conventions, and a multiplatform library and a check module that apply together",
          "deterministic — `ConventionSamplesDeterministicTest`, changed: the multiplatform library sample holds exactly its files"
        ],
        "risks": [
          "`buildframework.test-sets` now refuses a declaration before the module's kind has given it test sources, so a later module, the acceptance tests among them, applies its kind's convention first."
        ],
        "source": "plan.md §5.6, §6.3 to §6.5, §6.9",
        "link": "plan.md#65-the-three-new-conventions-new"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Added `buildframework.markers-line`, `buildframework.multiplatform-library` and `buildframework.common-check` to `build-logic`; `buildframework.markers-line` sets the module's version from `markersVersion` and fails, naming the project, when it comes after `buildframework.publication` or the property is missing, assigning the checked value as it checks it.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The annotation's KDoc has one sentence more. Section 1, requirement 2, and section 6.7 give the annotation the KDoc of KotlinBottools' copy word for word. The KDoc ends with one sentence that copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\" It says what the binary retention means for a reader of the KDoc and the API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape …",
              "hash": "866c5005a39d"
            }
          },
          {
            "text": "Gave `buildframework.publication` a multiplatform kind: on the Kotlin Multiplatform plugin it applies Dokka with the theme and configures both publications with a Dokka javadoc jar and a sources jar.",
            "state": "as-planned"
          },
          {
            "text": "Made `themeDokka()` read the compiler options through the Kotlin extension's shared configurable type, so it themes a Kotlin JVM and a multiplatform module alike.",
            "state": "as-planned"
          },
          {
            "text": "Made `buildframework.test-sets` serve `test` where `java` is applied and `jvmTest` under the Kotlin Multiplatform plugin, with a `test` task that depends on `jvmTest` there, in the test-set convention stage.",
            "state": "as-planned"
          },
          {
            "text": "Pinned the markers' standard library as `markers-kotlin` 2.3.0 in `gradle/build.versions.toml`, read into the generated `BuildVersions` constants.",
            "state": "as-planned"
          },
          {
            "text": "Added `markers-core` to the root API reference aggregate in `build.gradle.kts`, after its three other members.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`buildframework.markers-line` assigns the checked value, `version = checkNotNull(markersVersion) { ... }`, where the plan checks the property and then assigns it.",
            "why": "Kotlin does not narrow a top-level script property to non-null after the check, so the plan's form does not compile; the message and the behaviour are the plan's.",
            "when": "The markers' conventions stage",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "More KDoc and comments than the plan's documentation list: the functions and the task type `build-logic/build.gradle.kts` already held have KDoc where they had line comments, `PublicationDefaults.kt` is in regions by topic, and the signing rule and the variables kept from `build-logic`'s test JVMs are marked as security-sensitive.",
            "why": "The as-built record gives no reason; only comments and KDoc differ, and the code they stand beside is the plan's.",
            "when": "The Document step",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "test-publication-signing",
      "group": "Code",
      "name": "Test publications left unsigned (#32)",
      "system": "repository-build",
      "where": "build-logic/",
      "gap": {
        "kind": "bug",
        "summary": "A publication to a module's `test` repository is signed with whatever key the machine holds. The publication convention calls `signAllPublications()`, which signs every publication wherever it goes and requires a signature only off `-SNAPSHOT`, so a test publication at a release version fails without a key, and one at a snapshot version is signed wherever a key is present.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:32` — `signAllPublications()`, for every publication of every published module",
          "`com.vanniktech.maven.publish` 0.37.0, `MavenPublishBaseExtension.signAllPublications()` — a signature required by version, never by repository",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt:87-100` — the plugin-module sample publishes no signature only because it holds no key",
          "#32 — a test publication is signed with the machine's own signing key; the markers' end-to-end test is the first test of this build that publishes to a module's `test` repository"
        ],
        "source": "plan.md §2.1",
        "link": "plan.md#21-what-the-code-is-today"
      },
      "options": [
        {
          "id": "unsigned-by-repository",
          "name": "Signing left off, per module, in a build whose publish tasks all go to the `test` repository",
          "verdict": "accepted",
          "summary": "Decided at task-graph time from the module's own publish tasks: every `Sign` task is skipped when they all end in the test repository's suffix, and runs otherwise.",
          "why": "It keeps the machine's key out of every test publication at any version, and leaves every publication elsewhere signed as before.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-signing-rule"
        },
        {
          "id": "throwaway-key-at-release",
          "name": "A test publication at a release version signed with the harness's throwaway key",
          "verdict": "declined",
          "why": "The rule leaves every test publication unsigned instead, so no test needs that key.",
          "source": "plan.md §2.2",
          "link": "plan.md#22-what-the-landed-units-hand-this-one"
        },
        {
          "id": "whole-graph-rule",
          "name": "A signing rule that reads the whole task graph",
          "verdict": "declined",
          "why": "It broke isolated projects, which hide other projects' tasks from the task graph; the rule reads the module's own tasks only.",
          "source": "plan.md §2.3",
          "link": "plan.md#23-outside-world-facts-this-unit-rests-on"
        },
        {
          "id": "with-the-acceptance-tests",
          "name": "The fix left with the acceptance tests (#12)",
          "verdict": "declined",
          "why": "The markers' end-to-end test is the first test of this build that publishes to a module's `test` repository, where the machine's key would sign.",
          "source": "consequences.md §5",
          "link": "consequences.md#5-neighbouring-issues"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A build that publishes only to the `test` repository signs nothing, at any version, whatever key the machine holds.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `markers-core` is a project of the root build, directly under the repository root in a directory of the same name, with the coordinates `io.github.spartanlaboratories:markers-core:<markers version>`. It is a Kotlin Multiplatform library with the single target `jvm()`. It publishes two publications: `kotlinMultiplatform`, artifact `markers-core`, and `jvm`, artifact `markers-core-jvm`. Its version is `markersVersion` of the root `gradle.properties` (`1.0.0-SNAPSHOT`), set by a convention, not by the module. · The annotation. `com.spartanlabs.annotation.SupportedExtension`, in …",
              "hash": "bf0ec07c3bb0"
            }
          },
          {
            "text": "A build that publishes anywhere else signs every publication, the `test` repository's copies included when both are in one build.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `markers-core` is a project of the root build, directly under the repository root in a directory of the same name, with the coordinates `io.github.spartanlaboratories:markers-core:<markers version>`. It is a Kotlin Multiplatform library with the single target `jvm()`. It publishes two publications: `kotlinMultiplatform`, artifact `markers-core`, and `jvm`, artifact `markers-core-jvm`. Its version is `markersVersion` of the root `gradle.properties` (`1.0.0-SNAPSHOT`), set by a convention, not by the module. · The annotation. `com.spartanlabs.annotation.SupportedExtension`, in …",
              "hash": "bf0ec07c3bb0"
            }
          },
          {
            "text": "`leaveTestPublicationsUnsigned()` decides at task-graph time from the module's own publish tasks, and skips the module's `Sign` tasks through `onlyIf`.",
            "ref": "plan.md#54-the-signing-rule",
            "excerpt": {
              "ref": "plan.md#54-the-signing-rule",
              "heading": "5.4 The signing rule",
              "paragraph": "`Project.leaveTestPublicationsUnsigned()` runs once, after `addTestRepository()` and `signAllPublications()` have run, and decides at task-graph time, per module:",
              "hash": "784485016f9f"
            }
          },
          {
            "text": "The test repository's task-name suffix is derived from `TEST_REPOSITORY_NAME`, and `addTestRepository()` reads the same constant.",
            "ref": "plan.md#64-publicationdefaultskt-changed",
            "excerpt": {
              "ref": "plan.md#64-publicationdefaultskt-changed",
              "heading": "6.4 `PublicationDefaults.kt` (changed)",
              "paragraph": "`themeDokka()` (`:58-80`): `compilerOptions` is read as `(extensions.getByType(KotlinProjectExtension::class.java) as HasConfigurableKotlinCompilerOptions<*>).compilerOptions` so the function themes a Kotlin JVM and a multiplatform module alike; the KDoc \"Requires the Kotlin JVM plugin\" becomes \"the Kotlin JVM or multiplatform plugin\" and `@throws` follows. Imports: `KotlinJvmProjectExtension` (`:15`) goes; `KotlinProjectExtension` and `HasConfigurableKotlinCompilerOptions` come. · `fun Project.dependOnJvmPublication()` (new, 5.3). KDoc: what it rewrites, why a POM-only consumer needs it, the …",
              "hash": "289bd5923e06"
            }
          },
          {
            "text": "The rule is in the shared publication convention, so it holds for every published module.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `markers-core` is a project of the root build, directly under the repository root in a directory of the same name, with the coordinates `io.github.spartanlaboratories:markers-core:<markers version>`. It is a Kotlin Multiplatform library with the single target `jvm()`. It publishes two publications: `kotlinMultiplatform`, artifact `markers-core`, and `jvm`, artifact `markers-core-jvm`. Its version is `markersVersion` of the root `gradle.properties` (`1.0.0-SNAPSHOT`), set by a convention, not by the module. · The annotation. `com.spartanlabs.annotation.SupportedExtension`, in …",
              "hash": "bf0ec07c3bb0"
            }
          },
          {
            "text": "The landing closes #32 with #11.",
            "ref": "plan.md#11-version-control",
            "excerpt": {
              "ref": "plan.md#11-version-control",
              "heading": "11. Version control",
              "paragraph": "Branch: `feat/issue-11-markers`, which exists. This plan proposes no branch name and no commit sequence. · The signing rule, `fix:` (scope `build-logic`): `leaveTestPublicationsUnsigned()`, the derived suffix and `addTestRepository()`'s use of it, the rule's hook in `buildframework.publication`, the component and integration changes of 9.4 that prove it, and the root `CHANGELOG.md`'s `### Fixed` entry. It can land alone, ahead of the rest. · The test-set convention, `build:` (scope `build-logic`): the `test-sets` rework, `TestSetsExtension` and their tests. It lands before the markers' …",
              "hash": "bdbd2c324eb7"
            }
          }
        ],
        "defense": "The defect is a rule by version where the need is a rule by repository. One rule in the shared publication convention decides by where a build publishes, so every published module takes it with no edit of its own, and a publication to Maven local or Maven Central is signed as before. It reads the module's own tasks only, so it holds with isolated projects.",
        "steps": [
          {
            "id": "signing-rule",
            "what": "Write `leaveTestPublicationsUnsigned()` and the derived suffix, and read the suffix in `addTestRepository()`.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt"
            ],
            "check": "`./gradlew :build-logic:componentTest :build-logic:gatingTest` passes",
            "link": "plan.md#64-publicationdefaultskt-changed"
          },
          {
            "id": "signing-hook",
            "what": "Call the rule from `buildframework.publication` after the test repository is added.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "every `Sign` task of a published module carries the condition",
            "link": "plan.md#65-the-three-new-conventions-new"
          },
          {
            "id": "signing-component",
            "what": "Add the signing rule's region to the publication convention's component test.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
            ],
            "check": "`PublicationConventionComponentTest` passes",
            "link": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness"
          },
          {
            "id": "signing-integration",
            "what": "Give the plugin-module sample a throwaway key and add a release-version build to the test repository and one to Maven local.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt"
            ],
            "check": "its checks of the test repository fail at the baseline and pass with the rule, and the Maven local publication is signed before and after",
            "link": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`, changed: every `Sign` task of a published module carries the condition, satisfied with no task graph",
          "integration — `PluginModuleConventionsIntegrationTest`, changed: with a key present, the snapshot and release-version publications to the test repository hold no signature and their `sign` tasks are skipped, and a release-version publication to Maven local signs every file"
        ],
        "risks": [
          "The rule matches the publish tasks' name suffix; a Gradle rename stops the match, every build signs, and the integration test fails.",
          "A build that publishes to the test repository and to Maven Central signs every copy, the test repository's too, as the rule states."
        ],
        "source": "plan.md §1, §5.4, §6.4",
        "link": "plan.md#54-the-signing-rule"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The signing cases of `PublicationConventionComponentTest` read each `onlyIf` condition of a `Sign` task by its reason, through a new internal test helper, `Task.onlyIfConditions()` in `ConventionProjects.kt`, beside `satisfiesOnlyIf()`.",
            "why": "The plan names no helper, but a `Sign` task of an in-memory project with no key also carries the signing plugin's own condition, which does not hold there, so the rule's condition can only be read one condition at a time.",
            "when": "The signing rule stage",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The signing decision is its own internal function, `signsFor(scheduledPublishTasks)` in `PublicationDefaults.kt`, which `leaveTestPublicationsUnsigned()` calls with the module's scheduled publish tasks once the task graph is ready, where the plan computes it inline.",
            "why": "So the decision is tested apart from a task graph; the behaviour is the plan's.",
            "when": "The Correction after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The fourth build's signing check in `PluginModuleConventionsIntegrationTest`, of the release published to Maven local, fails without the rule, where the plan says it holds before and after the fix: the third build has already signed the same files, so both `Sign` tasks report `UP_TO_DATE` where the test expects `SUCCESS`.",
            "why": "The plan's expectation of the test was wrong, not the build: with the rule the third build signs nothing, and the check holds, so it fails before the fix and holds after it.",
            "when": "The Correction after Quality Review 5",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "text": "Left every publication unsigned in a build that publishes only to the `test` repository: with a throwaway key in the plugin-module sample, both snapshot publications and a 2.0.0 publication there carry no signature, the module's own test publication signed nothing, and the multiplatform sample with no key at all published the release 2.0.0 there, succeeded and signed nothing, #32's keyless case.",
            "state": "as-planned"
          },
          {
            "text": "Kept signing elsewhere: a 2.0.0 `publishToMavenLocal` of the sample signs every file of both publications, and a build publishing 3.0.0 to the `test` repository and to Maven local at once signs every file in both.",
            "state": "as-planned"
          },
          {
            "text": "Wrote `leaveTestPublicationsUnsigned()`, which decides once the task graph is ready from the module's own scheduled publish tasks and skips its `Sign` tasks through a named `onlyIf`; the component tests read that condition by its reason through a new test helper.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The annotation's KDoc has one sentence more. Section 1, requirement 2, and section 6.7 give the annotation the KDoc of KotlinBottools' copy word for word. The KDoc ends with one sentence that copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\" It says what the binary retention means for a reader of the KDoc and the API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape …",
              "hash": "866c5005a39d"
            }
          },
          {
            "text": "Derived the test repository's task-name suffix from `TEST_REPOSITORY_NAME`, and `addTestRepository()` matches its publish tasks by the same suffix.",
            "state": "as-planned"
          },
          {
            "text": "Called the rule from the shared `buildframework.publication`, after `addTestRepository()`, so it holds for every published module.",
            "state": "as-planned"
          },
          {
            "text": "Carried #32's fix in this change, the root `CHANGELOG.md`'s `### Fixed` entry naming it, for the landing to close it with #11.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "consumer-proofs",
      "group": "Tests",
      "name": "The consumer proofs against a file repository",
      "system": "markers",
      "where": "markers-core/src/",
      "gap": {
        "kind": "risk",
        "summary": "Nothing proves that a consumer can use the markers as published. The research read the root-POM rewrite, its behaviour under the configuration cache and the 2.3 pair against a Kotlin 2.2.0 consumer from source and published artifacts, and built or ran none of them.",
        "evidence": [
          "#1's `research/markers-multiplatform-publication.md:352-362` — nothing was built or run; a rehearsal publication is where the rewrite and the reading rule are proven",
          "#1's `architecture.md:201-202` — assumptions A5 and A6, which this unit settles",
          "#1's `architecture.md:732` — the markers' end-to-end tests are in `markers-core`, against a file repository the build publishes to first",
          "#1's `architecture.md:590-591` — the acceptance tests leave the markers to their own tests, so the two version lines stay independent",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:44-48` — the `test` file repository in each published module's build directory"
        ],
        "source": "../architecture.md §3",
        "link": "../architecture.md#3-assumptions"
      },
      "options": [
        {
          "id": "file-repository-proofs",
          "name": "A Kotlin 2.2.0 JVM build on Java 11 and a consumer that reads only the POM, against a file repository the build publishes to first",
          "verdict": "accepted",
          "summary": "Both read the publication as a consumer does; the publication runs with the configuration cache on.",
          "why": "Only a consumer compiling against the publication proves the reading rule and the rewritten POM, which settles assumptions A5 and A6.",
          "source": "../architecture.md §6.7",
          "link": "../architecture.md#67-the-markers-markers-core-markers-core-commoncheck"
        },
        {
          "id": "in-acceptance-tests",
          "name": "The proofs in `acceptance-tests`, with the framework line's",
          "verdict": "declined",
          "why": "The markers' tests stay with the markers, so the two version lines stay independent.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        },
        {
          "id": "harness-published-source",
          "name": "The harness's `PluginSource.Published` over a `FileRepository`",
          "verdict": "declined",
          "why": "It requests plugins, and the consumers request none of the framework's; the repository statement it writes declares no metadata sources, which the POM-only consumer needs.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-consumer-proof"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One nested build compiles two Kotlin 2.2.0 JVM consumers for Java 11, with all warnings as errors, against the files `markers-core` publishes to its `test` repository first.",
            "ref": "plan.md#57-the-consumer-proof",
            "excerpt": {
              "ref": "plan.md#57-the-consumer-proof",
              "heading": "5.7 The consumer proof",
              "paragraph": "One nested build, in a throwaway workspace of the harness, over the files `markers-core` publishes to its `test` repository. The sample's `settings.gradle.kts` is its own, without a repositories mode: the two consumers need different repository definitions for the same group (one reads Gradle metadata, one only the POM), and `FAIL_ON_PROJECT_REPOS` (`SampleProject.kt:188`) forbids a project's own. That mode is there so that a plugin under test which adds a repository fails its test (`SampleProject.kt:161`); the sample applies no plugin under test, so nothing is lost. The harness's …",
              "hash": "de14e26c8396"
            }
          },
          {
            "text": "The metadata consumer reads Gradle module metadata and resolves `markers-core-jvm` through the root module.",
            "ref": "plan.md#57-the-consumer-proof",
            "excerpt": {
              "ref": "plan.md#57-the-consumer-proof",
              "heading": "5.7 The consumer proof",
              "paragraph": "One nested build, in a throwaway workspace of the harness, over the files `markers-core` publishes to its `test` repository. The sample's `settings.gradle.kts` is its own, without a repositories mode: the two consumers need different repository definitions for the same group (one reads Gradle metadata, one only the POM), and `FAIL_ON_PROJECT_REPOS` (`SampleProject.kt:188`) forbids a project's own. That mode is there so that a plugin under test which adds a repository fails its test (`SampleProject.kt:161`); the sample applies no plugin under test, so nothing is lost. The harness's …",
              "hash": "de14e26c8396"
            }
          },
          {
            "text": "The POM-only consumer reads only the POM and resolves `markers-core-jvm` through the root POM's dependency.",
            "ref": "plan.md#57-the-consumer-proof",
            "excerpt": {
              "ref": "plan.md#57-the-consumer-proof",
              "heading": "5.7 The consumer proof",
              "paragraph": "One nested build, in a throwaway workspace of the harness, over the files `markers-core` publishes to its `test` repository. The sample's `settings.gradle.kts` is its own, without a repositories mode: the two consumers need different repository definitions for the same group (one reads Gradle metadata, one only the POM), and `FAIL_ON_PROJECT_REPOS` (`SampleProject.kt:188`) forbids a project's own. That mode is there so that a plugin under test which adds a repository fails its test (`SampleProject.kt:161`); the sample applies no plugin under test, so nothing is lost. The harness's …",
              "hash": "de14e26c8396"
            }
          },
          {
            "text": "Each consumer declares its own repository for the markers' group, so the sample sets no repositories mode.",
            "ref": "plan.md#57-the-consumer-proof",
            "excerpt": {
              "ref": "plan.md#57-the-consumer-proof",
              "heading": "5.7 The consumer proof",
              "paragraph": "One nested build, in a throwaway workspace of the harness, over the files `markers-core` publishes to its `test` repository. The sample's `settings.gradle.kts` is its own, without a repositories mode: the two consumers need different repository definitions for the same group (one reads Gradle metadata, one only the POM), and `FAIL_ON_PROJECT_REPOS` (`SampleProject.kt:188`) forbids a project's own. That mode is there so that a plugin under test which adds a repository fails its test (`SampleProject.kt:161`); the sample applies no plugin under test, so nothing is lost. The harness's …",
              "hash": "de14e26c8396"
            }
          },
          {
            "text": "The proof is `markers-core`'s own end-to-end set.",
            "ref": "plan.md#93-end-to-end-set-markers-core",
            "excerpt": {
              "ref": "plan.md#93-end-to-end-set-markers-core",
              "heading": "9.3 End-to-end set, `markers-core`",
              "paragraph": "`M/e2e/annotation/MarkersConsumersEndToEndTest.kt`, `@TestInstance(PER_CLASS)`, one `ProjectWorkspace.create(\"mk\")`, one `NestedBuild(workspace, injectPluginClasspath = false).build(\"jar\", \"resolutionReport\")` in `@BeforeAll`, `close()` in `@AfterAll`; the sample is `M/support/annotation/MarkersConsumers.kt` (`internal object`, 5.7). The build succeeding under `allWarningsAsErrors` is part of the proof. Per consumer:",
              "hash": "505dc19cd1d7"
            }
          }
        ],
        "defense": "Only a consumer compiling against the publication proves the reading rule and the rewritten POM. One nested build holds both consumers, so the proof costs one Kotlin 2.2.0 download; the consumers need different repository definitions for the same group, so the sample's settings set no repositories mode, which loses nothing since it applies no plugin under test.",
        "steps": [
          {
            "id": "consumers-sample",
            "what": "Write `MarkersConsumers`, the sample of the two consumers.",
            "files": [
              "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/MarkersConsumers.kt"
            ],
            "check": "the nested build compiles both consumers",
            "link": "plan.md#57-the-consumer-proof"
          },
          {
            "id": "consumers-wiring",
            "what": "Declare the end-to-end set and give `e2eTest` the published files and their version, after the publication to the test repository.",
            "files": [
              "markers-core/build.gradle.kts"
            ],
            "check": "`e2eTest` runs after `publishAllPublicationsToTestRepository`",
            "link": "plan.md#66-markers-corebuildgradlekts-new"
          },
          {
            "id": "consumers-test",
            "what": "Write `MarkersConsumersEndToEndTest`.",
            "files": [
              "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/e2e/annotation/MarkersConsumersEndToEndTest.kt"
            ],
            "check": "`./gradlew :markers-core:e2eTest` passes",
            "link": "plan.md#93-end-to-end-set-markers-core"
          }
        ],
        "tests": [
          "end-to-end — `MarkersConsumersEndToEndTest`, new: for each consumer, one `markers-core-jvm` jar and `kotlin-stdlib-2.3.0.jar` resolved with no other standard library, the variant or dependency that sends it there, every class major 55, and the consumer's class naming the annotation"
        ],
        "risks": [
          "The proof is the repository's fifth nested build and fetches about 88.7 MB of Kotlin 2.2.0 on a cold TestKit home; the repository's retries do not reach nested builds, so HTTP 429 from Maven Central (#46) can fail it.",
          "A newer Gradle that no longer runs the Kotlin 2.2.0 plugin breaks the proof.",
          "A Gradle consumer can cache an old snapshot of the markers; each run publishes them first and resolves them in a new workspace."
        ],
        "source": "plan.md §5.7, §6.6, §9.3",
        "link": "plan.md#57-the-consumer-proof"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Wrote `MarkersConsumersEndToEndTest`, one nested build of two Kotlin 2.2.0 JVM consumers that compile an interface marked with `@SupportedExtension` for Java 11, every warning an error, against the files `markers-core` publishes to its `test` repository; `e2eTest` publishes them first and takes them as an input. The sample's root script is a raw string.",
            "state": "amended"
          },
          {
            "text": "Made the metadata consumer read Gradle module metadata: it selects the JVM API variant the root module sends it to.",
            "state": "as-planned"
          },
          {
            "text": "Made the POM-only consumer read the POMs alone: it resolves `markers-core` and `markers-core-jvm` through the root POM's dependency.",
            "state": "as-planned"
          },
          {
            "text": "Gave each consumer its own repository for the markers' group, so the sample's settings set no repositories mode.",
            "state": "as-planned"
          },
          {
            "text": "Declared the proof as `markers-core`'s own end-to-end set; its five tests passed in the consumer stage and again in the whole build's run.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`MarkersConsumers` writes the sample's root script as a raw string.",
            "why": "The repository's static analysis requires it (detekt's `StringShouldBeRawString`); the script's content is the plan's.",
            "when": "The whole build's verification stage"
          }
        ]
      }
    },
    {
      "id": "markers-tests",
      "group": "Tests",
      "name": "The annotation's and the conventions' own tests",
      "system": "markers",
      "where": "markers-core/src/, build-logic/src/test/",
      "gap": {
        "kind": "missing",
        "summary": "No test covers the annotation or the markers' conventions. `build-logic`'s component tests apply its conventions to JVM projects only, and a check module that compiles nothing would pass unseen.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/` — the conventions' component tests, none for a multiplatform module",
          "#1's `research/markers-multiplatform-publication.md:279-302` — a test of the check module's convention for its JavaScript compile, no Node or Yarn task, no root task and the guard; and, for one annotation, a JVM test of its retention, targets and `@MustBeDocumented`",
          "#1's `research/markers-multiplatform-publication.md:262-277` — a check module that cannot fail, and a POM rewrite that is no build error when it is wrong"
        ],
        "source": "../research/markers-multiplatform-publication.md",
        "link": "../research/markers-multiplatform-publication.md#recommendation-for-this-repo"
      },
      "options": [
        {
          "id": "convention-and-annotation-tests",
          "name": "A test of the check module's convention and a JVM test of the annotation's shape",
          "verdict": "accepted",
          "summary": "The check module compiles for JavaScript with no Node or Yarn task and no root task, and its guard fails on an empty shared directory; the annotation keeps its retention, targets and documentation.",
          "why": "The guard is what lets the check fail, and the annotation's retention, targets and documentation are its whole contract.",
          "source": "../research/markers-multiplatform-publication.md, Recommendation",
          "link": "../research/markers-multiplatform-publication.md#recommendation-for-this-repo"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`SupportedExtensionComponentTest` carries KotlinBottools' cases for the annotation's shape over.",
            "ref": "plan.md#91-component-set-markers-core",
            "excerpt": {
              "ref": "plan.md#91-component-set-markers-core",
              "heading": "9.1 Component set, `markers-core`",
              "paragraph": "`M/component/annotation/SupportedExtensionComponentTest.kt`, package `com.spartanlabs.testing.component.annotation`. Carried over from KotlinBottools' `SupportedExtensionTest` (same cases, new package) plus the two floors:",
              "hash": "58c87771840e"
            }
          },
          {
            "text": "The component set pins the two floors: class-file major 55 and metadata version 2.3.0.",
            "ref": "plan.md#91-component-set-markers-core",
            "excerpt": {
              "ref": "plan.md#91-component-set-markers-core",
              "heading": "9.1 Component set, `markers-core`",
              "paragraph": "`M/component/annotation/SupportedExtensionComponentTest.kt`, package `com.spartanlabs.testing.component.annotation`. Carried over from KotlinBottools' `SupportedExtensionTest` (same cases, new package) plus the two floors:",
              "hash": "58c87771840e"
            }
          },
          {
            "text": "`MarkersPublicationGatingTest` reads the generated POMs and module metadata.",
            "ref": "plan.md#92-gating-set-markers-core",
            "excerpt": {
              "ref": "plan.md#92-gating-set-markers-core",
              "heading": "9.2 Gating set, `markers-core`",
              "paragraph": "`M/gating/annotation/`:",
              "hash": "5baeadfb9d10"
            }
          },
          {
            "text": "Each new convention and `VerifySharedSources` has a component test class in `build-logic`.",
            "ref": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness",
            "excerpt": {
              "ref": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness",
              "heading": "9.4 Changed and new tests in `build-logic` and the harness",
              "paragraph": "Component set (`BT/component/buildlogic/`):",
              "hash": "d86b5e078773"
            }
          },
          {
            "text": "`MultiplatformLibraryConventionsIntegrationTest` publishes a multiplatform sample twice and shows the configuration cache stored, then reused.",
            "ref": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness",
            "excerpt": {
              "ref": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness",
              "heading": "9.4 Changed and new tests in `build-logic` and the harness",
              "paragraph": "Component set (`BT/component/buildlogic/`):",
              "hash": "d86b5e078773"
            }
          }
        ],
        "defense": "The annotation's retention, targets and documentation are its whole contract, and the two floors are a promise, so each is pinned by a test that reads the class file. The publication is read as generated, before anything is published, and each convention is held by a component test, the guard among them, so a check that cannot fail is caught.",
        "steps": [
          {
            "id": "module-component",
            "what": "Write `SupportedExtensionComponentTest`.",
            "files": [
              "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/component/annotation/SupportedExtensionComponentTest.kt"
            ],
            "check": "`./gradlew :markers-core:check` passes",
            "link": "plan.md#91-component-set-markers-core"
          },
          {
            "id": "module-gating",
            "what": "Write `PublishedMarkers`, `TestSetsGatingTest` and `MarkersPublicationGatingTest`.",
            "files": [
              "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/PublishedMarkers.kt",
              "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/"
            ],
            "check": "`./gradlew :markers-core:check` passes",
            "link": "plan.md#92-gating-set-markers-core"
          },
          {
            "id": "conventions-component",
            "what": "Write the five new component test classes of `build-logic`.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/"
            ],
            "check": "`./gradlew :build-logic:componentTest` passes",
            "link": "plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness"
          }
        ],
        "tests": [
          "component — `SupportedExtensionComponentTest`, new: the five targets, `MustBeDocumented`, binary retention, no members, no opt-in gate, the JVM targets, class-file major 55 and metadata version 2.3.0",
          "gating — `MarkersPublicationGatingTest`, new: both POMs and both module metadata files as generated",
          "component — `MultiplatformLibraryConventionComponentTest`, `CommonCheckConventionComponentTest` and `VerifySharedSourcesComponentTest`, new",
          "integration — `MultiplatformLibraryConventionsIntegrationTest`, new: the configuration cache stored, then reused, with the POM rewrite in place"
        ],
        "risks": [
          "A clean machine's run, on a cold TestKit home, is not automated."
        ],
        "source": "plan.md §9.1 to §9.4",
        "link": "plan.md#9-test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Wrote `SupportedExtensionComponentTest` in `markers-core`'s component set with KotlinBottools' six cases for the annotation's targets, documentation, retention, members and opt-in, and a case that its Kotlin and JVM targets are exactly the planned ones.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The annotation's KDoc has one sentence more. Section 1, requirement 2, and section 6.7 give the annotation the KDoc of KotlinBottools' copy word for word. The KDoc ends with one sentence that copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\" It says what the binary retention means for a reader of the KDoc and the API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape …",
              "hash": "866c5005a39d"
            }
          },
          {
            "text": "Added its two floor cases: the annotation's class file is Java 11 bytecode, major 55, and its Kotlin metadata is version 2.3.0.",
            "state": "as-planned"
          },
          {
            "text": "Wrote `MarkersPublicationGatingTest`, which reads both generated POMs and both module metadata files, with `PublishedMarkers` reading the root module metadata's `available-at` entries itself, and checks that `markers-core`'s script applies `buildframework.markers-line` before `buildframework.publication`.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The annotation's KDoc has one sentence more. Section 1, requirement 2, and section 6.7 give the annotation the KDoc of KotlinBottools' copy word for word. The KDoc ends with one sentence that copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\" It says what the binary retention means for a reader of the KDoc and the API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape …",
              "hash": "866c5005a39d"
            }
          },
          {
            "text": "Added a component test class in `build-logic` for each new convention, for the multiplatform publication and for `VerifySharedSources`.",
            "state": "as-planned"
          },
          {
            "text": "Wrote `MultiplatformLibraryConventionsIntegrationTest`, which publishes a multiplatform sample twice, reads the second publication and finds Dokka's `index.html` in both published javadoc jars; the stored-then-reused configuration-cache check of that sample is in `ConfigurationCacheNonFunctionalTest`, beside its Kotlin-module case.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The annotation's KDoc has one sentence more. Section 1, requirement 2, and section 6.7 give the annotation the KDoc of KotlinBottools' copy word for word. The KDoc ends with one sentence that copy lacks: \"The annotation is written to the class file, and reflection cannot read it at run time.\" It says what the binary retention means for a reader of the KDoc and the API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape …",
              "hash": "866c5005a39d"
            }
          }
        ],
        "changes": [
          {
            "what": "`PublishedMarkers.availableAt()` parses the generated root `module.json` with Groovy's `JsonSlurper` to read the JVM variants' `available-at` entries, where the plan has every check read through the harness's `PomFile` and `ModuleMetadata`.",
            "why": "`ModuleMetadata` exposes no variant's `available-at`, and no class of the harness's main sources changes in this work; every other check reads through the harness as planned.",
            "when": "The markers module stage",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The multiplatform library's stored-then-reused configuration-cache check is a non-functional test, in `ConfigurationCacheNonFunctionalTest`, which publishes the multiplatform sample twice in a workspace of its own, where the plan puts it in the integration class.",
            "when": "The Correction after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations",
            "why": "The as-built record gives no reason; the check runs beside the Kotlin module's case, and the integration class still publishes twice and reads the second publication."
          },
          {
            "what": "Tests beyond the plan's list: two new classes, a deterministic test of the signing decision and a non-functional test publishing the plugin-module and multiplatform samples with isolated projects on, and further cases in seven classes the plan lists.",
            "when": "The Correction after Quality Review 1",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations",
            "why": "Added in the Correction that answered Quality Review 1's findings, which were all on the tests."
          },
          {
            "what": "More tests beyond the plan's list: two nested-build samples in `ConventionSamples`, `publishingModules()` (two plugin modules `:a` and `:b` under one root) and `commonCheck()` (a multiplatform library with its `-commoncheck` module), with their cases in `ConventionSamplesDeterministicTest`; two new integration classes, `MultiModulePublicationSigningIntegrationTest` and `CommonCheckConventionsIntegrationTest`; and further cases in `MultiplatformPublicationComponentTest`, `SigningDecisionDeterministicTest`, `ConfigurationCacheNonFunctionalTest` and `IsolatedProjectsNonFunctionalTest`.",
            "why": "Added in the Correction that answered Quality Review 2's four findings, all on the tests: each module decides its signing from its own tasks alone, the check module compiles the shared sources for JavaScript with no Node.js or Yarn task, and its configuration is cached and reused.",
            "when": "The Correction after Quality Review 2",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Still more tests beyond the plan's list: each publication's javadoc jar built by its Dokka jar task (`MultiplatformPublicationComponentTest`) and both published javadoc jars holding Dokka's `index.html` (`MultiplatformLibraryConventionsIntegrationTest`); the check module's script applying `buildframework.common-check` alone, as an input of `build-logic`'s `gatingTest` and `test` (`RootBuildFilesGatingTest`); `markers-core`'s script applying `buildframework.markers-line` before `buildframework.publication` (`MarkersPublicationGatingTest`); and the annotation's Kotlin and JVM targets exactly the planned ones, where the carried-over case checks that they include them (`SupportedExtensionComponentTest`).",
            "why": "Added in the Correction that answered Quality Review 3's four findings, all on the tests, touching the module `markers-core` and `@SupportedExtension`, the JavaScript compile check and this Row.",
            "when": "The Correction after Quality Review 3",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Yet more tests beyond the plan's list: a new deterministic class, `BuildOutputDeterministicTest`, on the test-support function `configurationCacheProblems()` that every \"no configuration-cache problem\" check reads a build's output with; in `MultiplatformLibraryConventionsIntegrationTest` a sample holding a signing key, so \"no signature\" can fail, the JVM module's sources jar holding the sample's source file, and a build of the sample with no key publishing the release 2.0.0 to its `test` repository and signing nothing; in `PluginModuleConventionsIntegrationTest` a fifth build signing every file it publishes to the `test` repository and Maven local; and tighter checks in eleven more classes, from the conventions' component tests to the configuration-cache and isolated-projects tests.",
            "why": "Added in the Correction that answered Quality Review 4's seven findings, six on the tests and one on the code, touching this Row, test publications left unsigned and the root POM's dependency on `markers-core-jvm`: every loose check was tightened.",
            "when": "The Correction after Quality Review 4",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Further tests beyond the plan's list, on what a convention takes from the root project directory, tested from a subproject: detekt's baseline in `MultiplatformLibraryConventionComponentTest`, and Dokka's theme files, with the source links from the module's own directory, in `MultiplatformPublicationComponentTest`. Existing tests made stricter: `PublicationConventionComponentTest` and `ConventionIdsGatingTest` first assert that a collection is not empty, or is the exact set expected, before checking each item; `CatalogsGatingTest` asserts the names of the catalog's tables before it looks for MockK; `TestSetsConventionComponentTest` and `TestSetsMultiplatformConventionComponentTest` assert that a set task's classpath is the runtime classpath of the kind's test source set; and `CommonCheckConventionsIntegrationTest` asserts that the Kotlin plugin prints no `JS Environment Not Selected` warning.",
            "why": "Added in the Correction that answered Quality Review 5's four findings, all on the tests, touching this Row and the JavaScript compile check; the build then ran 843 tests, and the nested-build sets 195 from an empty home, with no failure.",
            "when": "The Correction after Quality Review 5",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Another test beyond the plan's list: both generated POMs of the multiplatform kind, the root's after its rewrite, carry the organization's URL, inception year, licence, developer and SCM entries (`MultiplatformPublicationComponentTest`). The check is shared with `PublicationConventionComponentTest` in a new test-support file, `GeneratedPom.kt`, and reads the generated file, where the catalog and plugin cases read the POM's model before.",
            "why": "Added in the Correction that answered Quality Review 6's four minor findings, two on the tests and two on the code, made on the spot; the build then ran 844 tests, and the change's own tests 538, with no failure.",
            "when": "The Correction after Quality Review 6",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "The markers' CHANGELOG, the README and CONTRIBUTING",
      "system": "markers",
      "where": "markers-core/CHANGELOG.md, README.md, CONTRIBUTING.md",
      "gap": {
        "kind": "missing",
        "summary": "The markers line has no CHANGELOG, and the README has no part for the markers. `CONTRIBUTING.md` says `markers-core/CHANGELOG.md` arrives with the markers module, and the README, which names the markers in its first sentence, has sections for the three plugins and the catalog only.",
        "evidence": [
          "`CONTRIBUTING.md:187-189` — the markers line's changes are recorded in `markers-core/CHANGELOG.md`, which arrives with the markers module",
          "`CONTRIBUTING.md:180-181` — the commit scopes, each module adding its own as it arrives",
          "`README.md:3` — the build logic includes the organization's markers",
          "`README.md:11`, `README.md:53`, `README.md:138`, `README.md:293` — the sections of the three plugins and the catalog, none for the markers",
          "#1's `architecture.md:966-968` — each unit adds its part to the README and its entry under `## [Unreleased]` in the CHANGELOG of its version line"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-prose",
          "name": "`markers-core/CHANGELOG.md` with its `Unreleased` section, and the unit's part in the README and `CONTRIBUTING.md`",
          "verdict": "accepted",
          "summary": "The markers' first entry under `## [Unreleased]` in their own CHANGELOG, what the module holds in the README, and its scope in `CONTRIBUTING.md`.",
          "why": "What lands on the default branch is described where a reader looks first, in the CHANGELOG of its own version line.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`markers-core/CHANGELOG.md` opens with `## [Unreleased]` and its `### Added` entry.",
            "ref": "plan.md#67-markers-core-sources-and-the-api-dump-new",
            "excerpt": {
              "ref": "plan.md#67-markers-core-sources-and-the-api-dump-new",
              "heading": "6.7 `markers-core` sources and the API dump (new)",
              "paragraph": "`markers-core/src/commonMain/kotlin/com/spartanlabs/annotation/SupportedExtension.kt`:",
              "hash": "49ec062d6f7d"
            }
          },
          {
            "text": "The README gains a section on the markers after the version catalog's, with the coordinates, a snippet and the promise.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (KDoc and comments). The annotation's KDoc (6.7); every new or changed declaration of `build-logic` (`RepositoryBuild` constants, `VerifySharedSources`, `themeDokka`, `dependOnJvmPublication`, `leaveTestPublicationsUnsigned`, `TestSetsExtension`) with its `@param`, `@throws` and failure behaviour; the header comments of the four changed convention scripts and the three new ones; `markers-core/build.gradle.kts` and the check module's script, each block with a why-comment; each new test class's KDoc (\"Component tests - …\", \"Gating tests - …\", \"End-to-end tests - …\") naming what it …",
              "hash": "c6706902e767"
            }
          },
          {
            "text": "The root `CHANGELOG.md` gets one `### Fixed` entry, for test publications left unsigned.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (KDoc and comments). The annotation's KDoc (6.7); every new or changed declaration of `build-logic` (`RepositoryBuild` constants, `VerifySharedSources`, `themeDokka`, `dependOnJvmPublication`, `leaveTestPublicationsUnsigned`, `TestSetsExtension`) with its `@param`, `@throws` and failure behaviour; the header comments of the four changed convention scripts and the three new ones; `markers-core/build.gradle.kts` and the check module's script, each block with a why-comment; each new test class's KDoc (\"Component tests - …\", \"Gating tests - …\", \"End-to-end tests - …\") naming what it …",
              "hash": "c6706902e767"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains a section on a multiplatform library.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (KDoc and comments). The annotation's KDoc (6.7); every new or changed declaration of `build-logic` (`RepositoryBuild` constants, `VerifySharedSources`, `themeDokka`, `dependOnJvmPublication`, `leaveTestPublicationsUnsigned`, `TestSetsExtension`) with its `@param`, `@throws` and failure behaviour; the header comments of the four changed convention scripts and the three new ones; `markers-core/build.gradle.kts` and the check module's script, each block with a why-comment; each new test class's KDoc (\"Component tests - …\", \"Gating tests - …\", \"End-to-end tests - …\") naming what it …",
              "hash": "c6706902e767"
            }
          },
          {
            "text": "`CONTRIBUTING.md`'s versioning makes raising either floor a major release of the markers line.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1 (KDoc and comments). The annotation's KDoc (6.7); every new or changed declaration of `build-logic` (`RepositoryBuild` constants, `VerifySharedSources`, `themeDokka`, `dependOnJvmPublication`, `leaveTestPublicationsUnsigned`, `TestSetsExtension`) with its `@param`, `@throws` and failure behaviour; the header comments of the four changed convention scripts and the three new ones; `markers-core/build.gradle.kts` and the check module's script, each block with a why-comment; each new test class's KDoc (\"Component tests - …\", \"Gating tests - …\", \"End-to-end tests - …\") naming what it …",
              "hash": "c6706902e767"
            }
          }
        ],
        "defense": "The markers line keeps its own changelog, so its first entry goes there, and the root changelog records only the fix that reaches every module. The README states the promise a consumer relies on, and `CONTRIBUTING.md` how a multiplatform module is built and versioned.",
        "steps": [
          {
            "id": "signing-changelog",
            "what": "Write the root CHANGELOG's `Fixed` entry for test publications left unsigned.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "read against the plan's documentation section",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "prose-readme",
            "what": "Write the README's section on the markers and its Building and Testing sentences.",
            "files": [
              "README.md"
            ],
            "check": "the snippet read against the coordinates the gating test pins",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "prose-changelog",
            "what": "Write `markers-core/CHANGELOG.md`.",
            "files": [
              "markers-core/CHANGELOG.md"
            ],
            "check": "read against the plan's documentation section",
            "link": "plan.md#67-markers-core-sources-and-the-api-dump-new"
          },
          {
            "id": "prose-contributing",
            "what": "Write `CONTRIBUTING.md`'s part: the commands, the conventions table, the multiplatform library section, the catalogs, the commit scopes and the versioning.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "read against the plan's documentation section",
            "link": "plan.md#8-documentation-impact"
          }
        ],
        "tests": [
          "by hand — each document read against the plan's documentation section in the `prose` stage"
        ],
        "risks": [
          "The README's and `CONTRIBUTING.md`'s figures for the nested-build sets move only if the verification's measure moves them."
        ],
        "source": "plan.md §6.7, §8",
        "link": "plan.md#8-documentation-impact"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "Wrote `markers-core/CHANGELOG.md`, opening with `## [Unreleased]` and its `### Added` entries for the module, the annotation and its one JVM target.",
            "state": "as-planned"
          },
          {
            "text": "Added the README's section \"The markers\" after the version catalog's, with what `@SupportedExtension` marks, the coordinates and the artifact each consumer gets, the `api` snippet at 1.0.0 and the promise; the Testing figures moved with the measure, to about 1.5 GB, written about 1.4 GB until the Correction after Quality Review 6, and about eleven minutes, and CONTRIBUTING's row for the nested-build sets with them.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.",
              "hash": "06e8c00ab98d"
            }
          },
          {
            "text": "Gave the root `CHANGELOG.md` one `### Fixed` entry, for test publications left unsigned (#32).",
            "state": "as-planned"
          },
          {
            "text": "Added `CONTRIBUTING.md`'s section \"A multiplatform library\", with the markers' commands, the convention rows, the standard-library pin under the catalogs and the two commit scopes.",
            "state": "as-planned"
          },
          {
            "text": "Made raising either floor, the Java 11 classes or the reading by a Kotlin 2.2.0 compiler, a major release of the markers line under `CONTRIBUTING.md`'s Versioning.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "more-targets",
      "group": "Left for later",
      "name": "JavaScript and Wasm targets, and GeneralTools' copy",
      "system": "markers",
      "where": "markers-core/",
      "gap": {
        "kind": "missing",
        "summary": "The markers publish for the JVM alone, so GeneralTools' copy stays. It has no `CONSTRUCTOR` target and is used in shared multiplatform code, which a publication for the JVM alone cannot serve.",
        "evidence": [
          "#1's `architecture.md:239` — follow-up F6, more targets for the markers",
          "#1's `architecture.md:814` — GeneralTools' copy is replaced after F6",
          "#1's `consequences.md:220` — F6 follows the markers' first release"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "follow-up-f6",
          "name": "Left to follow-up F6",
          "verdict": "accepted",
          "summary": "JavaScript and Wasm targets added in their own issue, after the markers' first release.",
          "why": "The requirement is the JVM alone, and adding targets later changes nothing for the markers' existing users.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "JavaScript and Wasm targets, and with them GeneralTools' copy, are left to #20; the check module keeps the shared sources target-neutral until then.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "More targets for the markers. JavaScript and Wasm targets, and with them the copy of the annotation in GeneralTools, are [#20][i20]. The check module compiles for JavaScript so the shared sources stay target-neutral until then; when `markers-core` has a target of its own, the check module can go. · Each library's move to the markers. KotlinBottools, MyGameTools and GeneralTools keep their copies of `SupportedExtension`; replacing them is each library's work, after the markers have a release to depend on. · The markers' first release. [#14][i14] moves both version lines to `1.0.0`, publishes …",
              "hash": "6b8ee8e8906c"
            }
          }
        ],
        "defense": "The requirement is the JVM alone, and a target added later changes nothing for the markers' existing users. Once `markers-core` has a JavaScript target of its own, the check module can go.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No JavaScript or Wasm target was added: `markers-core` publishes for the JVM alone, `markers-core-commoncheck` keeps the shared sources target-neutral, and the targets, with GeneralTools' copy, stay with #20, which is open.",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#32][i32]: a test publication is signed with the machine's own signing key. Fixed by this unit's signing rule, and closed by this change's landing (`plan.md` section 5.4): `markers-core`'s end-to-end test is the first test of this repository's own build that publishes to a module's `test` repository, where the machine's key would sign. · [#20][i20], open: JavaScript and Wasm targets for the markers (the parent's F6). The check module's compile for JavaScript keeps the shared sources target-neutral until then, and can go once `markers-core` has a JavaScript target of its own. What the …",
              "hash": "f716c628180a"
            }
          }
        ]
      }
    },
    {
      "id": "library-adoption",
      "group": "Left for later",
      "name": "Each library's move to the markers",
      "system": "markers",
      "gap": {
        "kind": "risk",
        "summary": "The libraries keep their own copies until each one moves. The package changes to `com.spartanlabs.annotation`, a breaking change for MyGameTools in a major release of its own; KotlinBottools, with no release yet, breaks no released API.",
        "evidence": [
          "#1's `architecture.md:761` — KotlinBottools' copy replaced, breaking no released API",
          "#1's `architecture.md:796` — MyGameTools' copy replaced, a breaking change in a major release of its own",
          "#1's `consequences.md:101-106` — the move for the consumers of each library",
          "#1's `architecture.md:240` — follow-up F7, each library's move onto the framework"
        ],
        "source": "../architecture.md §8",
        "link": "../architecture.md#8-integration-with-existing-systems"
      },
      "options": [
        {
          "id": "each-library-move",
          "name": "Left to each library's move onto the framework",
          "verdict": "accepted",
          "summary": "Each library replaces its copy in its own repository, in its own move.",
          "why": "Each move is that library's change, made after the first release (follow-up F7).",
          "source": "../architecture.md §8",
          "link": "../architecture.md#8-integration-with-existing-systems"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "KotlinBottools, MyGameTools and GeneralTools keep their copies until each moves to the markers after the first release.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "More targets for the markers. JavaScript and Wasm targets, and with them the copy of the annotation in GeneralTools, are [#20][i20]. The check module compiles for JavaScript so the shared sources stay target-neutral until then; when `markers-core` has a target of its own, the check module can go. · Each library's move to the markers. KotlinBottools, MyGameTools and GeneralTools keep their copies of `SupportedExtension`; replacing them is each library's work, after the markers have a release to depend on. · The markers' first release. [#14][i14] moves both version lines to `1.0.0`, publishes …",
              "hash": "6b8ee8e8906c"
            }
          }
        ],
        "defense": "Each move is that library's change, in its own repository, and needs a release of the markers to depend on.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No library moved to the markers: KotlinBottools, MyGameTools and GeneralTools keep their own copies of the annotation, and each is replaced in its library's own move after the first release.",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "Nothing in this repository moves onto the markers: no plugin module depends on `markers-core`, and the framework has no Supported Extension seam at `1.0.0`, so the two version lines share no dependency (`../architecture.md` section 9). The three copies of the annotation stay as they are until each library's move, after the first release, as the parent's section 3 says: KotlinBottools' and MyGameTools' copies are replaced in their moves (sections 8.1 and 8.3), GeneralTools' once the markers have JavaScript and Wasm targets, [#20][i20] (section 8.4).",
              "hash": "fa428cd5b328"
            }
          }
        ]
      }
    },
    {
      "id": "markers-release",
      "group": "Left for later",
      "name": "The markers' first release",
      "system": "markers",
      "where": "gradle.properties",
      "gap": {
        "kind": "risk",
        "summary": "The markers are not released by this unit. Both version lines stay at `1.0.0-SNAPSHOT`, which Maven Central does not take, and the first release publishes both lines together.",
        "evidence": [
          "`gradle.properties:8-9` — the markers line at `1.0.0-SNAPSHOT`",
          "`README.md:8-9` — nothing is published yet, and Maven Central takes no `-SNAPSHOT`",
          "`CONTRIBUTING.md:190` — every build is `1.0.0-SNAPSHOT` until the framework's first release",
          "#1's `consequences.md:42-44` — the release after the last unit publishes both lines at `1.0.0` in one invocation over the five modules"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "first-release",
          "name": "Left to the first release",
          "verdict": "accepted",
          "summary": "Both lines move to `1.0.0`, the root CHANGELOG naming the markers release with a link to it.",
          "why": "Maven Central takes no snapshot, and the first release publishes the five modules in one invocation.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Both version lines stay at `1.0.0-SNAPSHOT`, and the markers' first release is #14's.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "More targets for the markers. JavaScript and Wasm targets, and with them the copy of the annotation in GeneralTools, are [#20][i20]. The check module compiles for JavaScript so the shared sources stay target-neutral until then; when `markers-core` has a target of its own, the check module can go. · Each library's move to the markers. KotlinBottools, MyGameTools and GeneralTools keep their copies of `SupportedExtension`; replacing them is each library's work, after the markers have a release to depend on. · The markers' first release. [#14][i14] moves both version lines to `1.0.0`, publishes …",
              "hash": "6b8ee8e8906c"
            }
          }
        ],
        "defense": "Maven Central takes no snapshot, and the first release publishes both version lines together, the markers signed.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Nothing was released: `version` and `markersVersion` stay at `1.0.0-SNAPSHOT`, and the markers' first release, signed at `1.0.0`, stays with #14, which is open.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7] `jvm-library-plugin`, [#8][i8] `publishing-plugin`, [#9][i9] `publication-checks` and [#10][i10] `version-catalog` have landed, and this unit's seams with them are pinned to their code as built in `plan.md` section 12. What each later unit takes from this one:",
              "hash": "60bda45d513e"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published: the markers line gains `markers-core`, a multiplatform library with one JVM target holding `@SupportedExtension`, with two publications, `markers-core` and `markers-core-jvm`, and both version lines stay at `1.0.0-SNAPSHOT` until the first release. The annotation and the coordinates are Stable Core from `1.0.0`, with Java 11 classes that a Kotlin 2.2.0 compiler reads. A build that publishes a module only to its `test` repository now signs nothing of it (#32).",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; the markers' first release is #14's"
    },
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:markers-core` and `markers-core-jvm`",
        "kind": "artifact",
        "system": "markers",
        "effect": "additive",
        "summary": "A new module of the markers line, unreleased: the root's module metadata sends a Gradle consumer to the JVM variants, and its POM depends on `markers-core-jvm` alone, so a consumer that reads only the POM gets the same classes, Java 11 bytecode with class metadata 2.3.0 and the standard library 2.3.0. The shared sources are in `markers-core-jvm`'s sources jar; the root's holds a manifest alone.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A build that publishes only to a module's `test` repository",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "It signs nothing now, at any version, whatever key the machine holds, in `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core` alike. A publication to Maven local or Maven Central is signed as before, the `test` repository's copies included when one build publishes a module to both; each module decides from its own publish tasks.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Anyone running the build",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "`./gradlew build` also compiles the markers for the JVM, checks their API dump, runs detekt and their gating and component sets, and compiles their shared sources for JavaScript. The plugin-test job gains `:markers-core:e2eTest` and nineteen more nested builds in all, one fetching about 88.7 MB of Kotlin 2.2.0 on a cold TestKit home; from an empty home the nested-build sets took 11 minutes 2 seconds and left about 1.5 GB.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#12 to #14, the later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The acceptance tests find `e2eTest` declared first by `markers-core` and need no key for a test publication; the project site's API reference has a fourth member; the first release publishes the markers signed at `1.0.0`, with a section of their own changelog.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A module that declares test sets",
        "system": "repository-build",
        "need": "required",
        "summary": "Applies its kind's plugin before `buildframework.test-sets` declares them: a declaration with no test sources now fails. The five existing modules already do, and the acceptance tests (#12) apply their kind's convention first.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "KotlinBottools, MyGameTools and GeneralTools",
        "system": "markers",
        "need": "optional",
        "summary": "Keep their own copies of the annotation until each moves to the markers after the first release, GeneralTools once the markers have JavaScript and Wasm targets (#20).",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`com.spartanlabs.annotation.SupportedExtension`: its name, package, targets and retention",
        "system": "markers",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "A new annotation of the markers line, Stable Core from `1.0.0`; its binary shape is held by the committed API dump.",
        "link": "plan.md#59-stability-tiers"
      },
      {
        "surface": "The coordinates `markers-core` and `markers-core-jvm`, and the root POM's dependency on the JVM artifact",
        "system": "markers",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "Consumers resolve them; Stable Core from `1.0.0`.",
        "link": "plan.md#59-stability-tiers"
      },
      {
        "surface": "The two floors: Java 11 classes, read by a Kotlin 2.2.0 compiler",
        "system": "markers",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "Promised in the README and the markers' changelog; raising either is a major release of the markers line.",
        "link": "plan.md#59-stability-tiers"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.0",
        "system": "markers",
        "what": "The root publication's sources jar holds a manifest alone; the shared sources are in `markers-core-jvm`'s sources jar.",
        "why": "With one target, Kotlin puts the shared sources in the JVM module's sources jar; with a second target, tried in a copy of the repository, the root's holds them too.",
        "when": "At the landing, from the reconciled documents",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "entry": "downstream.2",
        "system": "markers",
        "what": "The change adds nineteen nested builds to the plugin-test job, where the plan counted five; the nested-build sets take about eleven minutes and 1.5 GB from an empty TestKit home, where the README said five and a half to eleven minutes and 1.3 GB.",
        "why": "The Quality Reviews' findings were answered with more tests that start nested builds: the signing decided per module, the check module, and isolated projects.",
        "when": "At the landing, from the reconciled documents",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "dump": {
      "computed": {
        "base": "3571fa9",
        "merge": "aa4fb16",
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
          "changed": true,
          "before": null,
          "after": {
            "lines": 3,
            "classes": 1,
            "members": 0
          },
          "classes": {
            "added": [
              "SupportedExtension"
            ],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {
            "annotation": 1
          },
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "updated": "2026-12-22T15:30:38Z",
    "added": [
      {
        "class": "MarkersPublicationGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersPublicationGatingTest.kt",
        "tests": 8,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-tests"
        ]
      },
      {
        "class": "TestSetsGatingTest",
        "module": "markers-core",
        "testSet": "gating",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/TestSetsGatingTest.kt",
        "tests": 1,
        "stage": "consumers",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "CommonCheckConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/CommonCheckConventionComponentTest.kt",
        "tests": 8,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "js-compile-check"
        ]
      },
      {
        "class": "MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformPublicationComponentTest.kt",
        "tests": 13,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "root-pom",
          "test-publication-signing",
          "markers-tests"
        ]
      },
      {
        "class": "MultiplatformLibraryConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MultiplatformLibraryConventionComponentTest.kt",
        "tests": 10,
        "stage": "conventions",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-conventions"
        ]
      },
      {
        "class": "TestSetsMultiplatformConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsMultiplatformConventionComponentTest.kt",
        "tests": 9,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-tests"
        ]
      },
      {
        "class": "MarkersLineConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/MarkersLineConventionComponentTest.kt",
        "tests": 4,
        "stage": "conventions",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "VerifySharedSourcesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/VerifySharedSourcesComponentTest.kt",
        "tests": 4,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "js-compile-check"
        ]
      },
      {
        "class": "SupportedExtensionComponentTest",
        "module": "markers-core",
        "testSet": "component",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/component/annotation/SupportedExtensionComponentTest.kt",
        "tests": 9,
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-module"
        ]
      },
      {
        "class": "MultiplatformLibraryConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiplatformLibraryConventionsIntegrationTest.kt",
        "tests": 9,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-tests",
          "test-publication-signing"
        ]
      },
      {
        "class": "SigningDecisionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/SigningDecisionDeterministicTest.kt",
        "tests": 6,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "test-publication-signing"
        ]
      },
      {
        "class": "MarkersConsumersEndToEndTest",
        "module": "markers-core",
        "testSet": "e2e",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/e2e/annotation/MarkersConsumersEndToEndTest.kt",
        "tests": 5,
        "stage": "consumers",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "IsolatedProjectsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/IsolatedProjectsNonFunctionalTest.kt",
        "tests": 5,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "test-publication-signing",
          "js-compile-check",
          "markers-conventions"
        ]
      },
      {
        "class": "MultiModulePublicationSigningIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationSigningIntegrationTest.kt",
        "tests": 3,
        "rows": [
          "test-publication-signing"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "CommonCheckConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/CommonCheckConventionsIntegrationTest.kt",
        "tests": 3,
        "rows": [
          "js-compile-check"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "BuildOutputDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/harness/BuildOutputDeterministicTest.kt",
        "tests": 3,
        "rows": [
          "markers-tests"
        ],
        "stage": "Quality Review 4 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      }
    ],
    "amended": [
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "stage": "conventions",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
        "stage": "conventions",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-conventions"
        ]
      },
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
        "stage": "conventions",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-conventions"
        ]
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "stage": "module",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "js-compile-check"
        ]
      },
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "tests": 27,
        "stage": "signing",
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "test-publication-signing"
        ]
      },
      {
        "class": "TestSetsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
        "tests": 15,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-tests"
        ]
      },
      {
        "class": "NestedBuildTestsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/NestedBuildTestsConventionComponentTest.kt",
        "tests": 5,
        "stage": "test-sets",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
        "tests": 11,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "test-publication-signing"
        ]
      },
      {
        "class": "ConventionSamplesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt",
        "tests": 8,
        "stage": "conventions",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "markers-tests"
        ]
      },
      {
        "class": "ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt",
        "tests": 6,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "rows": [
          "js-compile-check",
          "markers-conventions"
        ]
      },
      {
        "class": "ResolutionReportNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        },
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ResolutionReportNonFunctionalTest.kt",
        "rows": [
          "markers-tests"
        ],
        "stage": "Quality Review 5 fixes"
      }
    ],
    "relevant": [
      {
        "class": "BuildSupportGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "BrandingGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "LogbackProviderSessionListenerGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "BuildLogicSourceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "JarClassesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ModuleMetadataComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 23,
        "result": {
          "state": "passed",
          "passed": 23,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ProjectWorkspaceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 22,
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ResolutionReportComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PomFileComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "TestReportsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "NestedBuildComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "FileRepositoryComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "RepositoryFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PublishedFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "HarnessLogsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "LogbackProviderSessionListenerComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "NestedBuildSmokeIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 19,
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "SampleProjectDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 42,
        "result": {
          "state": "passed",
          "passed": 42,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PluginSourceDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PomFileDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ResolutionReportDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "FileRepositoryDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "KotlinTextDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ModuleMetadataDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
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
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "NestedBuildDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PublishedFilesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PluginSourceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "NestedBuildNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "SampleProjectNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "ProjectWorkspaceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "PomFileNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      },
      {
        "class": "TestReportsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-22T15:17:36Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-base": {},
        "build-catalog": {},
        "build-jvm-library": {},
        "build-publishing": {},
        "markers-core-commoncheck": {}
      }
    }
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-21",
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
  "notes": {},
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html",
    "5": "../5-ci/dashboard.html",
    "6": "../6-base-plugin/dashboard.html",
    "7": "../7-jvm-library-plugin/dashboard.html",
    "8": "../8-publishing-plugin/dashboard.html",
    "9": "../9-published-output-checks/dashboard.html",
    "10": "../10-published-version-catalog/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "markers": "../../../dashboards/markers/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html"
    }
  }
}
);
