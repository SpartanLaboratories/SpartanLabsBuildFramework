/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 68,
  "slug": "68-kotlin-consumer-floor",
  "folder": "docs/plans/68-kotlin-consumer-floor",
  "kind": "issue",
  "title": "Kotlin consumer floor",
  "issueTitle": "The Kotlin a library promises its consumers",
  "function": "A library promises its consumers two things beyond its API: the Java it runs on and the Kotlin that can read it. The framework has a setting and a check for the first, `javaFloor`, and nothing that states the second. The language and API version have settings, but the standard library a library publishes stays at the Kotlin plugin's own version, which an older compiler cannot read. This work adds a setting for the Kotlin a library promises: its language version, API version and published standard library follow it, as defaults a script can still override, and a published-output check holds the module's own classes and what its `api` dependencies expose to it. Unset, a library publishes what it does today. A module that publishes no Kotlin standard library does not fail for that, but its classes are still checked. It is a unit of the roadmap after 1.0.0 (#65). The moves of WebTools, MyGameTools, GeneralTools and SpartanGraphics need it, and #15 is designed with it in place.",
  "status": "built",
  "sized": "2026-12-27T22:47:45Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-68-kotlin-consumer-floor",
  "baseline": {
    "ref": "main",
    "sha": "197ce0f22cb4a20ef0da094ea7947fc6f3bdcb0f",
    "date": "2026-12-27"
  },
  "asBuilt": {
    "sha": "52c27b7578a42215368c74d25e75f6a48434932c",
    "merge": "52c27b7578a42215368c74d25e75f6a48434932c",
    "pr": 97,
    "date": "2026-12-28",
    "at": "2026-12-28T06:35:13Z",
    "commits": [
      {
        "sha": "bb91ba8",
        "at": "2026-12-27T23:30:13Z",
        "step": "research"
      },
      {
        "sha": "180be7a",
        "at": "2026-12-27T23:45:55Z",
        "step": "research"
      },
      {
        "sha": "2dc6adb",
        "at": "2026-12-28T00:12:26Z",
        "step": "research"
      },
      {
        "sha": "2a33fe9",
        "at": "2026-12-28T01:52:01Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "bf1340b",
        "merge": "52c27b7",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 102,
        "add": 30346,
        "del": 2235,
        "byKind": {
          "code": {
            "files": 20,
            "add": 1191,
            "del": 45
          },
          "tests": {
            "files": 36,
            "add": 2570,
            "del": 69
          },
          "dump": {
            "files": 1,
            "add": 1,
            "del": 0
          },
          "documents": {
            "files": 11,
            "add": 2895,
            "del": 33
          },
          "boards": {
            "files": 34,
            "add": 23689,
            "del": 2088
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 43,
          "add": 26519,
          "del": 2091,
          "kinds": {
            "documents": 2833,
            "boards": 25777
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 18,
              "add": 25215,
              "del": 1639,
              "kinds": {
                "documents": 2833,
                "boards": 24021
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/68-kotlin-consumer-floor/",
                  "files": 10,
                  "add": 19443,
                  "del": 0,
                  "kinds": {
                    "documents": 2816,
                    "boards": 16627
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/68-kotlin-consumer-floor/research/",
                      "files": 4,
                      "add": 1231,
                      "del": 0,
                      "kinds": {
                        "documents": 1231
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/78-plugin-and-catalog-modules/",
                  "files": 3,
                  "add": 4969,
                  "del": 1459,
                  "kinds": {
                    "boards": 6428
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 1,
                  "add": 11,
                  "del": 0,
                  "kinds": {
                    "documents": 11
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/65-roadmap-after-1-0-0/",
                  "files": 1,
                  "add": 3,
                  "del": 3,
                  "kinds": {
                    "documents": 6
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 25,
              "add": 1304,
              "del": 452,
              "kinds": {
                "boards": 1756
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/published-output-checks/",
                  "files": 4,
                  "add": 584,
                  "del": 120,
                  "kinds": {
                    "boards": 704
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 4,
                  "add": 184,
                  "del": 68,
                  "kinds": {
                    "boards": 252
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/base-plugin/",
                  "files": 4,
                  "add": 150,
                  "del": 68,
                  "kinds": {
                    "boards": 218
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 4,
                  "add": 126,
                  "del": 50,
                  "kinds": {
                    "boards": 176
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/publishing-plugin/",
                  "files": 4,
                  "add": 66,
                  "del": 40,
                  "kinds": {
                    "boards": 106
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 33,
          "add": 2819,
          "del": 68,
          "kinds": {
            "code": 1050,
            "tests": 1837
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 33,
              "add": 2819,
              "del": 68,
              "kinds": {
                "code": 1050,
                "tests": 1837
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 20,
                  "add": 1798,
                  "del": 39,
                  "kinds": {
                    "tests": 1837
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 20,
                      "add": 1798,
                      "del": 39,
                      "kinds": {
                        "tests": 1837
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                },
                {
                  "path": "build-publishing/src/main/",
                  "files": 13,
                  "add": 1021,
                  "del": 29,
                  "kinds": {
                    "code": 1050
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/main/kotlin/",
                      "files": 13,
                      "add": 1021,
                      "del": 29,
                      "kinds": {
                        "code": 1050
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "build-jvm-library/",
          "files": 11,
          "add": 370,
          "del": 22,
          "kinds": {
            "code": 101,
            "tests": 291
          },
          "system": "jvm-library-plugin",
          "children": [
            {
              "path": "build-jvm-library/src/",
              "files": 11,
              "add": 370,
              "del": 22,
              "kinds": {
                "code": 101,
                "tests": 291
              },
              "system": "jvm-library-plugin",
              "children": [
                {
                  "path": "build-jvm-library/src/test/",
                  "files": 8,
                  "add": 275,
                  "del": 16,
                  "kinds": {
                    "tests": 291
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/test/kotlin/",
                      "files": 8,
                      "add": 275,
                      "del": 16,
                      "kinds": {
                        "tests": 291
                      },
                      "system": "jvm-library-plugin"
                    }
                  ]
                },
                {
                  "path": "build-jvm-library/src/main/",
                  "files": 3,
                  "add": 95,
                  "del": 6,
                  "kinds": {
                    "code": 101
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/main/kotlin/",
                      "files": 3,
                      "add": 95,
                      "del": 6,
                      "kinds": {
                        "code": 101
                      },
                      "system": "jvm-library-plugin"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "acceptance-tests/",
          "files": 4,
          "add": 323,
          "del": 12,
          "kinds": {
            "tests": 335
          },
          "system": "acceptance-tests",
          "children": [
            {
              "path": "acceptance-tests/src/",
              "files": 4,
              "add": 323,
              "del": 12,
              "kinds": {
                "tests": 335
              },
              "system": "acceptance-tests",
              "children": [
                {
                  "path": "acceptance-tests/src/test/",
                  "files": 4,
                  "add": 323,
                  "del": 12,
                  "kinds": {
                    "tests": 335
                  },
                  "system": "acceptance-tests",
                  "children": [
                    {
                      "path": "acceptance-tests/src/test/kotlin/",
                      "files": 4,
                      "add": 323,
                      "del": 12,
                      "kinds": {
                        "tests": 335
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
          "path": "build-base/",
          "files": 9,
          "add": 250,
          "del": 12,
          "kinds": {
            "code": 85,
            "tests": 176,
            "dump": 1
          },
          "system": "base-plugin",
          "children": [
            {
              "path": "build-base/src/",
              "files": 8,
              "add": 249,
              "del": 12,
              "kinds": {
                "code": 85,
                "tests": 176
              },
              "system": "base-plugin",
              "children": [
                {
                  "path": "build-base/src/test/",
                  "files": 4,
                  "add": 174,
                  "del": 2,
                  "kinds": {
                    "tests": 176
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/test/kotlin/",
                      "files": 4,
                      "add": 174,
                      "del": 2,
                      "kinds": {
                        "tests": 176
                      },
                      "system": "base-plugin"
                    }
                  ]
                },
                {
                  "path": "build-base/src/main/",
                  "files": 4,
                  "add": 75,
                  "del": 10,
                  "kinds": {
                    "code": 85
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/main/kotlin/",
                      "files": 4,
                      "add": 75,
                      "del": 10,
                      "kinds": {
                        "code": 85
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
              "add": 1,
              "del": 0,
              "kinds": {
                "dump": 1
              },
              "system": "base-plugin"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/68-kotlin-consumer-floor/dashboard.html",
          "add": 9356,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/plan.js",
          "add": 3637,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/plan.json",
          "add": 3634,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/dashboard.html",
          "add": 1657,
          "del": 487,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/plan.js",
          "add": 1656,
          "del": 486,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/plan.json",
          "add": 1656,
          "del": 486,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/plan.md",
          "add": 1217,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/KotlinFloorCheckIntegrationTest.kt",
          "add": 401,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/research/README.md",
          "add": 399,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/index.html",
          "add": 292,
          "del": 60,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 263,
          "del": 59,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 263,
          "del": 59,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 263,
          "del": 59,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/content.json",
          "add": 271,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/research/consumer-compile-class-path.md",
          "add": 303,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/research/published-standard-library.md",
          "add": 280,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/KotlinFloorScanComponentTest.kt",
          "add": 274,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinFloorEndToEndTest.kt",
          "add": 260,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyKotlinFloorComponentTest.kt",
          "add": 258,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/research/kotlin-version-of-a-jar.md",
          "add": 249,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinClassFile.kt",
          "add": 233,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/consequences.md",
          "add": 224,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/KotlinFiles.kt",
          "add": 200,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinFloorFindingsDeterministicTest.kt",
          "add": 185,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinClassFileDeterministicTest.kt",
          "add": 184,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorScan.kt",
          "add": 178,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyKotlinFloor.kt",
          "add": 155,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerGraph.kt",
          "add": 150,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 97,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/final-implementation.md",
          "add": 144,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/KotlinStandardLibraryComponentTest.kt",
          "add": 129,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 92,
          "del": 34,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/base-plugin/index.html",
          "add": 75,
          "del": 34,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/content.json",
          "add": 81,
          "del": 26,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 60,
          "del": 32,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 59,
          "del": 30,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 63,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorFindings.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/base-plugin/content.json",
          "add": 60,
          "del": 24,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
          "add": 72,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinFloorDeterministicTest.kt",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/KotlinStandardLibrary.kt",
          "add": 71,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/acceptance-tests/content.json",
          "add": 48,
          "del": 17,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinLineDeterministicTest.kt",
          "add": 64,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerClassPath.kt",
          "add": 63,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorCheck.kt",
          "add": 59,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
          "add": 39,
          "del": 19,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
          "add": 51,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "docs/dashboards/publishing-plugin/index.html",
          "add": 33,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/KotlinFloorGatingTest.kt",
          "add": 51,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        }
      ],
      "rest": {
        "files": 52,
        "add": 681,
        "del": 166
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
      "slug": "jvm-library-plugin",
      "name": "JVM library plugin",
      "slot": 4,
      "top": "JVM library plugin",
      "status": "built",
      "board": "docs/dashboards/jvm-library-plugin/index.html"
    },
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
    "since": "2026-12-28T06:40:55Z",
    "updated": "2026-12-28T06:40:55Z",
    "detail": "Landed in PR #97.",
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
        "text": "Does the setting move the library's Kotlin language and API version too, or only its published standard library?",
        "options": [
          "Both, as defaults a script can still override",
          "Only the standard library",
          "Both, fixed"
        ],
        "answer": "Both: the language version, the API version and the standard library, as defaults a script can override.",
        "asked": "2026-12-27T23:06:01Z",
        "answered": "2026-12-27T23:16:17Z"
      },
      {
        "text": "How far does the check look past the module itself?",
        "options": [
          "What a consumer's compiler reads: the module and its api dependencies",
          "The module alone",
          "The whole runtime classpath"
        ],
        "answer": "To what a consumer's compiler reads: the module's own classes and what its api dependencies expose.",
        "asked": "2026-12-27T23:06:01Z",
        "answered": "2026-12-27T23:16:17Z"
      },
      {
        "text": "A module sets the floor but publishes no standard library. Does the check still read its classes?",
        "options": [
          "Yes, classes above the floor fail",
          "No, the module passes"
        ],
        "answer": "Yes, it reads the classes of such a module too.",
        "asked": "2026-12-27T23:06:01Z",
        "answered": "2026-12-27T23:16:17Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "setting",
        "name": "The setting",
        "state": "done",
        "rows": [
          "floor-setting",
          "floor-tests",
          "documents"
        ],
        "brief": "The framework knows the Kotlin release a library promises, and the language version follows it",
        "kind": "work",
        "started": "2026-12-28T02:41:30Z",
        "finished": "2026-12-28T02:50:49Z",
        "report": "spartanBuild has the setting kotlinFloor, a Kotlin release written in full, and the language version's default follows it. A value that is no release fails only a build that reads the language version, and the failure names the setting. The checks of build-base pass: 85 tests of the gating, component and deterministic sets, none failed or skipped."
      },
      {
        "id": "standard-library",
        "name": "The published standard library",
        "state": "done",
        "rows": [
          "published-stdlib",
          "floor-tests",
          "documents"
        ],
        "brief": "A library with the setting publishes the standard library of the promised release",
        "kind": "work",
        "started": "2026-12-28T02:50:49Z",
        "finished": "2026-12-28T02:51:49Z",
        "report": "While kotlinFloor is set, a library with the JVM library plugin publishes the kotlin-stdlib of that release: on the Kotlin plugin 2.5.0 the version is written once the scripts have run, and on a newer one it is the default of the plugin's own property. A version the script states wins, and an invalid floor leaves the version alone and fails every Kotlin compilation. The checks of build-jvm-library pass: 85 tests of the gating, component and deterministic sets, none failed or skipped."
      },
      {
        "id": "kotlin-check",
        "name": "The check",
        "state": "done",
        "rows": [
          "floor-check",
          "floor-tests",
          "documents"
        ],
        "brief": "The publishing plugin holds what a module publishes to the promised release",
        "kind": "work",
        "steps": [
          {
            "id": "reader",
            "name": "the version line and the reader",
            "state": "done",
            "finished": "2026-12-28T02:52:10Z"
          },
          {
            "id": "classpath",
            "name": "the consumers' class path and its records",
            "state": "done",
            "finished": "2026-12-28T02:52:34Z"
          },
          {
            "id": "scans",
            "name": "the scans and findings",
            "state": "done",
            "finished": "2026-12-28T02:53:13Z"
          },
          {
            "id": "task",
            "name": "the task",
            "state": "done",
            "finished": "2026-12-28T02:53:37Z"
          },
          {
            "id": "registration",
            "name": "the registration",
            "state": "done",
            "finished": "2026-12-28T02:54:20Z"
          },
          {
            "id": "tests",
            "name": "the tests",
            "state": "done",
            "finished": "2026-12-28T03:00:57Z"
          }
        ],
        "started": "2026-12-28T02:51:49Z",
        "finished": "2026-12-28T03:00:57Z",
        "report": "The check verifyKotlinFloor holds a published library to its spartanBuild.kotlinFloor. It reads the Kotlin versions of the classes and module files in the module's jars, of its published metadata and of what a consumer compiles against, and names the dependency at fault where a finding comes from one. It is part of check and is skipped without a floor. The unit tests of build-publishing pass (401)."
      },
      {
        "id": "nested-builds",
        "name": "Nested builds",
        "state": "done",
        "rows": [
          "floor-tests"
        ],
        "brief": "The three plugins work together on real builds",
        "kind": "work",
        "started": "2026-12-28T03:00:57Z",
        "finished": "2026-12-28T03:20:09Z",
        "report": "Nested builds show the setting, the published standard library and the check on whole builds of sample modules: the versions in the classes and on the class paths, each finding with the dependency it comes from, the configuration cache and isolated projects. The integration sets pass: 21 tests in build-base, 27 in build-jvm-library and 95 in build-publishing."
      },
      {
        "id": "acceptance",
        "name": "Acceptance",
        "state": "done",
        "rows": [
          "floor-tests"
        ],
        "brief": "An older Kotlin reads a library that promises it",
        "kind": "work",
        "started": "2026-12-28T03:20:09Z",
        "finished": "2026-12-28T03:23:00Z",
        "report": "End-to-end builds take the framework from its test publication. A consumer on Kotlin 2.2.0 compiles against a library with the floor 2.2.0 and fails on the same library without one; a library on the Kotlin plugin 2.5.20-Beta1 publishes the standard library of its floor; a kotlin-dsl module passes the check without a published standard library; and the check is skipped in a library without a floor. The 23 tests of the three classes pass."
      },
      {
        "id": "prose",
        "name": "Documents",
        "state": "done",
        "rows": [
          "documents",
          "version"
        ],
        "brief": "The README, the change log and the design records describe the setting and the check",
        "kind": "work",
        "started": "2026-12-28T03:23:00Z",
        "finished": "2026-12-28T03:24:30Z",
        "report": "The README describes the Kotlin floor, how to choose a value, what follows it, what a script can still set and the check; the change log names the setting and the check under 1.1.0; and three passages of the roadmap and two of the framework's design say what now holds. Every Kotlin block the README shows builds, and the release documents pass their test."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "floor-tests",
          "documents"
        ],
        "brief": "The whole repository passes, with outcomes and times recorded",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "the build",
            "state": "done",
            "finished": "2026-12-28T03:28:49Z"
          },
          {
            "id": "verify-integration",
            "name": "the integration sets",
            "state": "done",
            "finished": "2026-12-28T03:29:58Z"
          },
          {
            "id": "verify-acceptance",
            "name": "the acceptance sets",
            "state": "done",
            "finished": "2026-12-28T03:37:12Z"
          },
          {
            "id": "verify-docs",
            "name": "the API reference",
            "state": "done",
            "finished": "2026-12-28T03:37:12Z"
          },
          {
            "id": "verify-record",
            "name": "the record",
            "state": "done",
            "finished": "2026-12-28T03:37:42Z"
          }
        ],
        "started": "2026-12-28T03:24:30Z",
        "finished": "2026-12-28T03:37:42Z",
        "report": "The whole repository builds and its checks pass: 21, 27 and 95 integration tests in build-base, build-jvm-library and build-publishing, 92 end-to-end and 3 nonfunctional acceptance tests, and the API reference with a page for the setting. No test failed or was skipped. The outcomes, the times and the state of each assumption are in the as-built record.",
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
          "finished": "2026-12-28T04:36:55Z",
          "report": "The check's integration test now also holds that a dependency the module's own script only constrains is named with the dependency it comes through. The build and the change's own sets pass: 21, 27 and 101 integration tests in build-base, build-jvm-library and build-publishing, 94 end-to-end and 4 nonfunctional acceptance tests."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-28T06:40:55Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-27T22:47:45Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-27T22:47:45Z",
          "ended": "2026-12-27T23:06:01Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-27T22:47:45Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "Does the setting move the library's Kotlin language and API version too, or only its published standard library?",
              "options": [
                "Both, as defaults a script can still override",
                "Only the standard library",
                "Both, fixed"
              ],
              "answer": "Both: the language version, the API version and the standard library, as defaults a script can override.",
              "asked": "2026-12-27T23:06:01Z",
              "answered": "2026-12-27T23:16:17Z"
            },
            {
              "text": "How far does the check look past the module itself?",
              "options": [
                "What a consumer's compiler reads: the module and its api dependencies",
                "The module alone",
                "The whole runtime classpath"
              ],
              "answer": "To what a consumer's compiler reads: the module's own classes and what its api dependencies expose.",
              "asked": "2026-12-27T23:06:01Z",
              "answered": "2026-12-27T23:16:17Z"
            },
            {
              "text": "A module sets the floor but publishes no standard library. Does the check still read its classes?",
              "options": [
                "Yes, classes above the floor fail",
                "No, the module passes"
              ],
              "answer": "Yes, it reads the classes of such a module too.",
              "asked": "2026-12-27T23:06:01Z",
              "answered": "2026-12-27T23:16:17Z"
            }
          ],
          "held": true
        }
      ],
      "research": [
        {
          "since": "2026-12-27T23:16:17Z",
          "ended": "2026-12-28T01:49:38Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-28T00:10:11Z"
          },
          "detail": "Research: verifying 3 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-27T23:25:28Z",
              "research": "2026-12-27T23:28:45Z",
              "verification": "2026-12-28T00:10:11Z",
              "complete": "2026-12-28T01:49:38Z"
            }
          },
          "questions": [
            {
              "question": "published-standard-library",
              "rows": [
                "floor-setting",
                "published-stdlib"
              ],
              "findings": "research/published-standard-library.md",
              "state": "complete",
              "started": "2026-12-27T23:28:45Z",
              "returned": "2026-12-28T00:07:54Z"
            },
            {
              "question": "kotlin-version-of-a-jar",
              "rows": [
                "floor-check"
              ],
              "findings": "research/kotlin-version-of-a-jar.md",
              "state": "complete",
              "started": "2026-12-27T23:28:45Z",
              "returned": "2026-12-28T00:07:59Z"
            },
            {
              "question": "consumer-compile-class-path",
              "rows": [
                "floor-check"
              ],
              "findings": "research/consumer-compile-class-path.md",
              "state": "complete",
              "started": "2026-12-27T23:28:45Z",
              "returned": "2026-12-28T00:08:03Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-28T01:49:38Z",
          "ended": "2026-12-28T02:39:25Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-28T02:38:31Z"
          },
          "detail": "The consequences record what changes for a library with and without the setting, the floor each library and module can state, what the later units take from it, the gaps the check leaves and the state of the five assumptions.",
          "plan": {
            "state": "writing",
            "since": "2026-12-28T01:49:38Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-28T01:49:38Z",
                "finished": "2026-12-28T02:01:51Z",
                "report": "The plan is drafted whole: the setting, the published standard library and the check, each with its signatures, tests, documents and place in seven stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-28T02:01:51Z",
                "finished": "2026-12-28T02:18:22Z",
                "report": "The plan is accepted: every place it cites was compared with the code, five open points were tried in throwaway builds and settled, and the finding for a version no dependency asks for, the rules the new files meet, two tests and the ground for the version were made exact.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-28T02:18:22Z",
                "finished": "2026-12-28T02:38:31Z",
                "report": "The consequences record what changes for a library with and without the setting, the floor each library and module can state, what the later units take from it, the gaps the check leaves and the state of the five assumptions."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-28T02:38:31Z",
                "finished": "2026-12-28T02:39:25Z",
                "report": "The plan is accepted with nothing left open: a setting that names the Kotlin release a library promises, a published standard library that follows it, and a check that holds what is published to it."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-28T02:39:25Z",
          "ended": "2026-12-28T02:41:30Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-28T02:39:25Z"
          },
          "detail": "The plan is accepted with nothing left open: a setting that names the Kotlin release a library promises, a published standard library that follows it, and a check that holds what is published to it.",
          "branch": "feat/issue-68-kotlin-consumer-floor"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-28T02:41:30Z",
          "ended": "2026-12-28T03:39:08Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-28T03:37:42Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The whole repository builds and its checks pass: 21, 27 and 95 integration tests in build-base, build-jvm-library and build-publishing, 92 end-to-end and 3 nonfunctional acceptance tests, and the API reference with a page for the setting. No test failed or was skipped. The outcomes, the times and the state of each assumption are in the as-built record.",
          "stages": [
            {
              "id": "setting",
              "name": "The setting",
              "state": "done",
              "rows": [
                "floor-setting",
                "floor-tests",
                "documents"
              ],
              "brief": "The framework knows the Kotlin release a library promises, and the language version follows it",
              "kind": "work",
              "started": "2026-12-28T02:41:30Z",
              "finished": "2026-12-28T02:50:49Z",
              "report": "spartanBuild has the setting kotlinFloor, a Kotlin release written in full, and the language version's default follows it. A value that is no release fails only a build that reads the language version, and the failure names the setting. The checks of build-base pass: 85 tests of the gating, component and deterministic sets, none failed or skipped."
            },
            {
              "id": "standard-library",
              "name": "The published standard library",
              "state": "done",
              "rows": [
                "published-stdlib",
                "floor-tests",
                "documents"
              ],
              "brief": "A library with the setting publishes the standard library of the promised release",
              "kind": "work",
              "started": "2026-12-28T02:50:49Z",
              "finished": "2026-12-28T02:51:49Z",
              "report": "While kotlinFloor is set, a library with the JVM library plugin publishes the kotlin-stdlib of that release: on the Kotlin plugin 2.5.0 the version is written once the scripts have run, and on a newer one it is the default of the plugin's own property. A version the script states wins, and an invalid floor leaves the version alone and fails every Kotlin compilation. The checks of build-jvm-library pass: 85 tests of the gating, component and deterministic sets, none failed or skipped."
            },
            {
              "id": "kotlin-check",
              "name": "The check",
              "state": "done",
              "rows": [
                "floor-check",
                "floor-tests",
                "documents"
              ],
              "brief": "The publishing plugin holds what a module publishes to the promised release",
              "kind": "work",
              "steps": [
                {
                  "id": "reader",
                  "name": "the version line and the reader",
                  "state": "done",
                  "finished": "2026-12-28T02:52:10Z"
                },
                {
                  "id": "classpath",
                  "name": "the consumers' class path and its records",
                  "state": "done",
                  "finished": "2026-12-28T02:52:34Z"
                },
                {
                  "id": "scans",
                  "name": "the scans and findings",
                  "state": "done",
                  "finished": "2026-12-28T02:53:13Z"
                },
                {
                  "id": "task",
                  "name": "the task",
                  "state": "done",
                  "finished": "2026-12-28T02:53:37Z"
                },
                {
                  "id": "registration",
                  "name": "the registration",
                  "state": "done",
                  "finished": "2026-12-28T02:54:20Z"
                },
                {
                  "id": "tests",
                  "name": "the tests",
                  "state": "done",
                  "finished": "2026-12-28T03:00:57Z"
                }
              ],
              "started": "2026-12-28T02:51:49Z",
              "finished": "2026-12-28T03:00:57Z",
              "report": "The check verifyKotlinFloor holds a published library to its spartanBuild.kotlinFloor. It reads the Kotlin versions of the classes and module files in the module's jars, of its published metadata and of what a consumer compiles against, and names the dependency at fault where a finding comes from one. It is part of check and is skipped without a floor. The unit tests of build-publishing pass (401)."
            },
            {
              "id": "nested-builds",
              "name": "Nested builds",
              "state": "done",
              "rows": [
                "floor-tests"
              ],
              "brief": "The three plugins work together on real builds",
              "kind": "work",
              "started": "2026-12-28T03:00:57Z",
              "finished": "2026-12-28T03:20:09Z",
              "report": "Nested builds show the setting, the published standard library and the check on whole builds of sample modules: the versions in the classes and on the class paths, each finding with the dependency it comes from, the configuration cache and isolated projects. The integration sets pass: 21 tests in build-base, 27 in build-jvm-library and 95 in build-publishing."
            },
            {
              "id": "acceptance",
              "name": "Acceptance",
              "state": "done",
              "rows": [
                "floor-tests"
              ],
              "brief": "An older Kotlin reads a library that promises it",
              "kind": "work",
              "started": "2026-12-28T03:20:09Z",
              "finished": "2026-12-28T03:23:00Z",
              "report": "End-to-end builds take the framework from its test publication. A consumer on Kotlin 2.2.0 compiles against a library with the floor 2.2.0 and fails on the same library without one; a library on the Kotlin plugin 2.5.20-Beta1 publishes the standard library of its floor; a kotlin-dsl module passes the check without a published standard library; and the check is skipped in a library without a floor. The 23 tests of the three classes pass."
            },
            {
              "id": "prose",
              "name": "Documents",
              "state": "done",
              "rows": [
                "documents",
                "version"
              ],
              "brief": "The README, the change log and the design records describe the setting and the check",
              "kind": "work",
              "started": "2026-12-28T03:23:00Z",
              "finished": "2026-12-28T03:24:30Z",
              "report": "The README describes the Kotlin floor, how to choose a value, what follows it, what a script can still set and the check; the change log names the setting and the check under 1.1.0; and three passages of the roadmap and two of the framework's design say what now holds. Every Kotlin block the README shows builds, and the release documents pass their test."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "floor-tests",
                "documents"
              ],
              "brief": "The whole repository passes, with outcomes and times recorded",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "the build",
                  "state": "done",
                  "finished": "2026-12-28T03:28:49Z"
                },
                {
                  "id": "verify-integration",
                  "name": "the integration sets",
                  "state": "done",
                  "finished": "2026-12-28T03:29:58Z"
                },
                {
                  "id": "verify-acceptance",
                  "name": "the acceptance sets",
                  "state": "done",
                  "finished": "2026-12-28T03:37:12Z"
                },
                {
                  "id": "verify-docs",
                  "name": "the API reference",
                  "state": "done",
                  "finished": "2026-12-28T03:37:12Z"
                },
                {
                  "id": "verify-record",
                  "name": "the record",
                  "state": "done",
                  "finished": "2026-12-28T03:37:42Z"
                }
              ],
              "started": "2026-12-28T03:24:30Z",
              "finished": "2026-12-28T03:37:42Z",
              "report": "The whole repository builds and its checks pass: 21, 27 and 95 integration tests in build-base, build-jvm-library and build-publishing, 92 end-to-end and 3 nonfunctional acceptance tests, and the API reference with a page for the setting. No test failed or was skipped. The outcomes, the times and the state of each assumption are in the as-built record.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-28T03:39:08Z",
          "ended": "2026-12-28T03:51:41Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-28T03:39:08Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-28",
              "at": "2026-12-28T03:51:41Z",
              "findings": {
                "test": 9,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 9
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on 10 findings, 1 of them minor. The code is correct against the plan in everything the review traced. Nine findings are missing tests, most of them where the check meets Gradle's dependency graph or a newer Kotlin plugin. The tenth, counted with the code, is a README sentence that contradicts the new text. They touch four Rows: the standard library a library publishes, the check, the tests and the documents. The run reports that all 820 tests of the four changed modules pass. The fixes are made, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-28T04:12:36Z",
          "ended": "2026-12-28T04:24:26Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-28T04:12:36Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-28",
              "at": "2026-12-28T04:24:26Z",
              "findings": {
                "test": 1,
                "code": 1
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on 2 findings, both minor. The gaps of Quality Review 1 are closed, and no defect was found in the code or the tests. One test case is missing: a dependency that the script constrains and another module brings in. It touches two Rows: the check and the tests. The other finding, counted with the code, is on a document: two counts of test classes in the consequences are stale. The run reports that all 839 tests of the four changed modules pass. The test case is written on the spot and the Document step corrects the counts, with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-28T03:51:41Z",
          "ended": "2026-12-28T04:12:36Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-28T04:11:58Z",
            "note": "fixes"
          },
          "detail": "The setting, the published standard library and the check are now tested on more forms: a strict or preferred declaration, a constraint of the script or of a platform, a forced version, a dependency that cannot be resolved, malformed and unreadable files, a library without a floor on the newer Kotlin plugin, and the check between two modules under the configuration cache and isolated projects. Each plugin module has a gating test of the floor. One README sentence on checks that are off is corrected. The build and the touched sets pass: 100 integration tests in build-publishing, 94 end-to-end and 4 nonfunctional.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-28T04:11:58Z",
                "report": "The setting, the published standard library and the check are now tested on more forms: a strict or preferred declaration, a constraint of the script or of a platform, a forced version, a dependency that cannot be resolved, malformed and unreadable files, a library without a floor on the newer Kotlin plugin, and the check between two modules under the configuration cache and isolated projects. Each plugin module has a gating test of the floor. One README sentence on checks that are off is corrected. The build and the touched sets pass: 100 integration tests in build-publishing, 94 end-to-end and 4 nonfunctional."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "todo"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-28",
              "at": "2026-12-28T03:51:41Z",
              "findings": {
                "test": 9,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 9
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on 10 findings, 1 of them minor. The code is correct against the plan in everything the review traced. Nine findings are missing tests, most of them where the check meets Gradle's dependency graph or a newer Kotlin plugin. The tenth, counted with the code, is a README sentence that contradicts the new text. They touch four Rows: the standard library a library publishes, the check, the tests and the documents. The run reports that all 820 tests of the four changed modules pass. The fixes are made, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-28T04:24:26Z",
          "ended": "2026-12-28T04:37:38Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-28T04:36:55Z",
            "note": "fixes"
          },
          "detail": "The check's integration test now also holds that a dependency the module's own script only constrains is named with the dependency it comes through. The build and the change's own sets pass: 21, 27 and 101 integration tests in build-base, build-jvm-library and build-publishing, 94 end-to-end and 4 nonfunctional acceptance tests.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-28T04:36:55Z",
                "report": "The check's integration test now also holds that a dependency the module's own script only constrains is named with the dependency it comes through. The build and the change's own sets pass: 21, 27 and 101 integration tests in build-base, build-jvm-library and build-publishing, 94 end-to-end and 4 nonfunctional acceptance tests."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-28",
              "at": "2026-12-28T04:24:26Z",
              "findings": {
                "test": 1,
                "code": 1
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on 2 findings, both minor. The gaps of Quality Review 1 are closed, and no defect was found in the code or the tests. One test case is missing: a dependency that the script constrains and another module brings in. It touches two Rows: the check and the tests. The other finding, counted with the code, is on a document: two counts of test classes in the consequences are stale. The run reports that all 839 tests of the four changed modules pass. The test case is written on the spot and the Document step corrects the counts, with no further review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-28T04:37:38Z",
          "ended": "2026-12-28T06:21:13Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-28T06:19:06Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-28T04:37:38Z",
                "finished": "2026-12-28T05:05:23Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-28T05:05:23Z",
                "finished": "2026-12-28T05:24:30Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-28T05:24:30Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-28T05:24:30Z",
                "finished": "2026-12-28T05:58:18Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-28T05:58:18Z",
                "finished": "2026-12-28T06:00:38Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-28T06:01:41Z",
                "finished": "2026-12-28T06:13:32Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-28T06:13:32Z",
                "finished": "2026-12-28T06:19:06Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-28T06:21:13Z",
          "ended": "2026-12-28T06:22:14Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-28T06:21:13Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-28T06:22:14Z",
          "ended": "2026-12-28T06:40:55Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-28T06:37:06Z"
          },
          "detail": "Landed in PR #97."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-28",
        "at": "2026-12-28T03:51:41Z",
        "findings": {
          "test": 9,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 9
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "note": "Changes requested on 10 findings, 1 of them minor. The code is correct against the plan in everything the review traced. Nine findings are missing tests, most of them where the check meets Gradle's dependency graph or a newer Kotlin plugin. The tenth, counted with the code, is a README sentence that contradicts the new text. They touch four Rows: the standard library a library publishes, the check, the tests and the documents. The run reports that all 820 tests of the four changed modules pass. The fixes are made, then comes Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-28",
        "at": "2026-12-28T04:24:26Z",
        "findings": {
          "test": 1,
          "code": 1
        },
        "severity": {
          "minor": 2,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "note": "Changes requested on 2 findings, both minor. The gaps of Quality Review 1 are closed, and no defect was found in the code or the tests. One test case is missing: a dependency that the script constrains and another module brings in. It touches two Rows: the check and the tests. The other finding, counted with the code, is on a document: two counts of test classes in the consequences are stale. The run reports that all 839 tests of the four changed modules pass. The test case is written on the spot and the Document step corrects the counts, with no further review."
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
        "since": "2026-12-27T23:06:01Z",
        "ended": "2026-12-27T23:16:17Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-28T04:37:38Z",
          "finished": "2026-12-28T05:05:23Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-28T05:05:23Z",
          "finished": "2026-12-28T05:24:30Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-28T05:24:30Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-28T05:24:30Z",
          "finished": "2026-12-28T05:58:18Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-28T05:58:18Z",
          "finished": "2026-12-28T06:00:38Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-28T06:01:41Z",
          "finished": "2026-12-28T06:13:32Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-28T06:13:32Z",
          "finished": "2026-12-28T06:19:06Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-28",
      "ref": "research/README.md",
      "note": "Three questions: how the published standard library can follow a setting made late, what in a jar tells which Kotlin compiler reads it, and how a module's own build sees what its consumers compile against. 43 claims were re-checked at their sources and all hold, some in a narrower reading. One small plugin then held every part together, in throwaway builds on the Kotlin plugins 2.5.0 and 2.5.20-Beta1. The gaps written at the start from the issue, the roadmap's design and the code at the baseline are completed from this research."
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-28",
      "ref": "plan.md",
      "note": "The options laid from the roadmap stand. `plan.md` and the research behind it add those they ruled out, for the setting, the published standard library and the check, and weigh the tests and the documents."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-28",
      "ref": "plan.md",
      "note": "One setting with three readers, `kotlinFloor`, and a sixth published-output check. The plan departs from the issue in one place: a module that publishes no standard library is held to the floor for its own classes."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-28",
      "ref": "PR #97",
      "note": "merged as 52c27b7"
    }
  ],
  "trail": [
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Three answers on what the setting moves and what its check reads)"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Resumed at research"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research started: `published-standard-library`, `kotlin-version-of-a-jar`, `consumer-compile-class-path`"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `published-standard-library`",
      "ref": "research/published-standard-library.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `kotlin-version-of-a-jar`",
      "ref": "research/kotlin-version-of-a-jar.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research returned: `consumer-compile-class-path`",
      "ref": "research/consumer-compile-class-path.md"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Verification started: 3 findings"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted whole: the setting, the published standard library and the check, each with its signatures, tests, documents and place in seven stages."
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: every place it cites was compared with the code, five open points were tried in throwaway builds and settled, and the finding for a version no dependency asks for, the rules the new files meet, two tests and the ground for the version were made exact."
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record what changes for a library with and without the setting, the floor each library and module can state, what the later units take from it, the gaps the check leaves and the state of the five assumptions."
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Branch `feat/issue-68-kotlin-consumer-floor` cut; implementation starts at setting"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "setting done; standard-library current: The published standard library"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "standard-library done; kotlin-check current: The check"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "kotlin-check done; nested-builds current: Nested builds"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "nested-builds done; acceptance current: Acceptance"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "acceptance done; prose current: Documents"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "prose done; verification current: Verification"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Quality Review 1: changes requested, 10 findings (1 minor, 9 other; 9 test, 1 code)"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Correction: fixes"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (2 minor; 1 test, 1 code)"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Correction of Quality Review 2: fixes"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Landed in PR #97, merge 52c27b7",
      "ref": "PR #97"
    }
  ],
  "rows": [
    {
      "id": "floor-setting",
      "group": "Code",
      "name": "The setting for the Kotlin a library promises",
      "system": "base-plugin",
      "where": "`build-base`, `SpartanBuildExtension.kt`",
      "gap": {
        "kind": "missing",
        "summary": "A library cannot state the Kotlin it promises its consumers. `spartanBuild` has a setting for the oldest Java it runs on, and two for what its own compiler does: the language version, `\"2.5\"` by default, and the API version. The classes of a library compiled at 2.5 are read by compilers from 2.4 on, at 2.3 from 2.2 on, and Kotlin 2.5.0 compiles at no version below 2.2. MyGameTools compiles with 2.2.0 and MyGameClient with 2.1.20. Three things a library publishes decide which compiler reads it: the metadata of its own classes, the standard library it asks for and the libraries its API exposes. The settings reach the first alone.",
        "evidence": [
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:46` — `javaFloor`, the promise that has a setting",
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:56-71` — the language and the API version, both for the compiler",
          "`build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt:31-33` — the one default, and none for the API version",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:191-196` — which Kotlin each consumer compiles with",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:202-212` — which compilers read a library, by its language version",
          "`research/README.md:6-10` — the three things, and that the framework has settings for the first alone",
          "`research/published-standard-library.md:129-130` — language version 2.2 compiles with a deprecation warning, 2.3 without one"
        ],
        "source": "the research's introduction",
        "link": "research/README.md#research-the-kotlin-a-library-promises-its-consumers"
      },
      "options": [
        {
          "id": "floor-setting",
          "name": "A setting for the floor, which a library sets or leaves unset",
          "verdict": "accepted",
          "summary": "The Kotlin counterpart of `javaFloor`: a setting of the base plugin, open by parameter and Stable Core. Its name and its form are left to this issue.",
          "source": "the roadmap §8",
          "link": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability"
        },
        {
          "id": "defaults-everywhere",
          "name": "Every library at the framework's defaults, each consumer's compiler moved first",
          "why": "A released library's move would drop consumers it serves today, and the three builds that hold a floor would have nothing to move onto.",
          "verdict": "declined",
          "summary": "No new setting: the consumers move to a Kotlin that reads what the defaults publish.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        },
        {
          "id": "each-library-chooses",
          "name": "Each library choosing at its move between its floor and the defaults",
          "why": "A raised floor drops consumers, so it belongs in a major release, which the design already allows.",
          "verdict": "declined",
          "summary": "A library keeps its floor or gives it up when its build moves onto the framework.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        },
        {
          "id": "own-value-type",
          "name": "A value type of the framework's own for the release",
          "verdict": "declined",
          "why": "Kotlin's own `KotlinVersion` compares and prints already.",
          "summary": "The setting's value is read into a type that the framework defines.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-setting"
        },
        {
          "id": "rule-in-each-module",
          "name": "A copy of the rule in each plugin module",
          "verdict": "declined",
          "why": "Every reader would hold a rule and a message of its own, where one function in `build-base` serves them all.",
          "summary": "Each of the plugins that read the setting decides for itself what a Kotlin release is.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-setting"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`spartanBuild` gains `kotlinFloor`, the Kotlin release a library is built to, written in full, such as `\"2.3.0\"`.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`kotlinFloor: Property<String>` on `SpartanBuildExtension`, between `javaToolchain` and `kotlinLanguageVersion`. It has no convention. · The language version follows it. `kotlinLanguageVersion`'s convention becomes the floor's `major.minor`, and `\"2.5\"` while the floor is unset. The API version needs nothing: unset, it is the language version. · The floor is validated where it is read, inside the `map` that derives the language version. An invalid one throws only when a build reads the language version, and its message names `kotlinFloor`. A bare substring would blame `kotlinLanguageVersion` …",
              "hash": "322b6bba0f09"
            }
          },
          {
            "text": "It has no default.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`kotlinFloor: Property<String>` on `SpartanBuildExtension`, between `javaToolchain` and `kotlinLanguageVersion`. It has no convention. · The language version follows it. `kotlinLanguageVersion`'s convention becomes the floor's `major.minor`, and `\"2.5\"` while the floor is unset. The API version needs nothing: unset, it is the language version. · The floor is validated where it is read, inside the `map` that derives the language version. An invalid one throws only when a build reads the language version, and its message names `kotlinFloor`. A bare substring would blame `kotlinLanguageVersion` …",
              "hash": "322b6bba0f09"
            }
          },
          {
            "text": "While it is unset, nothing a library compiles at or publishes changes.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`spartanBuild` gains a setting for the Kotlin a library promises to those who compile against it, `kotlinFloor`, the counterpart of `javaFloor`, and `build-publishing` gains a published-output check that holds a module to it, `verifyKotlinFloor`.",
              "hash": "0a3b61853bac"
            }
          },
          {
            "text": "While it is set, its major and minor number are the default of the library's Kotlin language version.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`kotlinFloor: Property<String>` on `SpartanBuildExtension`, between `javaToolchain` and `kotlinLanguageVersion`. It has no convention. · The language version follows it. `kotlinLanguageVersion`'s convention becomes the floor's `major.minor`, and `\"2.5\"` while the floor is unset. The API version needs nothing: unset, it is the language version. · The floor is validated where it is read, inside the `map` that derives the language version. An invalid one throws only when a build reads the language version, and its message names `kotlinFloor`. A bare substring would blame `kotlinLanguageVersion` …",
              "hash": "322b6bba0f09"
            }
          },
          {
            "text": "A language version that a script states itself wins over it.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`spartanBuild` gains a setting for the Kotlin a library promises to those who compile against it, `kotlinFloor`, the counterpart of `javaFloor`, and `build-publishing` gains a published-output check that holds a module to it, `verifyKotlinFloor`.",
              "hash": "0a3b61853bac"
            }
          },
          {
            "text": "A value that is no Kotlin release in full fails a build that needs it, with a message that names the setting.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`kotlinFloor: Property<String>` on `SpartanBuildExtension`, between `javaToolchain` and `kotlinLanguageVersion`. It has no convention. · The language version follows it. `kotlinLanguageVersion`'s convention becomes the floor's `major.minor`, and `\"2.5\"` while the floor is unset. The API version needs nothing: unset, it is the language version. · The floor is validated where it is read, inside the `map` that derives the language version. An invalid one throws only when a build reads the language version, and its message names `kotlinFloor`. A bare substring would blame `kotlinLanguageVersion` …",
              "hash": "322b6bba0f09"
            }
          },
          {
            "text": "It is final once a plugin has read it.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`kotlinFloor: Property<String>` on `SpartanBuildExtension`, between `javaToolchain` and `kotlinLanguageVersion`. It has no convention. · The language version follows it. `kotlinLanguageVersion`'s convention becomes the floor's `major.minor`, and `\"2.5\"` while the floor is unset. The API version needs nothing: unset, it is the language version. · The floor is validated where it is read, inside the `map` that derives the language version. An invalid one throws only when a build reads the language version, and its message names `kotlinFloor`. A bare substring would blame `kotlinLanguageVersion` …",
              "hash": "322b6bba0f09"
            }
          }
        ],
        "defense": "One value has three readers: the base plugin takes the default language version from it, the JVM library plugin the published standard library, and the check the line nothing may be above. It names a release in full because the standard library needs one. It has no default, so no library that builds on the framework today sees a change. It is final once read, because the Kotlin plugin 2.5.0 takes the standard library's version once, after the scripts, and a later value has to be an error and not half applied.",
        "steps": [
          {
            "id": "extension-setting",
            "what": "Add the setting beside `javaToolchain`, and say in the KDoc of the language version that it follows the setting.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt",
              "build-base/api/build-base.api"
            ],
            "check": "the API check of `build-base` passes with one line more",
            "link": "plan.md#61-bspartanbuildextensionkt-changed"
          },
          {
            "id": "language-default",
            "what": "Make the setting's major and minor number the default of the language version, and the setting final once read.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt"
            ],
            "check": "`SpartanBuildExtensionComponentTest` passes",
            "link": "plan.md#62-bbuildbasepluginkt-changed"
          },
          {
            "id": "release-rule",
            "what": "Write the one rule for what a Kotlin release in full is, with its message, for every plugin that reads the setting.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/KotlinFloor.kt",
              "build-base/src/main/kotlin/com/spartanlabs/build/ExperimentalSpartanBuildApi.kt"
            ],
            "check": "`KotlinFloorDeterministicTest` passes",
            "link": "plan.md#63-bkotlinfloorkt-new"
          }
        ],
        "tests": [
          "deterministic — `KotlinFloorDeterministicTest`, new: the releases it takes, each form it refuses, and the message letter for letter",
          "component — `SpartanBuildExtensionComponentTest`, changed: no default, the language version that follows, a script's own value that wins, and an invalid value that fails only when it is read",
          "integration — `BuildScriptIntegrationTest`, changed: a script that sets every setting sets this one too"
        ],
        "risks": [
          "A floor lasts as long as the Kotlin plugin the framework carries compiles for it. Kotlin 2.5.0 has dropped 2.1 and deprecated 2.2.",
          "At `\"2.2.0\"` the Kotlin plugin warns of the deprecated language version. A build that turns warnings into errors fails until it passes `-Xsuppress-version-warnings`.",
          "That an IDE import of a library with the setting works is assumed; none was tried."
        ],
        "source": "plan.md §5.1, §6.1 to §6.5, §3, §10",
        "link": "plan.md#51-the-setting"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`spartanBuild` was given `kotlinFloor`, a Kotlin release written in full."
          },
          {
            "state": "as-planned",
            "text": "It was built with no default, as planned."
          },
          {
            "state": "as-planned",
            "text": "With the setting unset, the language version kept its own default. The nested build that holds the published standard library to the Kotlin plugin's own there, in `ChecksWiringIntegrationTest`, passes."
          },
          {
            "state": "as-planned",
            "text": "While it is set, the default of the library's Kotlin language version follows it."
          },
          {
            "state": "as-planned",
            "text": "A language version that a script states itself was left to win over it, as planned."
          },
          {
            "state": "as-planned",
            "text": "A value that is no release was made to fail every build that needs it, with a message that names the setting: a build that reads the language version, one that runs the check and, with the JVM library plugin, every Kotlin compilation, also where the script states the language version itself. A build that needs none of these, such as `help`, passes."
          },
          {
            "state": "as-planned",
            "text": "It was made final once a plugin has read it, as planned."
          }
        ],
        "files": [
          "build-base/api/build-base.api",
          "build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt",
          "build-base/src/main/kotlin/com/spartanlabs/build/ExperimentalSpartanBuildApi.kt",
          "build-base/src/main/kotlin/com/spartanlabs/build/KotlinFloor.kt",
          "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt"
        ],
        "commits": [
          "4a1ee96"
        ]
      }
    },
    {
      "id": "published-stdlib",
      "group": "Code",
      "name": "The standard library a library publishes",
      "system": "jvm-library-plugin",
      "where": "`build-jvm-library`, `BuildJvmLibraryPlugin.kt`",
      "gap": {
        "kind": "missing",
        "summary": "The standard library a library publishes does not follow its Kotlin settings. The plugin hands the language and the API version to the compiler and names no standard library, so the library publishes the one the Kotlin plugin adds, 2.5.0. A 2.2.0 compiler cannot read that one, whatever language version the library is compiled at. It also moves with the framework: a release that carries a newer Kotlin brings a newer standard library into what a library publishes. The Kotlin plugin's own value for it, `coreLibrariesVersion`, is a plain string, set when the plugin is applied and used once, when Gradle first reads the dependencies, so it cannot follow a setting that a script makes later. Kotlin dependencies declared without a version take the same value. The beta of the next Kotlin release, 2.5.20-Beta1, replaces it with a property that is final once read.",
        "evidence": [
          "`build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt:80-94` — the settings reach the compiler's options alone",
          "`gradle/libs.versions.toml:6` — the Kotlin the framework carries, 2.5.0",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:109-111` — no plugin module names the standard library, so a library publishes 2.5.0",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:214-216` — why the standard library has to follow the language version",
          "`README.md:170-172` — a newer standard library can come with a release of the framework",
          "`research/published-standard-library.md:36-42` — the value has no Gradle property behind it, and each of its readers runs once",
          "`research/published-standard-library.md:62-69` — what 2.5.20-Beta1 changes, and the failure of a build that reads the value and then writes it",
          "`research/published-standard-library.md:167-168` — with the standard library alone declared at 2.3.0, a `kotlin-reflect` beside it still asks for 2.5.0",
          "`research/README.md:241-242` — in a trial build a consumer on Kotlin 2.2.0 read a library published at 2.3.0, and refused the same library published as it is today"
        ],
        "source": "`published-standard-library.md`, Findings",
        "link": "research/published-standard-library.md#findings"
      },
      "options": [
        {
          "id": "follows-the-setting",
          "name": "The published standard library follows the setting, and stays as it is while the setting is unset",
          "verdict": "accepted",
          "summary": "Unset, a library publishes what it does today, so no library that builds on the framework sees a change.",
          "source": "the roadmap §8",
          "link": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability"
        },
        {
          "id": "one-way-alone",
          "name": "The way of the Kotlin plugin 2.5.0 alone",
          "verdict": "declined",
          "why": "On 2.5.20 every build with the setting would fail while it is configured, because reading the new property makes it final.",
          "summary": "The version is written once the scripts have run, whichever Kotlin plugin the build names.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-published-standard-library"
        },
        {
          "id": "write-without-comparing",
          "name": "The version written without looking at what stands there",
          "verdict": "declined",
          "why": "It would overwrite what a script stated.",
          "summary": "The setting's release goes into the Kotlin plugin's value whatever that holds.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-published-standard-library"
        },
        {
          "id": "declared-dependency",
          "name": "A `kotlin-stdlib` that the plugin declares itself",
          "verdict": "declined",
          "why": "Kotlin dependencies without a version would still publish 2.5.0, and the framework would have to find a declared standard library by itself.",
          "summary": "A dependency of the framework's own keeps the Kotlin plugin from adding one.",
          "source": "`published-standard-library.md`, Recommendation",
          "link": "research/published-standard-library.md#recommendation"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "With the JVM library plugin, a library publishes `kotlin-stdlib` at the release that `kotlinFloor` names.",
            "ref": "plan.md#52-the-published-standard-library",
            "excerpt": {
              "ref": "plan.md#52-the-published-standard-library",
              "heading": "5.2 The published standard library",
              "paragraph": "The JVM library plugin feeds the Kotlin plugin's own value for the version. The Kotlin plugin then handles by itself a `kotlin-stdlib` the script declares, a BOM or a constraint, `kotlin.stdlib.default.dependency=false`, `kotlin-stdlib-jdk8`, and `kotlin-reflect` or `kotlin-test` declared without a version, which follow the floor.",
              "hash": "878e3e652bac"
            }
          },
          {
            "text": "A standard library that a script states itself wins over the setting.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`spartanBuild` gains a setting for the Kotlin a library promises to those who compile against it, `kotlinFloor`, the counterpart of `javaFloor`, and `build-publishing` gains a published-output check that holds a module to it, `verifyKotlinFloor`.",
              "hash": "0a3b61853bac"
            }
          },
          {
            "text": "The plugin sets the version in the way the Kotlin plugin 2.5.0 has or in the one 2.5.20 brings, whichever the build runs on.",
            "ref": "plan.md#52-the-published-standard-library",
            "excerpt": {
              "ref": "plan.md#52-the-published-standard-library",
              "heading": "5.2 The published standard library",
              "paragraph": "The JVM library plugin feeds the Kotlin plugin's own value for the version. The Kotlin plugin then handles by itself a `kotlin-stdlib` the script declares, a BOM or a constraint, `kotlin.stdlib.default.dependency=false`, `kotlin-stdlib-jdk8`, and `kotlin-reflect` or `kotlin-test` declared without a version, which follow the floor.",
              "hash": "878e3e652bac"
            }
          },
          {
            "text": "A library's tests keep the standard library that `kotlin-test` asks for.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`spartanBuild` gains a setting for the Kotlin a library promises to those who compile against it, `kotlinFloor`, the counterpart of `javaFloor`, and `build-publishing` gains a published-output check that holds a module to it, `verifyKotlinFloor`.",
              "hash": "0a3b61853bac"
            }
          }
        ],
        "defense": "The plugin feeds the Kotlin plugin's own value for the version. The Kotlin plugin then goes on handling what a script declares, a BOM or a constraint, and dependencies such as `kotlin-reflect` without a version, which follow the setting too. Two ways are needed because a root script may name a newer Kotlin plugin than the framework carries, and 2.5.20 replaces the plain value by a property. An invalid setting leaves the standard library alone, so `help` runs, and every Kotlin compile task fails on it.",
        "steps": [
          {
            "id": "feed-version",
            "what": "Give the Kotlin plugin's version of the standard library the setting as its default, by the property where the plugin has one and once the scripts have run where it has none.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/KotlinStandardLibrary.kt"
            ],
            "check": "`KotlinStandardLibraryComponentTest` passes",
            "link": "plan.md#66-jkotlinstandardlibrarykt-new"
          },
          {
            "id": "compile-input",
            "what": "Call it from the plugin, and make the checked setting an input of every Kotlin compile task.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`CompilationIntegrationTest` and `InvalidSettingIntegrationTest` pass",
            "link": "plan.md#67-jbuildjvmlibrarypluginkt-changed"
          },
          {
            "id": "language-message",
            "what": "Let the message of an unknown language version say that it follows the setting.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt"
            ],
            "check": "`SettingValuesDeterministicTest` passes",
            "link": "plan.md#68-jsettingvalueskt-changed"
          }
        ],
        "tests": [
          "component — `KotlinStandardLibraryComponentTest`, new: the setting made before and after the plugin, a script's own version, an unset and an invalid setting, and the lookup of the newer property on a stand-in",
          "component — `AppliedPluginsComponentTest` and `CompilerSettingsComponentTest`, changed: nothing reads the setting while plugins are applied, and the language version follows it",
          "integration — `CompilationIntegrationTest`, changed: the classes and the standard library at the setting, and the tests at 2.5.0",
          "integration — `InvalidSettingIntegrationTest`, changed: `help` passes, and a compilation fails and names the setting"
        ],
        "risks": [
          "2.5.20 is a beta. If its final release changes the property's name or finality, builds with the setting fail while they are configured, and a fix release follows.",
          "On the Kotlin plugin 2.5.0 a `coreLibrariesVersion` at the plugin's own version counts as none stated.",
          "A script that resolves a class path while it runs has the plugin's own standard library fixed there. The check finds it."
        ],
        "source": "plan.md §5.2, §6.6 to §6.8, §3, §10",
        "link": "plan.md#52-the-published-standard-library"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "While `kotlinFloor` is set, a library with the JVM library plugin was made to publish the `kotlin-stdlib` of that release. An invalid value leaves the version alone and fails every Kotlin compilation. The value behind that has another name in the code than in the plan.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "A local value has another name (section 6.7). In `BuildJvmLibraryPlugin.configureCompilers` the floor's release is `kotlinRelease`, not `release`, since the function already has a `release`, that of the Java compiler. The plan has the name from the sketch in `published-standard-library.md`. · The KDoc differs from the plan's in three points (section 6). · That of `kotlinLanguageVersion` also says that an invalid floor fails a build that needs the value while the setting is unset. Section 5.1 has it so, and throwaway builds showed it. · That of `coreKotlinLibrariesVersion` says that the Kotlin …",
              "hash": "af6bcc3e94f9"
            }
          },
          {
            "state": "as-planned",
            "text": "A version of the standard library that the script states was left to win, at once or in an `afterEvaluate`. On the Kotlin plugin 2.5.0, a `coreLibrariesVersion` at the plugin's own version counts as none stated, as the plan says."
          },
          {
            "state": "as-planned",
            "text": "Both ways were built. On the Kotlin plugin 2.5.0 the version is written once the scripts have run, and on a newer one it is the default of the plugin's own property. The end-to-end build of a library on the Kotlin plugin 2.5.20-Beta1 publishes the standard library of its floor. The fixes for Quality Review 1 test two more libraries on the newer plugin: one without a floor, and one that states its version."
          },
          {
            "state": "as-planned",
            "text": "The nested build of a library with the setting, in `CompilationIntegrationTest`, passes: its main class paths hold the promised standard library, and its tests keep the one that `kotlin-test` asks for."
          }
        ],
        "changes": [
          {
            "what": "A local value in `BuildJvmLibraryPlugin` that holds the floor's release is named `kotlinRelease`, where the plan has `release`.",
            "why": "The function already has a `release`, for the Java compiler.",
            "when": "As-built record",
            "link": "final-implementation.md#deviations",
            "ref": "9a133e3"
          }
        ],
        "files": [
          "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt",
          "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/KotlinStandardLibrary.kt",
          "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt"
        ],
        "commits": [
          "9a133e3"
        ]
      }
    },
    {
      "id": "floor-check",
      "group": "Code",
      "name": "The check of what a consumer's compiler reads",
      "system": "published-output-checks",
      "where": "`build-publishing`, the published-output checks",
      "gap": {
        "kind": "missing",
        "summary": "No check looks at the Kotlin a consumer needs. The Java floor has a check that reads the jar, the module metadata and the runtime classpath; none of the five checks knows a Kotlin floor. The release-metadata check compares a dependency with a strict pin that the script states itself, one exact version. A new check also meets modules that publish no Kotlin standard library: a Gradle plugin module may compile against Gradle's own, and a version catalog has none. The publishing plugin has no reader for the Kotlin version of a class or of a jar's module file, and a consumer's compiler tests both. The one reader in this repository is in the test harness, which is not published, and it reads no module file. The module's own compile class path does not show what a consumer compiles against: an `implementation` dependency raises the versions there, and not for the consumer.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt:19-32` — the five checks, by name",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt:78-102` — what the Java-floor check holds a module to",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt:85-91` — the versions the release-metadata check reads: strict pins and snapshots",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ModuleKind.kt:28-36` — the three kinds of module that are published",
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:48-50` — a plugin module here publishes no standard library",
          "`research/README.md:53` — no reader of class files or of Kotlin's metadata on the plugin's runtime class path",
          "`research/kotlin-version-of-a-jar.md:49-50` — when a compiler refuses a module file, and when a class",
          "`research/kotlin-version-of-a-jar.md:53-54` — the two can differ in one jar, so neither alone is enough",
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/JarClasses.kt:80` — the harness's reader, of classes in a jar",
          "`research/kotlin-version-of-a-jar.md:117-120` — what that reader lacks for a published check",
          "`research/consumer-compile-class-path.md:107` — the compile class path showed the standard library 2.4.10 where consumers got 2.4.0"
        ],
        "source": "`kotlin-version-of-a-jar.md`, The two places",
        "link": "research/kotlin-version-of-a-jar.md#2-the-two-places"
      },
      "options": [
        {
          "id": "check-that-passes-without",
          "name": "A published-output check that holds the standard library to the floor, and passes a module that publishes none",
          "verdict": "accepted",
          "summary": "A new check name beside the five. A Gradle plugin module without a Kotlin standard library and a version catalog pass it.",
          "source": "the roadmap §10.4",
          "link": "../65-roadmap-after-1-0-0/architecture.md#104-what-is-new"
        },
        {
          "id": "one-line-ahead",
          "name": "An allowance of one line above the floor",
          "verdict": "declined",
          "why": "Kotlin does not promise that a compiler reads one line ahead. It can be added later without a break.",
          "summary": "A dependency one line above passes, since a compiler often reads it.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "switch-or-exceptions",
          "name": "A switch for the check, or a list of dependencies it passes over",
          "verdict": "declined",
          "why": "Nothing needs one, and each can be added later without a break. The setting itself is the switch.",
          "summary": "A setting of the check's own turns it off, or names what it leaves out.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "own-compile-class-path",
          "name": "The module's own compile class path, read as it is",
          "verdict": "declined",
          "why": "An `implementation` dependency raises the versions there, and not for a consumer.",
          "summary": "The check reads the class path the module already has.",
          "source": "`consumer-compile-class-path.md` §4",
          "link": "research/consumer-compile-class-path.md#4-the-alternatives"
        },
        {
          "id": "library-reader",
          "name": "`kotlin-metadata-jvm` or ASM to read the jars",
          "verdict": "declined",
          "why": "The first reads no class file, the second refuses class files newer than it knows, and either would be a new dependency in the plugin's POM.",
          "summary": "A published library reads the Kotlin version of each class.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-what-a-jar-says"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyKotlinFloor` becomes the sixth published-output check.",
            "ref": "plan.md#53-the-check",
            "excerpt": {
              "ref": "plan.md#53-the-check",
              "heading": "5.3 The check",
              "paragraph": "`verifyKotlinFloor` is the fifth check of the jar and the sixth published-output check.",
              "hash": "02332e4b5153"
            }
          },
          {
            "text": "It is part of `check` in every module that publishes a jar.",
            "ref": "plan.md#53-the-check",
            "excerpt": {
              "ref": "plan.md#53-the-check",
              "heading": "5.3 The check",
              "paragraph": "`verifyKotlinFloor` is the fifth check of the jar and the sixth published-output check.",
              "hash": "02332e4b5153"
            }
          },
          {
            "text": "It is skipped while `kotlinFloor` is unset.",
            "ref": "plan.md#53-the-check",
            "excerpt": {
              "ref": "plan.md#53-the-check",
              "heading": "5.3 The check",
              "paragraph": "`verifyKotlinFloor` is the fifth check of the jar and the sixth published-output check.",
              "hash": "02332e4b5153"
            }
          },
          {
            "text": "It holds the module's own classes to the floor, also in a module that publishes no standard library.",
            "ref": "plan.md#how-the-points-of-the-issue-are-met",
            "excerpt": {
              "ref": "plan.md#how-the-points-of-the-issue-are-met",
              "heading": "How the points of the issue are met",
              "paragraph": "Point 5 departs from the issue's words in one place. A missing standard library is no finding, but the module's own classes are held to the floor too: a consumer's compiler reads them whatever standard library is published. So a Gradle plugin module without a published standard library fails when its classes are above the floor.",
              "hash": "d657a636a3af"
            }
          },
          {
            "text": "A missing standard library is no finding.",
            "ref": "plan.md#how-the-points-of-the-issue-are-met",
            "excerpt": {
              "ref": "plan.md#how-the-points-of-the-issue-are-met",
              "heading": "How the points of the issue are met",
              "paragraph": "Point 5 departs from the issue's words in one place. A missing standard library is no finding, but the module's own classes are held to the floor too: a consumer's compiler reads them whatever standard library is published. So a Gradle plugin module without a published standard library fails when its classes are above the floor.",
              "hash": "d657a636a3af"
            }
          },
          {
            "text": "It reads the standard library and the Kotlin classes that the module's `api` dependencies expose to a consumer's compiler.",
            "ref": "plan.md#54-what-consumers-compile-against",
            "excerpt": {
              "ref": "plan.md#54-what-consumers-compile-against",
              "heading": "5.4 What consumers compile against",
              "paragraph": "A resolvable configuration of the check's own, `kotlinFloorClasspath`, holds it.",
              "hash": "1d2d47b656f2"
            }
          },
          {
            "text": "It does not look at `implementation` dependencies.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Multiplatform modules, which are [#15][i15]'s. · The floors that libraries and this repository hold by hand. Each moves with its own work (2.3). · `implementation` dependencies, and the standard library a consumer runs with. · An allowance of one line ahead. Kotlin does not promise it. It can be added later without a break. · A switch for the check, or a list of dependencies it passes over. Nothing needs one, and each can be added later without a break. · The open defects of the other checks: an earlier report left in place ([#87][i87]), a setting from a value source that leaves a check out …",
              "hash": "8c53758d890f"
            }
          },
          {
            "text": "Versions compare by major and minor number, with no allowance for a line above the floor.",
            "ref": "plan.md#55-what-a-jar-says",
            "excerpt": {
              "ref": "plan.md#55-what-a-jar-says",
              "heading": "5.5 What a jar says",
              "paragraph": "The plugin reads it with a small reader of its own. `kotlin-metadata-jvm` reads no class file, ASM refuses class files newer than it knows, and neither is on the plugin's run-time class path today, which keeps its POM as it is. For a jar or a folder:",
              "hash": "127f22feb77e"
            }
          },
          {
            "text": "A finding names the dependency at fault.",
            "ref": "plan.md#56-findings-and-texts",
            "excerpt": {
              "ref": "plan.md#56-findings-and-texts",
              "heading": "5.6 Findings and texts",
              "paragraph": "One finding stands for each jar and version: it names one entry and counts the rest. A class of a pre-release compiler has a finding of its own kind, whatever its version. The order is the module's own classes, module metadata, standard libraries, classes of dependencies.",
              "hash": "580c04f8f8c1"
            }
          }
        ],
        "defense": "The check reads what a consumer's compiler reads, so it goes further than the published standard library the roadmap named: a compiler reads the module's own classes whatever standard library is published. A Gradle plugin module that publishes none therefore passes for that, and fails when its classes are above the floor. What consumers compile against gets a class path of the check's own. The rule is stricter than a compiler by design, and a failure's last line says so and names the ways out.",
        "steps": [
          {
            "id": "reader",
            "what": "Write the comparison of two versions by their line, and the reader of what a class states of its compiler.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinLine.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinClassFile.kt"
            ],
            "check": "`KotlinLineDeterministicTest` and `KotlinClassFileDeterministicTest` pass",
            "link": "plan.md#610-mkotlinclassfilekt-new"
          },
          {
            "id": "classpath",
            "what": "Resolve what a consumer compiles against, and keep who asks for which standard library as plain records.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerClassPath.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerGraph.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt"
            ],
            "check": "`ChecksRegistrationComponentTest` passes, with the class path's attributes and parents",
            "link": "plan.md#611-mconsumerclasspathkt-new"
          },
          {
            "id": "scans",
            "what": "Scan jars, folders and the module metadata, and word the findings.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorScan.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorFindings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt"
            ],
            "check": "`KotlinFloorScanComponentTest` and `KotlinFloorFindingsDeterministicTest` pass",
            "link": "plan.md#613-mkotlinfloorscankt-new"
          },
          {
            "id": "task",
            "what": "Write the task, with its report and its one failure.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyKotlinFloor.kt"
            ],
            "check": "`VerifyKotlinFloorComponentTest` passes",
            "link": "plan.md#615-mverifykotlinfloorkt-new"
          },
          {
            "id": "registration",
            "what": "Register the check with the others of the jar and join it to `check`, building nothing while the setting is unset.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorCheck.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`ChecksNamesGatingTest` and `PluginAppliesGatingTest` pass with the sixth name",
            "link": "plan.md#616-mkotlinfloorcheckkt-new"
          }
        ],
        "tests": [
          "deterministic — `KotlinLineDeterministicTest`, `KotlinFloorFindingsDeterministicTest` and `KotlinClassFileDeterministicTest`, new: the comparison, each finding's text, and class files made in memory",
          "component — `KotlinFloorScanComponentTest` and `VerifyKotlinFloorComponentTest`, new: real jars and a folder, each kind of finding, their order and the report",
          "component — `ChecksRegistrationComponentTest`, changed: part of `check`, skipped while unset, and the tasks its inputs need",
          "component — `GradlePluginModuleComponentTest` and `VersionCatalogModuleComponentTest`, changed: there in a plugin module, off in a catalog",
          "gating — `ChecksNamesGatingTest` and `PluginAppliesGatingTest`, changed: the sixth name",
          "integration — `KotlinFloorCheckIntegrationTest`, new: modules that pass, and modules that fail and name the dependency"
        ],
        "risks": [
          "Some faults pass the check and first show at a consumer: what a `force` hides, an `api` library that `versionMapping` raises, the classes of a further variant, and an inline function that calls a newer standard library.",
          "A dependency one line above the floor fails, although a compiler often reads it.",
          "A build with strict dependency locking needs lock state for `kotlinFloorClasspath`.",
          "It rests on `addAllLater`, a call of Gradle's that is still incubating; #70 meets it when the tested Gradle moves."
        ],
        "source": "plan.md §1, §5.3 to §5.6, §6.9 to §6.20, §10",
        "link": "plan.md#53-the-check"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`verifyKotlinFloor` was built, the sixth published-output check beside the five there were."
          },
          {
            "state": "as-planned",
            "text": "It was made part of `check` in every module that publishes a jar, a library as much as a Gradle plugin module. In a version catalog it is off."
          },
          {
            "state": "as-planned",
            "text": "It was built to be skipped while `kotlinFloor` is unset, with nothing built or resolved for it. The end-to-end build of a library without a floor shows the skip."
          },
          {
            "state": "as-planned",
            "text": "The classes and the module files in the module's own jar are held to the floor whether or not the module publishes a standard library. A class made by a pre-release compiler is a finding whatever its version. In `KotlinFloorCheckIntegrationTest`, a module with the Kotlin plugin alone fails for its own classes."
          },
          {
            "state": "as-planned",
            "text": "A module that publishes no standard library has no finding for that. The end-to-end build of a `kotlin-dsl` module, which publishes none, passes the check. The nested build of a Gradle plugin module, in `KotlinFloorCheckIntegrationTest`, shows that Gradle's own API and the Kotlin it brings are not read."
          },
          {
            "state": "as-planned",
            "text": "It was built to read the standard library that a consumer compiles against, by the version Gradle selects and by the one in the published metadata, and the Kotlin classes and module files that the module's `api` dependencies expose. The fixes for Quality Review 1 brought its nested builds, in `KotlinFloorCheckIntegrationTest`, from 11 tests to 16, and those for Quality Review 2 to 17."
          },
          {
            "state": "as-planned",
            "text": "Dependencies declared with `implementation` were left out, as planned. The nested build shows it on a module with a newer `implementation` dependency, which passes. The standard library of such a dependency is a finding only where a `versionMapping` publishes its version to those who compile against the module."
          },
          {
            "state": "as-planned",
            "text": "Versions are compared by their major and minor number, with no allowance for a line above the floor. A newer patch of the floor's own line passes. `KotlinLineDeterministicTest` holds the comparison."
          },
          {
            "state": "as-planned",
            "text": "A finding on a dependency's classes names the dependency, and the one of the script it comes through. A finding on a standard library names who asks for it, or gives Gradle's reasons where nothing asks for a version above the floor, as with a `force`. The nested build shows these on real modules, also for a newer module reached through another module."
          }
        ],
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerClassPath.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerGraph.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinClassFile.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorCheck.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorFindings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorScan.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinLine.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyKotlinFloor.kt"
        ],
        "commits": [
          "3783df2"
        ]
      }
    },
    {
      "id": "floor-tests",
      "group": "Tests",
      "name": "Tests of the floor and of its check",
      "system": "jvm-library-plugin",
      "where": "the test sets of `build-base`, `build-jvm-library` and `build-publishing`, and `acceptance-tests`",
      "gap": {
        "kind": "missing",
        "summary": "No test holds the standard library a library publishes to a Kotlin the library promises. The tests of the plugins cover the defaults of the two Kotlin settings and what reaches the compilers. Where a test reads a library's published dependencies, it looks for the standard library by name and not by version. The library of the acceptance tests pins its own by hand, at the framework's Kotlin. The markers have such a test: their consumers resolve the standard library 2.3.0 alone. A library's own tests cannot stand in for one: in the trial builds they kept the standard library 2.5.0, through `kotlin-test`, while the library published 2.3.0.",
        "evidence": [
          "`build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt:58-60` — the defaults of the two Kotlin settings",
          "`build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt:90-100` — the settings, as they reach both compilers",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt:133` — the POM's one dependency, by its name",
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryReleaseEndToEndTest.kt:164` — the standard library a consumer resolves, at any version",
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/LibrarySample.kt:240-247` — the sample's own strict pin",
          "`markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/e2e/annotation/MarkersConsumersEndToEndTest.kt:91-98` — the markers' test of 2.3.0",
          "`research/published-standard-library.md:116` — the tests' class paths, with 2.3.0 published",
          "`research/published-standard-library.md:171` — so they do not show that a library runs on 2.3.0"
        ],
        "source": "#68",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68"
      },
      "options": [
        {
          "id": "nested-builds-and-end-to-end",
          "name": "In memory, nested builds and an end-to-end proof",
          "verdict": "accepted",
          "why": "Only builds outside the three plugins show that an older compiler reads the library and that the next Kotlin plugin publishes the promised standard library.",
          "summary": "The rules are held in memory, the three plugins run on real files in nested builds, and builds of their own show the older compiler and the next Kotlin plugin.",
          "source": "plan.md §9",
          "link": "plan.md#9-test-plan"
        },
        {
          "id": "nested-builds-alone",
          "name": "In memory and nested builds alone",
          "verdict": "declined",
          "why": "A stand-in for the newer Kotlin plugin proves only what the test assumes, and nothing shows that an older compiler reads the library.",
          "summary": "A stand-in takes the place of the newer Kotlin plugin, and no consumer on an older Kotlin is built.",
          "source": "plan.md §9",
          "link": "plan.md#9-test-plan"
        },
        {
          "id": "every-kotlin-release",
          "name": "Consumers on every Kotlin release known today",
          "verdict": "declined",
          "why": "The Kotlin plugin 2.5.0 compiles for nothing below 2.2, so this tests more than can be promised, and each release costs a build.",
          "summary": "A consumer on each release compiles against the library.",
          "source": "plan.md §9",
          "link": "plan.md#9-test-plan"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Tests in memory hold the rules of the setting, the reader and the findings.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "Three kinds of proof, each needed:",
              "hash": "309deaf60693"
            }
          },
          {
            "text": "Nested builds run the three plugins on real files.",
            "ref": "plan.md#94-build-publishing-nested-builds",
            "excerpt": {
              "ref": "plan.md#94-build-publishing-nested-builds",
              "heading": "9.4 `build-publishing`, nested builds",
              "paragraph": "Each class runs whole builds of sample modules, which apply the framework's plugins as a library does.",
              "hash": "a8fed3746475"
            }
          },
          {
            "text": "A consumer on Kotlin 2.2.0 compiles against a library that promises it.",
            "ref": "plan.md#95-acceptance-tests-end-to-end",
            "excerpt": {
              "ref": "plan.md#95-acceptance-tests-end-to-end",
              "heading": "9.5 `acceptance-tests`, end to end",
              "paragraph": "`KotlinFloorEndToEndTest`:",
              "hash": "0937bb2f4243"
            }
          },
          {
            "text": "A build on the Kotlin plugin 2.5.20-Beta1 publishes the promised standard library.",
            "ref": "plan.md#95-acceptance-tests-end-to-end",
            "excerpt": {
              "ref": "plan.md#95-acceptance-tests-end-to-end",
              "heading": "9.5 `acceptance-tests`, end to end",
              "paragraph": "`KotlinFloorEndToEndTest`:",
              "hash": "0937bb2f4243"
            }
          }
        ],
        "defense": "Each kind of proof shows what the others cannot. Rules and wiring are held in memory, where a case costs little. Nested builds show the plugins on real files, with the configuration cache and isolated projects on. The e2e builds alone show the promise itself: a compiler of Kotlin 2.2.0 reads a library that promises it, and refuses the same library without the setting. The third of them has to show by its log which way it went, so it cannot pass on the carried Kotlin plugin.",
        "steps": [
          {
            "id": "nested-check",
            "what": "Run the check on modules that pass and modules that fail, in one nested build.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/KotlinFloorCheckIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-publishing:integrationTest`",
            "link": "plan.md#94-build-publishing-nested-builds"
          },
          {
            "id": "nested-plugins",
            "what": "Give the existing nested builds of the three modules a floor, or the assertion that nothing moves without one.",
            "files": [
              "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt"
            ],
            "check": "the three modules' `integrationTest` tasks pass",
            "link": "plan.md#9-test-plan"
          },
          {
            "id": "acceptance-floor",
            "what": "Publish a library with a floor and one without, compile consumers on Kotlin 2.2.0 against both, and publish once on the Kotlin plugin 2.5.20-Beta1.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinFloorEndToEndTest.kt"
            ],
            "check": "`./gradlew :acceptance-tests:e2eTest`",
            "link": "plan.md#95-acceptance-tests-end-to-end"
          },
          {
            "id": "acceptance-samples",
            "what": "Set a floor in the `kotlin-dsl` sample, and hold that the check is skipped in a library without one.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt"
            ],
            "check": "`./gradlew :acceptance-tests:e2eTest`",
            "link": "plan.md#95-acceptance-tests-end-to-end"
          }
        ],
        "tests": [
          "deterministic — four new classes, and `SettingValuesDeterministicTest`, changed",
          "component — three new classes, and those that hold the settings and the checks, changed",
          "gating — `ChecksNamesGatingTest` and `PluginAppliesGatingTest`, changed",
          "integration — `KotlinFloorCheckIntegrationTest`, new, and eight classes changed",
          "e2e — `KotlinFloorEndToEndTest`, new, and two classes changed"
        ],
        "risks": [
          "The sets that start nested builds take longer. They are timed before and after, and the documented time is corrected where it no longer holds.",
          "The e2e builds need Maven Central, which may answer 429, and one needs the Kotlin plugin 2.5.20-Beta1 from there.",
          "One older compiler is under test, 2.2.0. For the others the rule stands on Kotlin's sources."
        ],
        "source": "plan.md §9, §3, §10; consequences.md §8",
        "link": "plan.md#9-test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The test support of `build-jvm-library` has one function that the plan does not list. It evaluates an in-memory project.",
            "why": "The Kotlin plugin 2.5.0 takes the version of the standard library once the scripts have run, so a test in memory has to bring a project that far.",
            "when": "The published standard library",
            "ref": "9a133e3",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The test support of `build-publishing` has one file that the plan does not list, `KotlinFiles.kt`. It makes class files, module files and jars of any Kotlin version in memory.",
            "why": "Four test classes share it, since no compiler makes a class of each form the check reads.",
            "when": "The check",
            "link": "final-implementation.md#deviations",
            "ref": "3783df2"
          },
          {
            "what": "`KotlinFloorCheckIntegrationTest` has one case more than the plan lists: a newer module reached through another module.",
            "why": "It shows the dependency path of a finding on a real graph.",
            "when": "Nested builds",
            "link": "final-implementation.md#deviations",
            "ref": "3783df2"
          },
          {
            "what": "More forms and failures are tested than the plan lists: a strict or preferred declaration, a constraint of the script or of a platform, a forced version, a dependency that cannot be resolved, malformed and unreadable files, dependencies that do not match their names, a version of the standard library stated late or at the Kotlin plugin's own, a library without a floor and one that states its version on the newer Kotlin plugin, and the check between two modules under the configuration cache and isolated projects. Each plugin module also has a gating test of the floor.",
            "why": "Quality Review 1 found nine tests missing. The plan's own tests left these forms and failures open.",
            "when": "Fixes for Quality Review 1's findings",
            "link": "final-implementation.md#deviations",
            "ref": "final-implementation.md#deviations"
          },
          {
            "what": "The Gradle plugin module of the check's integration test has the floor 2.3.0 instead of 2.4.0.",
            "why": "Gradle's own API brings `kotlin-stdlib` 2.4.0. At the floor 2.3.0 the case fails when the check does not leave that API out.",
            "when": "Fixes for Quality Review 1's findings",
            "link": "final-implementation.md#deviations",
            "ref": "3783df2"
          },
          {
            "what": "`KotlinFloorCheckIntegrationTest` has one more case that the plan does not list: a dependency that the script only constrains and that another dependency brings in.",
            "why": "Quality Review 2 found it missing. The finding has to name the dependency it comes through.",
            "when": "Fixes for Quality Review 2's findings",
            "link": "final-implementation.md#deviations",
            "ref": "3783df2"
          },
          {
            "what": "The test support of `build-publishing` has one constant that the plan does not list, `KOTLIN_FLOOR` in `CheckSamples.kt`.",
            "why": "The samples of three integration test classes set the same floor, 2.4.0.",
            "when": "Nested builds",
            "link": "final-implementation.md#deviations",
            "ref": "3783df2"
          },
          {
            "what": "The tests in memory hold more forms than the plan lists: a class of a pre-release compiler as a finding of its own, a module file deeper under `META-INF/` or outside it, a published metadata file that is missing or malformed, an annotation without a kind, and a selected version that cannot be compared.",
            "why": "The design or a finding says how the check treats each, and the plan's list of tests leaves them out.",
            "when": "The check",
            "link": "final-implementation.md#deviations",
            "ref": "3783df2"
          }
        ],
        "statements": [
          {
            "state": "amended",
            "text": "The tests in memory were written with the code and pass. They were 85 each in `build-base` and in `build-jvm-library`, and 401 in `build-publishing`, before Quality Review 1, and are 87, 88 and 407 since its fixes. Among the new ones are a gating test of the floor in each plugin module and malformed and unreadable files. The test support has one function, one file and one constant that the plan does not list.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "A local value has another name (section 6.7). In `BuildJvmLibraryPlugin.configureCompilers` the floor's release is `kotlinRelease`, not `release`, since the function already has a `release`, that of the Java compiler. The plan has the name from the sketch in `published-standard-library.md`. · The KDoc differs from the plan's in three points (section 6). · That of `kotlinLanguageVersion` also says that an invalid floor fails a build that needs the value while the setting is unset. Section 5.1 has it so, and throwaway builds showed it. · That of `coreKotlinLibrariesVersion` says that the Kotlin …",
              "hash": "af6bcc3e94f9"
            }
          },
          {
            "state": "amended",
            "text": "The nested builds ran the three plugins on sample modules. The integration sets had 21 tests in `build-base`, 27 in `build-jvm-library` and 95 in `build-publishing`, where the fixes for Quality Review 1 brought them to 100 and those for Quality Review 2 to 101. They pass, with more cases than the plan lists. The check between two modules is held under the configuration cache and isolated projects too.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "A local value has another name (section 6.7). In `BuildJvmLibraryPlugin.configureCompilers` the floor's release is `kotlinRelease`, not `release`, since the function already has a `release`, that of the Java compiler. The plan has the name from the sketch in `published-standard-library.md`. · The KDoc differs from the plan's in three points (section 6). · That of `kotlinLanguageVersion` also says that an invalid floor fails a build that needs the value while the setting is unset. Section 5.1 has it so, and throwaway builds showed it. · That of `coreKotlinLibrariesVersion` says that the Kotlin …",
              "hash": "af6bcc3e94f9"
            }
          },
          {
            "state": "as-planned",
            "text": "A consumer on Kotlin 2.2.0 compiled against a library with the floor 2.2.0, and failed on one without a floor. The acceptance sets pass, with 94 end-to-end and 4 nonfunctional tests since the fixes for Quality Review 1."
          },
          {
            "state": "amended",
            "text": "A library on the Kotlin plugin 2.5.20-Beta1 published the standard library of its floor. The fixes for Quality Review 1 test a library without a floor on it as well, and one that states its version, which the plan does not list.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "A local value has another name (section 6.7). In `BuildJvmLibraryPlugin.configureCompilers` the floor's release is `kotlinRelease`, not `release`, since the function already has a `release`, that of the Java compiler. The plan has the name from the sketch in `published-standard-library.md`. · The KDoc differs from the plan's in three points (section 6). · That of `kotlinLanguageVersion` also says that an invalid floor fails a build that needs the value while the setting is unset. Section 5.1 has it so, and throwaway builds showed it. · That of `coreKotlinLibrariesVersion` says that the Kotlin …",
              "hash": "af6bcc3e94f9"
            }
          }
        ],
        "files": [
          "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
          "build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinFloorDeterministicTest.kt",
          "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/KotlinFloorGatingTest.kt",
          "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/KotlinStandardLibraryComponentTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/KotlinFloorGatingTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt",
          "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/InMemoryProjects.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/GradlePluginModuleComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/KotlinFloorScanComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyKotlinFloorComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VersionCatalogModuleComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinClassFileDeterministicTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinFloorFindingsDeterministicTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinLineDeterministicTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/ChecksNamesGatingTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/KotlinFloorGatingTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/KotlinFloorCheckIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/CheckSamples.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/KotlinFiles.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinFloorEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt"
        ],
        "commits": [
          "4a1ee96",
          "9a133e3",
          "3783df2",
          "9dd405b"
        ]
      }
    },
    {
      "id": "documents",
      "group": "Documents",
      "name": "The README, the KDoc and the changelog",
      "system": "base-plugin",
      "where": "`README.md`, `SpartanBuildExtension.kt`, `ChecksSettings.kt`, `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "No document says how a library states the Kotlin its consumers need. The README lists the settings, what the JVM library plugin does with each, and the five published-output checks, none of them for a Kotlin floor. It tells a library to expect a newer standard library from a release of the framework, and names no way to hold it. The changelog has nothing under [Unreleased].",
        "evidence": [
          "`README.md:193-202` — the settings of `spartanBuild`",
          "`README.md:239-244` — what the JVM library plugin does with each",
          "`README.md:161` — the five checks, as part of the framework's surface",
          "`README.md:478-501` — what each check holds a module to",
          "`README.md:169-173` — a newer standard library with a release of the framework",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt:16-21` — the checks, as the settings' KDoc lists them",
          "`CHANGELOG.md:9` — [Unreleased], empty"
        ],
        "source": "#68",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68"
      },
      "options": [
        {
          "id": "documents-in-place",
          "name": "README, KDoc, CHANGELOG and the landed documents",
          "verdict": "accepted",
          "why": "A reader finds the meaning, a way to choose a value and what the setting promises where the other settings stand.",
          "summary": "The README explains the setting beside the others, the KDoc states each promise, the CHANGELOG names both additions, and the landed documents that say otherwise are amended.",
          "source": "plan.md §8",
          "link": "plan.md#8-documentation-impact"
        },
        {
          "id": "settings-row-alone",
          "name": "A row in the settings tables alone",
          "verdict": "declined",
          "why": "It leaves a reader without the meaning of the word and without a way to choose a value.",
          "summary": "The settings tables of the README gain one row and nothing else.",
          "source": "plan.md §8",
          "link": "plan.md#8-documentation-impact"
        },
        {
          "id": "page-of-its-own",
          "name": "A page of its own on the project site",
          "verdict": "declined",
          "why": "It would be the only one there for a single setting.",
          "summary": "The project site explains the floor on a page to itself.",
          "source": "plan.md §8",
          "link": "plan.md#8-documentation-impact"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README says what a floor means, how to choose a value and what a script can still set.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "The texts are drafts, to be fitted to each file. Each place is given by its line at the baseline.",
              "hash": "32d78ae3c799"
            }
          },
          {
            "text": "The KDoc says what each new declaration promises.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "The README says what \"floor\" means here, how to choose a value, what follows it and what a script can still set, with the samples; the KDoc says what each declaration promises; the CHANGELOG names both additions; and the landed documents that say otherwise are amended. A row in the settings tables alone would leave a reader without the meaning of the word and without a way to choose a value. A page of its own on the project site would be the only one there for a single setting.",
              "hash": "df96e4c509c5"
            }
          },
          {
            "text": "The CHANGELOG names the setting and the check.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "The texts are drafts, to be fitted to each file. Each place is given by its line at the baseline.",
              "hash": "32d78ae3c799"
            }
          },
          {
            "text": "The landed documents that say otherwise are amended.",
            "ref": "plan.md#82-the-landed-documents",
            "excerpt": {
              "ref": "plan.md#82-the-landed-documents",
              "heading": "8.2 The landed documents",
              "paragraph": "The roadmap, `../65-roadmap-after-1-0-0/architecture.md`, three passages amended in place, since they state what this unit adds:",
              "hash": "576542b49c42"
            }
          }
        ],
        "defense": "The word floor means two things in the README: for the markers it is the oldest compiler that reads them, and for a library the release it is built to. The new text tells the two apart, and says that reading one line ahead is common and not promised. A test builds the README's scripts, so each changed one has to configure as it stands. The roadmap said that the check passes a module without a standard library, and its passages are amended to say that the module's own classes are held all the same.",
        "steps": [
          {
            "id": "prose-readme",
            "what": "Explain the floor, how to choose a value, what follows it and what a script can still set, and add the sixth check.",
            "files": [
              "README.md"
            ],
            "check": "`ReadmeSnippetsEndToEndTest` builds the changed scripts",
            "link": "plan.md#81-the-documents-that-move"
          },
          {
            "id": "prose-changelog",
            "what": "Name the setting and the check under Added.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "`ReleaseDocumentsGatingTest` passes",
            "link": "plan.md#81-the-documents-that-move"
          },
          {
            "id": "prose-landed",
            "what": "Amend three passages of the roadmap, and add two dated callouts to the framework's design.",
            "files": [
              "docs/plans/65-roadmap-after-1-0-0/architecture.md",
              "docs/plans/1-jvm-build-framework/architecture.md"
            ],
            "check": "each passage says what the check does",
            "link": "plan.md#82-the-landed-documents"
          }
        ],
        "tests": [
          "e2e — `ReadmeSnippetsEndToEndTest`, unchanged: it builds the README's changed blocks",
          "gating — `ReleaseDocumentsGatingTest` of `build-logic`, unchanged: the README and the changelog are at the version"
        ],
        "risks": [
          "From the merge until the release that holds the setting, the README describes what Maven Central does not serve yet."
        ],
        "source": "plan.md §8, §8.1, §8.2; consequences.md §2",
        "link": "plan.md#81-the-documents-that-move"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The README was given the Kotlin floor: how to choose a value, what follows it, what a script can still set, and the check. Every Kotlin block it shows builds. The fixes for Quality Review 1 corrected one sentence on checks that are off, which contradicted the new text."
          },
          {
            "state": "amended",
            "text": "The KDoc says what the setting and `kotlinFloorRelease` promise, that the language version follows the setting, and when the check runs. It says more than the plan's, or says it otherwise, in three points. The API reference was built from it and has a page for each of the two.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "A local value has another name (section 6.7). In `BuildJvmLibraryPlugin.configureCompilers` the floor's release is `kotlinRelease`, not `release`, since the function already has a `release`, that of the Java compiler. The plan has the name from the sketch in `published-standard-library.md`. · The KDoc differs from the plan's in three points (section 6). · That of `kotlinLanguageVersion` also says that an invalid floor fails a build that needs the value while the setting is unset. Section 5.1 has it so, and throwaway builds showed it. · That of `coreKotlinLibrariesVersion` says that the Kotlin …",
              "hash": "af6bcc3e94f9"
            }
          },
          {
            "state": "as-planned",
            "text": "The CHANGELOG names both under `1.1.0`, and the release documents pass their test."
          },
          {
            "state": "as-planned",
            "text": "Three passages of the roadmap and two of the framework's design were made to say what now holds."
          }
        ],
        "files": [
          "README.md",
          "CHANGELOG.md",
          "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt",
          "build-base/src/main/kotlin/com/spartanlabs/build/KotlinFloor.kt",
          "build-base/src/main/kotlin/com/spartanlabs/build/ExperimentalSpartanBuildApi.kt",
          "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
          "docs/plans/65-roadmap-after-1-0-0/architecture.md",
          "docs/plans/1-jvm-build-framework/architecture.md"
        ],
        "commits": [
          "4a1ee96",
          "9a133e3",
          "3783df2",
          "b5220d4",
          "b9ee3a6",
          "dfc363e"
        ],
        "changes": [
          {
            "what": "The KDoc of `kotlinLanguageVersion` also says that an invalid floor fails a build that needs the language version while that is unset.",
            "why": "The plan's design has it so, and throwaway builds showed it. The plan's text of the KDoc leaves it out.",
            "when": "Document",
            "link": "final-implementation.md#deviations",
            "ref": "b9ee3a6"
          },
          {
            "what": "The KDoc of `coreKotlinLibrariesVersion` says that the Kotlin plugin has the property from 2.5.20-Beta1 on, where the plan has 2.5.20.",
            "why": "The beta has the property already.",
            "when": "Document",
            "link": "final-implementation.md#deviations",
            "ref": "b9ee3a6"
          },
          {
            "what": "The KDoc of the internal declarations has the parameters, the properties and the failures that the plan's sketches leave out.",
            "why": "What does not parse is a failure in the plan's design, so the KDoc of the class file's reader names two failures more.",
            "when": "Document",
            "link": "final-implementation.md#deviations",
            "ref": "b9ee3a6"
          }
        ]
      }
    },
    {
      "id": "version",
      "group": "Release",
      "name": "The framework line's next version",
      "system": "base-plugin",
      "where": "`gradle.properties` and `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The moves of the libraries need this in a release, and no version holds it yet. A new setting and a new check name are additions to the framework's surface. The framework line stands at `1.1.0`, which has its section in the changelog and no tag yet; the latest release is `1.0.1`.",
        "evidence": [
          "`gradle.properties:6` — the framework line at `1.1.0`",
          "`CHANGELOG.md:11` — 1.1.0, dated 2026-12-27",
          "no tag `1.1.0` on GitHub, read on 2026-12-27",
          "`README.md:166-167` — a release that adds to the surface is a feature release",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:1016-1029` — the moves that need `build-base` from this release"
        ],
        "source": "the roadmap §10.2",
        "link": "../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies"
      },
      "options": [
        {
          "id": "feature-release",
          "name": "A feature release of the framework line",
          "verdict": "accepted",
          "summary": "A new setting and a new check name make it one.",
          "source": "the roadmap §10.2",
          "link": "../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The change is a feature of the framework's version line.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "A feature release by R-150: one setting and one check are added, and nothing a library publishes today changes.",
              "hash": "78fcdfa4c30c"
            }
          },
          {
            "text": "It rides in `1.1.0` while that is unreleased when it lands.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "A feature release by R-150: one setting and one check are added, and nothing a library publishes today changes.",
              "hash": "78fcdfa4c30c"
            }
          },
          {
            "text": "It takes `1.2.0` where `1.1.0` is released first.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "A feature release by R-150: one setting and one check are added, and nothing a library publishes today changes.",
              "hash": "78fcdfa4c30c"
            }
          },
          {
            "text": "The markers' version does not move.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "A feature release by R-150: one setting and one check are added, and nothing a library publishes today changes.",
              "hash": "78fcdfa4c30c"
            }
          }
        ],
        "defense": "One setting and one check are added, and nothing a library publishes today changes, which makes it a feature. `1.1.0` is set and not released, and the step from `1.0.1` that a feature calls for is already in it, so nothing moves while that holds. The change itself publishes nothing; the release is a step of its own.",
        "steps": [
          {
            "id": "version-place",
            "what": "Put the two entries under `1.1.0` while it is unreleased. Where it is released first, move the version, the README's coordinate and a new section of the changelog to `1.2.0` together.",
            "files": [
              "CHANGELOG.md",
              "gradle.properties",
              "README.md"
            ],
            "check": "`ReleaseDocumentsGatingTest` holds the three to one version",
            "link": "plan.md#83-the-version"
          }
        ],
        "tests": [
          "gating — `ReleaseDocumentsGatingTest` of `build-logic`, unchanged: the README's coordinate and the changelog's section are at the version"
        ],
        "risks": [
          "The moves of WebTools, MyGameTools, GeneralTools and SpartanGraphics wait for the release, not for the merge."
        ],
        "source": "plan.md §8.3; consequences.md §1, §3",
        "link": "plan.md#83-the-version"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "It was recorded as one: the changelog names the setting and the check under a feature release of the framework."
          },
          {
            "state": "as-planned",
            "text": "The entries were put under `1.1.0`, which was set and not released when this landed. It was released on 2026-12-29."
          },
          {
            "state": "as-planned",
            "text": "This was not needed: when this landed, `1.0.1` was still the latest release of the framework."
          },
          {
            "state": "as-planned",
            "text": "The markers' version did not move: `markersVersion` stays at `1.0.0`, and the change does not touch `gradle.properties`."
          }
        ],
        "files": [
          "CHANGELOG.md"
        ],
        "commits": [
          "b5220d4"
        ]
      }
    },
    {
      "id": "multiplatform-modules",
      "group": "Left for later",
      "name": "The floor of a multiplatform module",
      "system": "base-plugin",
      "where": "the multiplatform library plugin, #15",
      "gap": {
        "kind": "missing",
        "summary": "A multiplatform library gets no floor from this issue. The framework has no plugin for one yet, and the publishing plugin refuses the module. The multiplatform plugin, #15, reads the same setting of the base plugin as the JVM library plugin does, and is designed with it in place. What holds for a JVM library does not carry over whole: `coreLibrariesVersion` is one value for every target, and JavaScript and Wasm need a standard library no older than their compiler.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:23` — a multiplatform module is refused",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:460-463` — the floor comes before the multiplatform plugin, in the base plugin's settings",
          "#68 — #15 is designed with the floor in place",
          "`research/published-standard-library.md:137-141` — a multiplatform library needs an answer for each target"
        ],
        "source": "the roadmap §6",
        "link": "../65-roadmap-after-1-0-0/architecture.md#6-interactions"
      },
      "options": [
        {
          "id": "floor-first",
          "name": "The floor first, in the settings both target plugins read",
          "verdict": "accepted",
          "summary": "It belongs to the base plugin, and #15 takes it from there.",
          "source": "the roadmap §6",
          "link": "../65-roadmap-after-1-0-0/architecture.md#6-interactions"
        },
        {
          "id": "multiplatform-first",
          "name": "The multiplatform plugin first, with the floor designed inside it",
          "why": "It is the largest unit, the floor belongs in the base settings before it, and the publishing plugin has not yet met Maven Central in an upload.",
          "verdict": "declined",
          "summary": "It would free the three libraries that wait for #15 soonest.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Multiplatform modules stay with #15, whose standard library differs by target.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Multiplatform modules, which are [#15][i15]'s. · The floors that libraries and this repository hold by hand. Each moves with its own work (2.3). · `implementation` dependencies, and the standard library a consumer runs with. · An allowance of one line ahead. Kotlin does not promise it. It can be added later without a break. · A switch for the check, or a list of dependencies it passes over. Nothing needs one, and each can be added later without a break. · The open defects of the other checks: an earlier report left in place ([#87][i87]), a setting from a value source that leaves a check out …",
              "hash": "8c53758d890f"
            }
          }
        ],
        "defense": "The setting stands in the base plugin, so #15 finds it there with the rule for its value, and the check takes the class path it reads from outside, which #15 can hand in for each target. The JVM target's standard library would be at the floor and the others' at the Kotlin plugin's.",
        "steps": [],
        "tests": [],
        "risks": [
          "`kotlinFloorClasspath` is one configuration for a module, so a module with several targets needs one for each. The code that gives the standard library its default is internal to `build-jvm-library`; the design of #15 settles where it lives."
        ],
        "source": "plan.md §4, §12; consequences.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Multiplatform modules were left to #15, which is open. The publishing plugin still refuses such a module, and `kotlinFloor` stands on the base plugin's extension, where #15 can read it.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "What each of the roadmap's later units takes from here is in `plan.md` section 12. What this change means for them besides:",
              "hash": "6dd586101161"
            }
          }
        ]
      }
    },
    {
      "id": "hand-held-floors",
      "group": "Left for later",
      "name": "The floors that builds hold by hand",
      "system": "base-plugin",
      "where": "`build-logic`, GeneralTools and SpartanGraphics",
      "gap": {
        "kind": "debt",
        "summary": "Three builds hold a Kotlin floor by hand today: the markers here, GeneralTools' branch for `3.0.0`, and SpartanGraphics. Each states the language and API version and pins the standard library to match. This issue moves none of them. A build uses only what is published, so each moves in an issue of its own once a release holds the setting; the markers' is #80.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts:30-33` — the markers' language and API version",
          "`build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts:54-56` — the standard library the markers declare",
          "`gradle/build.versions.toml:9-11` — its version, 2.3.0",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:235` — the other two builds, file by file"
        ],
        "source": "the roadmap §2.5",
        "link": "../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not"
      },
      "options": [
        {
          "id": "each-in-its-own-unit",
          "name": "Each build moved in an issue of its own, after the release",
          "verdict": "accepted",
          "summary": "The moves of WebTools, MyGameTools, GeneralTools and SpartanGraphics, and that of the markers, need `build-base` from the release that holds the floor.",
          "source": "the roadmap §10.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Each library keeps the floor it holds by hand until its own move sets `kotlinFloor` in its place.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Multiplatform modules, which are [#15][i15]'s. · The floors that libraries and this repository hold by hand. Each moves with its own work (2.3). · `implementation` dependencies, and the standard library a consumer runs with. · An allowance of one line ahead. Kotlin does not promise it. It can be added later without a break. · A switch for the check, or a list of dependencies it passes over. Nothing needs one, and each can be added later without a break. · The open defects of the other checks: an earlier report left in place ([#87][i87]), a setting from a value source that leaves a check out …",
              "hash": "8c53758d890f"
            }
          },
          {
            "text": "This repository's own floors stay until a release that has the setting builds its modules.",
            "ref": "plan.md#23-where-this-repository-holds-a-kotlin-floor-by-hand",
            "excerpt": {
              "ref": "plan.md#23-where-this-repository-holds-a-kotlin-floor-by-hand",
              "heading": "2.3 Where this repository holds a Kotlin floor by hand",
              "paragraph": "None of these changes here. A module of this repository can state the setting only once a release of the framework that has it builds the module.",
              "hash": "3f068c6d59d4"
            }
          }
        ],
        "defense": "A build can state the setting only once a release that has it builds that build. The markers follow with #80, and the framework's own three plugin modules with #79 or the first change after it. WebTools, MyGameTools, GeneralTools and SpartanGraphics state theirs in their own moves; GeneralTools and SpartanGraphics wait for #15 as well.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until each move, these floors are kept by hand, and the new check does not look at them."
        ],
        "source": "plan.md §2.3, §4; consequences.md §3",
        "link": "plan.md#23-where-this-repository-holds-a-kotlin-floor-by-hand"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No library's build was changed by this work. `1.1.0`, released on 2026-12-29, is the first release with `kotlinFloor`, so each can take it from there.",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "No library and no module takes the setting with this change. Each states its floor in the work the table names, and needs a release that holds the setting. What the libraries hold by hand today is in the roadmap's section 2.5, and who compiles against them in its section 2.4.",
              "hash": "edea81de5258"
            }
          },
          {
            "state": "as-planned",
            "text": "This repository's own floors stayed. The files of `build-logic` and `gradle/build.versions.toml` that hold them did not change. The markers' floor is left to #80, and that of the framework's own plugin modules to #79 or the first change after it. Both issues are open.",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "No library and no module takes the setting with this change. Each states its floor in the work the table names, and needs a release that holds the setting. What the libraries hold by hand today is in the roadmap's section 2.5, and who compiles against them in its section 2.4.",
              "hash": "edea81de5258"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "A library can state the Kotlin release it promises to those who compile against it. While it does, it publishes classes and a `kotlin-stdlib` that a compiler of that release reads, and its `check` fails where something a consumer's compiler reads is above it. A library that states none publishes the same files as before. The change itself publishes nothing: it reaches a build with `1.1.0`, the framework's feature release of 2026-12-29.",
    "release": {
      "bump": "none",
      "rides": "1.1.0",
      "note": "`1.1.0` was set before this change and was released on 2026-12-29 with it. The markers' version does not move."
    },
    "none": null,
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:build-base`",
        "kind": "artifact",
        "system": "base-plugin",
        "effect": "additive",
        "summary": "One public setting more, and one function behind `@ExperimentalSpartanBuildApi`, each with a page of its own in the API reference. Nothing is removed or renamed.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`io.github.spartanlaboratories:build-jvm-library`",
        "kind": "artifact",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "Its public API and the dependencies in its POM stay. It gives the published standard library its default from the setting.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`io.github.spartanlaboratories:build-publishing`",
        "kind": "artifact",
        "system": "published-output-checks",
        "effect": "additive",
        "summary": "Its public API and the dependencies in its POM stay. It has a sixth published-output check.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-catalog` and `markers-core`",
        "kind": "artifact",
        "system": null,
        "effect": "none",
        "summary": "The catalog names the three plugins at the release's version, as in every release. `markers-core` has a version line of its own, which does not move.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that does not set `kotlinFloor`",
        "kind": "consumer",
        "system": "base-plugin",
        "effect": "none",
        "summary": "It compiles at the same versions and publishes the same files. It has one task more, which is skipped, and one configuration more, which the `dependencies` report lists and resolves.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that sets `kotlinFloor`",
        "kind": "consumer",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "Its classes and its `kotlin-stdlib` are readable by a compiler of the release it names. Its `check` fails, and names the dependency at fault, where something a consumer's compiler reads is above the floor.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A module without the JVM library plugin",
        "kind": "consumer",
        "system": "published-output-checks",
        "effect": "additive",
        "summary": "The setting moves nothing there, and the check alone holds the module. A Gradle plugin module that publishes no standard library is held for its own classes and its `api` dependencies.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "WebTools, MyGameTools, GeneralTools and SpartanGraphics",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Each can state its floor in its own move to the framework, from `1.1.0` on, which holds the setting. None takes it with this change, and GeneralTools and SpartanGraphics wait for #15 as well.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "#15, #21, #67, #69, #70, #79 and #80, later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The multiplatform plugin (#15) takes the setting and hands the check a class path for each target. #69 says whether the classes of published fixtures are held, #67 what the setting means for an application, and #79 and #80 are where this repository's own modules can state theirs.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Whoever runs this repository's nested-build tests",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "The integration set of `build-publishing` and the e2e set run one class more each, and the nonfunctional set runs the check in its builds. The new e2e class fetches the Kotlin plugin 2.5.20-Beta1 from Maven Central, about 115 MB.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "A library that builds on the framework today",
        "need": "none",
        "system": "base-plugin",
        "summary": "Nothing to set and nothing to change.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that promises its consumers a Kotlin",
        "need": "optional",
        "system": "base-plugin",
        "summary": "It sets `kotlinFloor` to a release in full, `\"2.2.0\"` or newer, in place of the versions it holds by hand. At `\"2.2.0\"` a build that turns warnings into errors also passes `-Xsuppress-version-warnings`.",
        "link": "plan.md#81-the-documents-that-move"
      },
      {
        "who": "A library with the marker of `markers-core` in its API",
        "need": "optional",
        "system": "base-plugin",
        "summary": "It can state no floor below `\"2.3.0\"`, the Kotlin the markers are built to.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A module without the JVM library plugin that sets a floor",
        "need": "optional",
        "system": "published-output-checks",
        "summary": "Its script sets the `languageVersion` and `coreLibrariesVersion` itself, since the setting moves neither there.",
        "link": "plan.md#81-the-documents-that-move"
      },
      {
        "who": "A library with a floor and strict dependency locking",
        "need": "optional",
        "system": "published-output-checks",
        "summary": "It writes lock state for `kotlinFloorClasspath`, as Gradle's failure says.",
        "link": "plan.md#10-risks-and-edge-cases"
      }
    ],
    "api": [
      {
        "surface": "`SpartanBuildExtension.kotlinFloor`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "base-plugin",
        "summary": "The Kotlin release a library promises, in full, with no default. While it is set, it is the default of `kotlinLanguageVersion` and, with the JVM library plugin, of the published `kotlin-stdlib`. It is final once read.",
        "link": "plan.md#58-seams-and-tiers"
      },
      {
        "surface": "The task name `verifyKotlinFloor`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "published-output-checks",
        "summary": "The sixth published-output check. The name stays through `1.x`; the report, the failure texts and the configuration's name carry no promise.",
        "link": "plan.md#58-seams-and-tiers"
      },
      {
        "surface": "`kotlinFloorRelease`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "base-plugin",
        "summary": "The one rule for the setting's value, behind `@ExperimentalSpartanBuildApi`. It is for plugins built on the base plugin, and may change in a minor release.",
        "link": "plan.md#63-bkotlinfloorkt-new"
      }
    ],
    "conversion": [],
    "changes": [
      {
        "what": "The change is released with `1.1.0`. The plan left `1.2.0` open, for the case that `1.1.0` was released before this landed.",
        "why": "When this landed, `1.1.0` was not released, and the latest release of the framework was `1.0.1`.",
        "when": "Document",
        "ref": "b801bc7",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "entry": "downstream.0",
        "system": "base-plugin",
        "what": "The setting has a page of its own in the API reference too. The plan named one for `kotlinFloorRelease` alone.",
        "why": "The reference built from the finished KDoc has a page for each of the two.",
        "when": "Document",
        "ref": "final-implementation.md#verification",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "entry": "downstream.9",
        "what": "The nonfunctional set of `acceptance-tests` runs the check in its builds too. The plan had only the integration set of `build-publishing` and the e2e set run more.",
        "why": "The check between two modules is now tested under the configuration cache and isolated projects, which the plan's tests left out.",
        "when": "Fixes for Quality Review 1's findings",
        "ref": "9dd405b",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "entry": "downstream.9",
        "what": "The plan expected the integration set of `build-publishing` and the e2e set to take longer. The runs do not show it for the first, which took 2 min 56 s against 3 min 42 s before. The e2e and nonfunctional sets together took 6 min 9 s, against 4 min 3 s in #78's record.",
        "why": "Each time is a single run with the downloads in place. How long a first run takes was not measured.",
        "when": "Document",
        "ref": "final-implementation.md#verification",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "downstream.6",
        "system": "published-output-checks",
        "what": "One more known gap is recorded: no one test has a module that publishes no standard library fail for its own classes.",
        "why": "The two halves are tested apart, and only a throwaway build had both in one module.",
        "when": "Document",
        "ref": "b801bc7",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "downstream.5",
        "system": "published-output-checks",
        "what": "One more known gap is recorded: a dependency that asks for a standard library by a strict version alone has no test. It bears only on whether a finding names that dependency.",
        "why": "No build script asks that way, since Gradle's `strictly` sets the required version too.",
        "when": "Document",
        "ref": "b801bc7",
        "link": "consequences.md#8-known-gaps"
      }
    ],
    "source": "consequences.md §1 to §4, §7, §8; final-implementation.md; plan.md §5.8, §8.1, §8.3, §10",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "bf1340b",
        "merge": "52c27b7",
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
          "changed": true,
          "before": {
            "lines": 27,
            "classes": 5,
            "members": 12
          },
          "after": {
            "lines": 28,
            "classes": 5,
            "members": 13
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 1,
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
            "lines": 63,
            "classes": 10,
            "members": 33
          },
          "after": {
            "lines": 63,
            "classes": 10,
            "members": 33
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
    "base": "197ce0f",
    "updated": "2026-12-28T04:36:55Z",
    "added": [
      {
        "class": "KotlinFloorDeterministicTest",
        "module": "build-base",
        "testSet": "deterministic",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinFloorDeterministicTest.kt",
        "tests": 25,
        "rows": [
          "floor-setting",
          "floor-tests"
        ],
        "stage": "setting",
        "result": {
          "state": "passed",
          "passed": 25,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "KotlinStandardLibraryComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/KotlinStandardLibraryComponentTest.kt",
        "tests": 7,
        "rows": [
          "published-stdlib",
          "floor-tests"
        ],
        "stage": "standard-library",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      },
      {
        "class": "KotlinLineDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinLineDeterministicTest.kt",
        "tests": 23,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 23,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "KotlinClassFileDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinClassFileDeterministicTest.kt",
        "tests": 18,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      },
      {
        "class": "KotlinFloorFindingsDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinFloorFindingsDeterministicTest.kt",
        "tests": 11,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "KotlinFloorScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/KotlinFloorScanComponentTest.kt",
        "tests": 12,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "VerifyKotlinFloorComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyKotlinFloorComponentTest.kt",
        "tests": 10,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      },
      {
        "class": "KotlinFloorCheckIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/KotlinFloorCheckIntegrationTest.kt",
        "tests": 17,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      },
      {
        "class": "KotlinFloorEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinFloorEndToEndTest.kt",
        "tests": 7,
        "rows": [
          "published-stdlib",
          "floor-check",
          "floor-tests"
        ],
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      },
      {
        "class": "KotlinFloorGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/KotlinFloorGatingTest.kt",
        "tests": 2,
        "rows": [
          "floor-setting",
          "floor-tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      },
      {
        "class": "KotlinFloorGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/KotlinFloorGatingTest.kt",
        "tests": 1,
        "rows": [
          "published-stdlib",
          "floor-tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      },
      {
        "class": "KotlinFloorGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/KotlinFloorGatingTest.kt",
        "tests": 1,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      }
    ],
    "amended": [
      {
        "class": "SpartanBuildExtensionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
        "tests": 13,
        "rows": [
          "floor-setting",
          "floor-tests"
        ],
        "stage": "setting",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "SettingValuesDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt",
        "tests": 28,
        "rows": [
          "published-stdlib",
          "floor-tests"
        ],
        "stage": "standard-library",
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "rows": [
          "floor-setting",
          "published-stdlib",
          "floor-tests"
        ],
        "stage": "standard-library",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "CompilerSettingsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
        "tests": 19,
        "rows": [
          "floor-setting",
          "published-stdlib",
          "floor-tests"
        ],
        "stage": "standard-library",
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "ChecksRegistrationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
        "tests": 19,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "GradlePluginModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/GradlePluginModuleComponentTest.kt",
        "tests": 15,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "VersionCatalogModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VersionCatalogModuleComponentTest.kt",
        "tests": 11,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "ApiDocsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
        "tests": 20,
        "rows": [
          "floor-setting",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 20,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "ChecksNamesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/ChecksNamesGatingTest.kt",
        "tests": 2,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "PluginAppliesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
        "tests": 4,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "kotlin-check",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "BuildScriptIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "floor-setting",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "CompilationIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt",
        "tests": 10,
        "rows": [
          "floor-setting",
          "published-stdlib",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "InvalidSettingIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt",
        "tests": 7,
        "rows": [
          "floor-setting",
          "published-stdlib",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "ChecksWiringIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
        "tests": 5,
        "rows": [
          "floor-setting",
          "floor-check",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "ConfigurationCacheReuseIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
        "tests": 9,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "GradlePluginPublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "VersionCatalogPublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt",
        "tests": 6,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "KotlinDslModuleEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt",
        "tests": 4,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "LibraryConventionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt",
        "tests": 14,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-28T03:51:41Z"
        }
      },
      {
        "class": "ConfigurationCacheAndIsolatedProjectsNonFunctionalTest",
        "module": "acceptance-tests",
        "testSet": "nonfunctional",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt",
        "tests": 4,
        "rows": [
          "floor-check",
          "floor-tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-28T04:24:26Z"
        }
      }
    ],
    "relevant": [],
    "other": {
      "byModule": {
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
          "nonfunctional": 10,
          "none": 1
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "The release that holds the setting",
      "note": "Done: `1.1.0` was released on 2026-12-29, as a step of its own, so the moves of the libraries no longer wait for it. This repository's settings are still to move to it (consequences.md §7)."
    },
    {
      "name": "The final Kotlin plugin 2.5.20 in the e2e test",
      "note": "In place of its beta, when it is released, planned for March 2027, where the framework is not on it by then (consequences.md §7)."
    },
    {
      "name": "One way in place of two to set the published standard library",
      "note": "With the change that moves the framework's own Kotlin plugin to 2.5.20 or later. The lookup by name and the e2e build on the newer plugin go (consequences.md §7)."
    },
    {
      "name": "The floors that are held by hand",
      "note": "Each with its own move: the markers with #80, the framework's plugin modules with #79 or the first change after it, and each library in its own repository (consequences.md §3, §7)."
    }
  ],
  "documents": [
    {
      "label": "Research: the questions, their verification and the summary",
      "path": "research/README.md",
      "note": "how the published standard library follows a setting, how a jar's Kotlin version is read, and what a consumer compiles against; all 43 claims hold"
    },
    {
      "label": "Findings: how a late setting decides the published standard library",
      "path": "research/published-standard-library.md",
      "note": "the Kotlin plugin's own value, set from the setting where the script left it alone; the next Kotlin release needs a second path"
    },
    {
      "label": "Findings: which Kotlin compiler can read a jar",
      "path": "research/kotlin-version-of-a-jar.md",
      "note": "the metadata of the classes and of the module files, both read, by a small reader with no new dependency"
    },
    {
      "label": "Findings: what a module's consumers compile against",
      "path": "research/consumer-compile-class-path.md",
      "note": "a class path of its own over the API dependencies, and how a finding names the dependency at fault"
    },
    {
      "label": "The roadmap's units, in order",
      "path": "../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is the unit `kotlin-consumer-floor`; it waits for nothing"
    },
    {
      "label": "What the libraries' builds hold that the framework does not",
      "path": "../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not",
      "note": "the three builds that hold a Kotlin floor by hand, file by file"
    },
    {
      "label": "Who compiles against whom",
      "path": "../65-roadmap-after-1-0-0/architecture.md#24-who-compiles-against-whom",
      "note": "each consumer's Kotlin compiler, and which compilers read a library by its language version"
    },
    {
      "label": "The surface and its stability",
      "path": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability",
      "note": "the setting is open by parameter and Stable Core, as `javaFloor` is"
    },
    {
      "label": "The alternatives the roadmap weighed",
      "path": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered",
      "note": "the framework's defaults for every library, and each library choosing at its move, both declined"
    },
    {
      "label": "What the roadmap changed in this issue's text",
      "path": "../65-roadmap-after-1-0-0/architecture.md#104-what-is-new",
      "note": "the check passes a module that publishes no Kotlin standard library"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The Row of the check was named \"The check of the published standard library\", which is narrower than the plan. The check also holds the module's own classes and what its `api` dependencies expose, so the Row is named \"The check of what a consumer's compiler reads\".",
        "when": "plan accepted",
        "ref": "plan.md#1-requirements"
      },
      {
        "what": "An implementation stage's report of 2026-12-28 03:00:57 UTC is reworded in the report that closed kotlin-check: The report said too much: a finding in the module's own classes, module files or published metadata comes from no dependency and names none. The passage now reads \"names the dependency at fault where a finding comes from one\".",
        "when": "2026-12-28",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-28T03:00:57Z",
          "from": "sha256:20d135962c38",
          "to": "sha256:cfc7c0196105"
        }
      },
      {
        "what": "The as-built statements were read again against the present Deviations of the as-built record. The Row of the documents said that the KDoc is as planned: it differs from the plan's in three points, so its statement is amended and names them. The Row of the tests said that three test classes share `KotlinFiles.kt`: four do. It also gains the constant of the test support and the forms tested in memory that the record now lists.",
        "when": "2026-12-28",
        "ref": "final-implementation.md#deviations"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "base-plugin": "../../dashboards/base-plugin/index.html",
      "jvm-library-plugin": "../../dashboards/jvm-library-plugin/index.html",
      "published-output-checks": "../../dashboards/published-output-checks/index.html"
    }
  },
  "issueBoards": {
    "65": "../65-roadmap-after-1-0-0/dashboard.html",
    "69": "../69-test-fixtures/dashboard.html",
    "78": "../78-plugin-and-catalog-modules/dashboard.html"
  }
}
);
