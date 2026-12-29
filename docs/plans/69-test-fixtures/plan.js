/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 69,
  "slug": "69-test-fixtures",
  "folder": "docs/plans/69-test-fixtures",
  "kind": "issue",
  "title": "Test fixtures of a published module",
  "issueTitle": "Test fixtures of a published module",
  "function": "Test fixtures are helpers for tests: a module's own tests use them and, where a library publishes them, its consumers' tests can too. The framework says nothing about them, so each library has a way of its own. KotlinBottools keeps them out of its publication, with a check, and WebTools' `webtools-http` builds and publishes them as a variant by hand. This work adds one setting for both, `publication` in a `testFixtures` block: a module's fixtures are kept out of the publication, or they are published as a variant on purpose. A published-output check holds either choice, and three of the checks there are today read fixtures that are published on purpose. Unset, they are published as Gradle publishes them today. It is a unit of the roadmap after 1.0.0 (#65). It follows the move of KotlinBottools onto the framework, for what that move showed, and WebTools' multiplatform move needs its published half.",
  "status": "built",
  "sized": "2026-12-28T06:52:18Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-69-test-fixtures",
  "baseline": {
    "ref": "main",
    "sha": "52c27b7578a42215368c74d25e75f6a48434932c",
    "date": "2026-12-28"
  },
  "asBuilt": {
    "sha": "d630027f2321777993868cf422b4df7992ac7037",
    "merge": "d630027f2321777993868cf422b4df7992ac7037",
    "pr": 99,
    "date": "2026-12-29",
    "at": "2026-12-29T03:47:33Z",
    "footprint": {
      "computed": {
        "base": "52c27b7",
        "merge": "d630027",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 105,
        "add": 35469,
        "del": 3518,
        "byKind": {
          "code": {
            "files": 18,
            "add": 929,
            "del": 75
          },
          "tests": {
            "files": 31,
            "add": 2814,
            "del": 114
          },
          "dump": {
            "files": 1,
            "add": 11,
            "del": 0
          },
          "build": {
            "files": 2,
            "add": 3,
            "del": 2
          },
          "documents": {
            "files": 8,
            "add": 5608,
            "del": 24
          },
          "boards": {
            "files": 45,
            "add": 26104,
            "del": 3303
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 50,
          "add": 31583,
          "del": 3303,
          "kinds": {
            "documents": 5479,
            "boards": 29407
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 17,
              "add": 30011,
              "del": 2623,
              "kinds": {
                "documents": 5479,
                "boards": 27155
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/69-test-fixtures/",
                  "files": 7,
                  "add": 21868,
                  "del": 0,
                  "kinds": {
                    "documents": 5457,
                    "boards": 16411
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/69-test-fixtures/superseded/",
                      "files": 1,
                      "add": 2421,
                      "del": 0,
                      "kinds": {
                        "documents": 2421
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/68-kotlin-consumer-floor/",
                  "files": 3,
                  "add": 5016,
                  "del": 1458,
                  "kinds": {
                    "boards": 6474
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/65-roadmap-after-1-0-0/",
                  "files": 3,
                  "add": 2358,
                  "del": 994,
                  "kinds": {
                    "boards": 3352
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 1,
                  "add": 22,
                  "del": 0,
                  "kinds": {
                    "documents": 22
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 33,
              "add": 1572,
              "del": 680,
              "kinds": {
                "boards": 2252
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/published-output-checks/",
                  "files": 4,
                  "add": 618,
                  "del": 152,
                  "kinds": {
                    "boards": 770
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/publishing-plugin/",
                  "files": 4,
                  "add": 254,
                  "del": 90,
                  "kinds": {
                    "boards": 344
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 4,
                  "add": 184,
                  "del": 96,
                  "kinds": {
                    "boards": 280
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 4,
                  "add": 74,
                  "del": 48,
                  "kinds": {
                    "boards": 122
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/version-catalog/",
                  "files": 4,
                  "add": 74,
                  "del": 48,
                  "kinds": {
                    "boards": 122
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/base-plugin/",
                  "files": 4,
                  "add": 72,
                  "del": 46,
                  "kinds": {
                    "boards": 118
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 4,
                  "add": 68,
                  "del": 42,
                  "kinds": {
                    "boards": 110
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 46,
          "add": 3447,
          "del": 164,
          "kinds": {
            "code": 991,
            "tests": 2606,
            "dump": 11,
            "build": 3
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 44,
              "add": 3434,
              "del": 163,
              "kinds": {
                "code": 991,
                "tests": 2606
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 27,
                  "add": 2513,
                  "del": 93,
                  "kinds": {
                    "tests": 2606
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 27,
                      "add": 2513,
                      "del": 93,
                      "kinds": {
                        "tests": 2606
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                },
                {
                  "path": "build-publishing/src/main/",
                  "files": 17,
                  "add": 921,
                  "del": 70,
                  "kinds": {
                    "code": 991
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/main/kotlin/",
                      "files": 17,
                      "add": 921,
                      "del": 70,
                      "kinds": {
                        "code": 991
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                }
              ]
            },
            {
              "path": "build-publishing/api/",
              "files": 1,
              "add": 11,
              "del": 0,
              "kinds": {
                "dump": 11
              },
              "system": "publishing-plugin"
            }
          ]
        },
        {
          "path": "acceptance-tests/",
          "files": 3,
          "add": 300,
          "del": 20,
          "kinds": {
            "tests": 320
          },
          "system": "acceptance-tests",
          "children": [
            {
              "path": "acceptance-tests/src/",
              "files": 3,
              "add": 300,
              "del": 20,
              "kinds": {
                "tests": 320
              },
              "system": "acceptance-tests",
              "children": [
                {
                  "path": "acceptance-tests/src/test/",
                  "files": 3,
                  "add": 300,
                  "del": 20,
                  "kinds": {
                    "tests": 320
                  },
                  "system": "acceptance-tests",
                  "children": [
                    {
                      "path": "acceptance-tests/src/test/kotlin/",
                      "files": 3,
                      "add": 300,
                      "del": 20,
                      "kinds": {
                        "tests": 320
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
          "files": 2,
          "add": 9,
          "del": 6,
          "kinds": {
            "code": 13,
            "tests": 2
          },
          "system": "base-plugin",
          "children": [
            {
              "path": "build-base/src/",
              "files": 2,
              "add": 9,
              "del": 6,
              "kinds": {
                "code": 13,
                "tests": 2
              },
              "system": "base-plugin",
              "children": [
                {
                  "path": "build-base/src/main/",
                  "files": 1,
                  "add": 8,
                  "del": 5,
                  "kinds": {
                    "code": 13
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/main/kotlin/",
                      "files": 1,
                      "add": 8,
                      "del": 5,
                      "kinds": {
                        "code": 13
                      },
                      "system": "base-plugin"
                    }
                  ]
                },
                {
                  "path": "build-base/src/test/",
                  "files": 1,
                  "add": 1,
                  "del": 1,
                  "kinds": {
                    "tests": 2
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/test/kotlin/",
                      "files": 1,
                      "add": 1,
                      "del": 1,
                      "kinds": {
                        "tests": 2
                      },
                      "system": "base-plugin"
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
          "path": "docs/plans/69-test-fixtures/dashboard.html",
          "add": 9284,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-test-fixtures/plan.js",
          "add": 3565,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-test-fixtures/plan.json",
          "add": 3562,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-test-fixtures/plan.md",
          "add": 2622,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/69-test-fixtures/superseded/plan-2026-12-29.md",
          "add": 2421,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/dashboard.html",
          "add": 1672,
          "del": 486,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/plan.js",
          "add": 1672,
          "del": 486,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/68-kotlin-consumer-floor/plan.json",
          "add": 1672,
          "del": 486,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/dashboard.html",
          "add": 800,
          "del": 338,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/plan.js",
          "add": 779,
          "del": 328,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/65-roadmap-after-1-0-0/plan.json",
          "add": 779,
          "del": 328,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/TestFixturesPublicationComponentTest.kt",
          "add": 525,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/TestFixturesPublicationIntegrationTest.kt",
          "add": 401,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/dashboards/published-output-checks/index.html",
          "add": 309,
          "del": 76,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/content.json",
          "add": 282,
          "del": 63,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 249,
          "del": 57,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 249,
          "del": 57,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 249,
          "del": 57,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-test-fixtures/consequences.md",
          "add": 265,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/TestFixturesEndToEndTest.kt",
          "add": 244,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/TestFixturesChecksIntegrationTest.kt",
          "add": 239,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyTestFixturesPublicationComponentTest.kt",
          "add": 209,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 114,
          "del": 79,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/TestFixturesChecksComponentTest.kt",
          "add": 182,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/publishing-plugin/index.html",
          "add": 127,
          "del": 45,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-test-fixtures/final-implementation.md",
          "add": 149,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/content.json",
          "add": 108,
          "del": 34,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 92,
          "del": 48,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/TestFixturesScanDeterministicTest.kt",
          "add": 136,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "README.md",
          "add": 111,
          "del": 22,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixtures.kt",
          "add": 133,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyTestFixturesPublication.kt",
          "add": 133,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyKotlinFloorComponentTest.kt",
          "add": 130,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyNoLoggingBackendComponentTest.kt",
          "add": 127,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesOutputs.kt",
          "add": 113,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/acceptance-tests/content.json",
          "add": 75,
          "del": 38,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyKotlinFloor.kt",
          "add": 93,
          "del": 19,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 68,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestFixturesGatingTest.kt",
          "add": 81,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
          "add": 64,
          "del": 16,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyJavaFloorComponentTest.kt",
          "add": 78,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesScan.kt",
          "add": 78,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyNoLoggingBackend.kt",
          "add": 69,
          "del": 9,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 37,
          "del": 24,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/index.html",
          "add": 37,
          "del": 24,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/TestFixturesScanComponentTest.kt",
          "add": 60,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesSettings.kt",
          "add": 59,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/dashboards/base-plugin/index.html",
          "add": 36,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerClassPath.kt",
          "add": 43,
          "del": 15,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VersionCatalogModuleComponentTest.kt",
          "add": 48,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        }
      ],
      "rest": {
        "files": 55,
        "add": 839,
        "del": 306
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
    },
    {
      "slug": "published-output-checks",
      "name": "Published-output checks",
      "slot": 6,
      "top": "Published-output checks",
      "status": "built",
      "board": "docs/dashboards/published-output-checks/index.html"
    },
    {
      "slug": "base-plugin",
      "name": "Base plugin",
      "slot": 3,
      "top": "Base plugin",
      "status": "built",
      "board": "docs/dashboards/base-plugin/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-29T04:37:09Z",
    "updated": "2026-12-29T04:37:09Z",
    "detail": "Landed in PR #99.",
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
        "text": "What does a build script write to keep a module's test fixtures out of its publication, or to publish them on purpose?",
        "options": [
          "One enum property, publication, in a testFixtures block, with the opt-in on its value PUBLISHED alone; the script imports the enum",
          "Two Booleans in the same block, keptOut and published, with the opt-in on the second; both at once are refused",
          "Two functions in the same block, keepOut() and publish(), with the opt-in on the second; the later call wins"
        ],
        "answer": "One enum property, `publication`, in a `testFixtures` block, with the opt-in on its value `PUBLISHED` alone.",
        "asked": "2026-12-28T07:21:59Z",
        "answered": "2026-12-28T17:18:27Z"
      },
      {
        "text": "When a module publishes its test fixtures on purpose, which checks read the fixtures themselves?",
        "options": [
          "None: the checks go on reading the module metadata alone",
          "verifyJavaFloor and verifyKotlinFloor hold the fixtures' classes and the libraries they bring a consumer",
          "Both floor checks, and verifyNoLoggingBackend reads the fixtures' run-time class path"
        ],
        "answer": "`verifyJavaFloor`, `verifyKotlinFloor` and `verifyNoLoggingBackend`.",
        "asked": "2026-12-28T07:21:59Z",
        "answered": "2026-12-28T17:18:27Z"
      },
      {
        "text": "What does the new check hold, and what is it called?",
        "options": [
          "Keeping out alone, as verifyNoPublishedTestFixtures, the name of KotlinBottools' own check",
          "Keeping out and publishing on purpose, as verifyTestFixturesPublication",
          "Keeping out alone, under a name of its own such as verifyTestFixturesKeptOut"
        ],
        "answer": "Both keeping out and publishing on purpose, as `verifyTestFixturesPublication`.",
        "asked": "2026-12-28T07:21:59Z",
        "answered": "2026-12-28T17:18:27Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "setting",
        "name": "The setting",
        "state": "done",
        "rows": [
          "keep-out-setting",
          "publish-setting",
          "fixtures-tests",
          "documents"
        ],
        "brief": "A script can say what a module's publication does with its test fixtures",
        "kind": "work",
        "started": "2026-12-28T21:00:28Z",
        "finished": "2026-12-28T21:08:41Z",
        "report": "The block spartanBuild.testFixtures with its setting publication is in place, with its KDoc. The value PUBLISHED alone is behind the experimental opt-in, whose message now says that a change may come in a minor release. The setting does nothing yet. The check of build-base and build-publishing passes, and so does the nested build that pins the message."
      },
      {
        "id": "keep-out",
        "name": "Kept out",
        "state": "done",
        "rows": [
          "keep-out-setting",
          "fixtures-tests",
          "documents"
        ],
        "brief": "The publication of a module that says so holds no test fixtures",
        "kind": "work",
        "started": "2026-12-28T21:08:41Z",
        "finished": "2026-12-28T21:10:25Z",
        "report": "KEPT_OUT leaves every variant of the test fixtures out of what a library or a Gradle plugin module publishes, in every order of the plugins and also where the script applies the fixtures or sets the value in an afterEvaluate. Unset, a module publishes them as before. The check of build-publishing passes. No deviation from the plan."
      },
      {
        "id": "publish",
        "name": "Published on purpose",
        "state": "done",
        "rows": [
          "publish-setting",
          "fixtures-tests",
          "documents"
        ],
        "brief": "Fixtures published on purpose are documented, held to the explicit API mode and found by a consumer",
        "kind": "work",
        "steps": [
          {
            "id": "reference",
            "name": "the API reference",
            "state": "done",
            "finished": "2026-12-28T21:11:09Z"
          },
          {
            "id": "explicit-api",
            "name": "the explicit API mode",
            "state": "done",
            "finished": "2026-12-28T21:11:09Z"
          },
          {
            "id": "pom-warnings",
            "name": "the POM warnings",
            "state": "done",
            "finished": "2026-12-28T21:11:09Z"
          },
          {
            "id": "coordinates",
            "name": "the published coordinates",
            "state": "done",
            "finished": "2026-12-28T21:11:09Z"
          }
        ],
        "started": "2026-12-28T21:10:25Z",
        "finished": "2026-12-28T21:12:09Z",
        "report": "PUBLISHED puts the test fixtures of a library or a Gradle plugin module in its API reference, compiles them in the explicit API mode of the module's own code, silences Gradle's POM warnings for them in a plugin module, and gives them the capability of the coordinates the module is published under. A script's own word on the reference and on the mode wins. The check of build-publishing passes; the POM warnings are proved with the nested builds. No deviation from the plan."
      },
      {
        "id": "publication-check",
        "name": "The check",
        "state": "done",
        "rows": [
          "fixtures-check",
          "fixtures-tests",
          "documents"
        ],
        "brief": "The publishing plugin holds the publication to the setting",
        "kind": "work",
        "steps": [
          {
            "id": "scan",
            "name": "the scan",
            "state": "done",
            "finished": "2026-12-28T21:12:26Z"
          },
          {
            "id": "task",
            "name": "the task",
            "state": "done",
            "finished": "2026-12-28T21:14:27Z"
          },
          {
            "id": "registration",
            "name": "the registration",
            "state": "done",
            "finished": "2026-12-28T21:12:29Z"
          },
          {
            "id": "tests",
            "name": "the tests",
            "state": "done",
            "finished": "2026-12-28T21:13:52Z"
          }
        ],
        "started": "2026-12-28T21:12:09Z",
        "finished": "2026-12-28T21:13:52Z",
        "report": "The task verifyTestFixturesPublication reads the module metadata that is published and fails where it does not do with the test fixtures what the setting says. It joins check and runs before every publication of a library and a Gradle plugin module, and is skipped while the setting is unset and in a module that publishes no jar. The check of build-publishing passes. No deviation from the plan."
      },
      {
        "id": "checks-on-fixtures",
        "name": "The other checks",
        "state": "done",
        "rows": [
          "checks-on-published-fixtures",
          "fixtures-tests",
          "documents"
        ],
        "brief": "The two floors and the logging rule hold for published fixtures",
        "kind": "work",
        "steps": [
          {
            "id": "outputs",
            "name": "what is read"
          },
          {
            "id": "java-floor",
            "name": "the Java floor"
          },
          {
            "id": "kotlin-floor",
            "name": "the Kotlin floor"
          },
          {
            "id": "logging-backend",
            "name": "the logging backend"
          },
          {
            "id": "tests",
            "name": "the tests"
          }
        ],
        "started": "2026-12-28T21:13:52Z",
        "finished": "2026-12-28T21:16:35Z",
        "report": "While a module publishes its test fixtures on purpose, the Java-floor check and the Kotlin-floor check also read the fixtures' jar and the libraries they bring, and the logging-backend check reads those libraries. What is on both class paths is reported once, as the module's own; a finding that comes from the fixtures says so. Kept out or unset, none of it is built or read. The check of build-publishing passes. No deviation from the plan."
      },
      {
        "id": "nested-builds",
        "name": "Nested builds",
        "state": "done",
        "rows": [
          "fixtures-tests"
        ],
        "brief": "The setting and the checks work on real builds",
        "kind": "work",
        "started": "2026-12-28T21:16:35Z",
        "finished": "2026-12-28T21:26:46Z",
        "report": "Real builds now prove both values in libraries and Gradle plugin modules: the variants, the optional dependencies of the POM, the POM warnings, the pages of the reference, the explicit API mode, the opt-in, other coordinates, the test-fixtures check, and the three other checks on published fixtures above the floors or with a logging backend. The setting also holds under the configuration cache and isolated projects. All 121 nested-build tests of build-publishing pass. The documentation comments of the new check and of the checks' settings are written; both settings of the logging-backend check hold for the module and its published fixtures. No deviation from the plan."
      },
      {
        "id": "acceptance",
        "name": "Acceptance",
        "state": "done",
        "rows": [
          "fixtures-tests"
        ],
        "brief": "The tests of another build use published fixtures",
        "kind": "work",
        "started": "2026-12-28T21:26:46Z",
        "finished": "2026-12-28T21:32:05Z",
        "report": "Another build takes the framework from its test publication, publishes libraries to a repository, and compiles and runs its tests against their published test fixtures, also under another artifact id; it does not find the fixtures a library keeps out. Without the setting the check is skipped, and with it a module works under the configuration cache and isolated projects. The new and amended acceptance tests pass. No deviation from the plan."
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
        "started": "2026-12-28T21:32:05Z",
        "finished": "2026-12-28T21:34:21Z",
        "report": "The README describes the new block, its two values and the new check, with samples whose Kotlin is compiled by a test. The CHANGELOG has the two additions under 1.1.0, which was not released yet at 2026-12-28T21:34Z, so no version moves for now. CONTRIBUTING.md says that a library's script may now meet the experimental marker, and the framework's design has three dated notes. One deviation from the plan: test cases it does not list, in VersionCatalogModuleComponentTest (a catalog with the setting unset) and TestFixturesPublicationComponentTest (coordinates stated late, and no capability added while the fixtures are kept out or the setting is unset)."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "fixtures-tests",
          "documents"
        ],
        "brief": "The changed modules pass and every module builds, with outcomes and times recorded",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "the build",
            "state": "done",
            "finished": "2026-12-28T21:34:33Z"
          },
          {
            "id": "verify-integration",
            "name": "the integration sets",
            "state": "done",
            "finished": "2026-12-28T21:38:56Z"
          },
          {
            "id": "verify-acceptance",
            "name": "the acceptance sets",
            "state": "done",
            "finished": "2026-12-28T21:48:29Z"
          },
          {
            "id": "verify-docs",
            "name": "the API reference",
            "state": "done",
            "finished": "2026-12-28T21:49:13Z"
          },
          {
            "id": "verify-record",
            "name": "the record",
            "state": "done",
            "finished": "2026-12-28T21:50:49Z"
          }
        ],
        "started": "2026-12-28T21:34:21Z",
        "finished": "2026-12-28T21:50:49Z",
        "report": "Every set run of the three changed modules passes on the finished code, with no failure and no skip: 87, 478 and 11 tests in check, 21 and 121 in the integration sets, 99 end to end and 5 nonfunctional, and the 3 that read the README and the CHANGELOG. The API reference has pages for the new setting. The one deviation is three test cases the plan does not list, each for something the design says that no listed case would notice if it broke: two in TestFixturesPublicationComponentTest, added in the stage Published on purpose, for coordinates stated in an afterEvaluate and for other coordinates while the fixtures are kept out or the setting is unset; and one in VersionCatalogModuleComponentTest, added in the stage The check, for which reason a catalog with Kotlin gives while the setting is unset.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 2,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "The minor fixes",
          "state": "done",
          "finished": "2026-12-29T01:47:25Z",
          "report": "All six minor findings of the second review are closed. Five new test cases hold two outcomes of the explicit API mode, coordinates that differ in the group alone, and Gradle's refusals after an early reading with their words. The documentation in the code and the plan name the two narrow limits. All 836 tests of the three changed modules pass."
        }
      ]
    },
    "open": [
      {
        "text": "A module that says it publishes its test fixtures but has none still logs that it publishes them.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-28T20:12:23Z",
        "resolved": "2026-12-28T20:45:55Z"
      },
      {
        "text": "Test fixtures that a script adds only once it has run may stay in the publication of a module that keeps them out, and the check's hint would then name the wrong cause.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-28T20:12:23Z",
        "resolved": "2026-12-28T20:45:55Z"
      },
      {
        "text": "The sample text of a logging finding leaves out the service files a real logging backend also shows.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-28T20:12:23Z",
        "resolved": "2026-12-28T20:45:55Z"
      },
      {
        "text": "A heading of the README draft says more than the checks hold for published test fixtures.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-28T20:12:23Z",
        "resolved": "2026-12-28T20:45:55Z"
      },
      {
        "text": "The framework's design says that every setting is Stable Core, which the experimental value PUBLISHED qualifies.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-28T20:12:23Z",
        "resolved": "2026-12-28T20:45:55Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-29T04:37:09Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-28T06:52:18Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-28T06:52:18Z",
          "ended": "2026-12-28T07:21:59Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-28T06:52:18Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "What does a build script write to keep a module's test fixtures out of its publication, or to publish them on purpose?",
              "options": [
                "One enum property, publication, in a testFixtures block, with the opt-in on its value PUBLISHED alone; the script imports the enum",
                "Two Booleans in the same block, keptOut and published, with the opt-in on the second; both at once are refused",
                "Two functions in the same block, keepOut() and publish(), with the opt-in on the second; the later call wins"
              ],
              "answer": "One enum property, `publication`, in a `testFixtures` block, with the opt-in on its value `PUBLISHED` alone.",
              "asked": "2026-12-28T07:21:59Z",
              "answered": "2026-12-28T17:18:27Z"
            },
            {
              "text": "When a module publishes its test fixtures on purpose, which checks read the fixtures themselves?",
              "options": [
                "None: the checks go on reading the module metadata alone",
                "verifyJavaFloor and verifyKotlinFloor hold the fixtures' classes and the libraries they bring a consumer",
                "Both floor checks, and verifyNoLoggingBackend reads the fixtures' run-time class path"
              ],
              "answer": "`verifyJavaFloor`, `verifyKotlinFloor` and `verifyNoLoggingBackend`.",
              "asked": "2026-12-28T07:21:59Z",
              "answered": "2026-12-28T17:18:27Z"
            },
            {
              "text": "What does the new check hold, and what is it called?",
              "options": [
                "Keeping out alone, as verifyNoPublishedTestFixtures, the name of KotlinBottools' own check",
                "Keeping out and publishing on purpose, as verifyTestFixturesPublication",
                "Keeping out alone, under a name of its own such as verifyTestFixturesKeptOut"
              ],
              "answer": "Both keeping out and publishing on purpose, as `verifyTestFixturesPublication`.",
              "asked": "2026-12-28T07:21:59Z",
              "answered": "2026-12-28T17:18:27Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-28T17:18:27Z",
          "ended": "2026-12-28T17:23:13Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-28T17:18:27Z"
          },
          "detail": "The three design questions are settled; the plan can be written.",
          "interview": [
            {
              "text": "What does a build script write to keep a module's test fixtures out of its publication, or to publish them on purpose?",
              "options": [
                "One enum property, publication, in a testFixtures block, with the opt-in on its value PUBLISHED alone; the script imports the enum",
                "Two Booleans in the same block, keptOut and published, with the opt-in on the second; both at once are refused",
                "Two functions in the same block, keepOut() and publish(), with the opt-in on the second; the later call wins"
              ],
              "answer": "One enum property, `publication`, in a `testFixtures` block, with the opt-in on its value `PUBLISHED` alone.",
              "asked": "2026-12-28T07:21:59Z",
              "answered": "2026-12-28T17:18:27Z"
            },
            {
              "text": "When a module publishes its test fixtures on purpose, which checks read the fixtures themselves?",
              "options": [
                "None: the checks go on reading the module metadata alone",
                "verifyJavaFloor and verifyKotlinFloor hold the fixtures' classes and the libraries they bring a consumer",
                "Both floor checks, and verifyNoLoggingBackend reads the fixtures' run-time class path"
              ],
              "answer": "`verifyJavaFloor`, `verifyKotlinFloor` and `verifyNoLoggingBackend`.",
              "asked": "2026-12-28T07:21:59Z",
              "answered": "2026-12-28T17:18:27Z"
            },
            {
              "text": "What does the new check hold, and what is it called?",
              "options": [
                "Keeping out alone, as verifyNoPublishedTestFixtures, the name of KotlinBottools' own check",
                "Keeping out and publishing on purpose, as verifyTestFixturesPublication",
                "Keeping out alone, under a name of its own such as verifyTestFixturesKeptOut"
              ],
              "answer": "Both keeping out and publishing on purpose, as `verifyTestFixturesPublication`.",
              "asked": "2026-12-28T07:21:59Z",
              "answered": "2026-12-28T17:18:27Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-28T17:23:13Z",
          "ended": "2026-12-28T20:58:53Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-28T20:57:17Z"
          },
          "detail": "The consequences are recorded: what changes in the published artifacts, for the two libraries that hold the rule by hand, for the later units and for the landed records, with five follow-ups and seven known gaps.",
          "plan": {
            "state": "writing",
            "since": "2026-12-28T17:23:13Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-28T17:23:13Z",
                "finished": "2026-12-28T20:12:23Z",
                "report": "The draft holds the setting, the seventh published-output check, what the other checks read of published test fixtures, their code and texts, the tests and the documents that move."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-28T20:12:23Z",
                "finished": "2026-12-28T20:45:55Z",
                "report": "The plan is accepted with its five open points settled, and on a copy of the repository with the plan's code and README the nested builds of build-publishing and the acceptance tests pass.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-28T20:45:55Z",
                "finished": "2026-12-28T20:57:17Z",
                "report": "The consequences are recorded: what changes in the published artifacts, for the two libraries that hold the rule by hand, for the later units and for the landed records, with five follow-ups and seven known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-28T20:57:17Z",
                "finished": "2026-12-28T20:58:53Z",
                "report": "The plan is accepted with nothing left open."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-28T20:58:53Z",
          "ended": "2026-12-28T21:00:28Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-28T20:58:53Z"
          },
          "detail": "The plan is accepted with nothing left open.",
          "branch": "feat/issue-69-test-fixtures"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-28T21:00:28Z",
          "ended": "2026-12-28T21:51:44Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-28T21:50:49Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "Every set run of the three changed modules passes on the finished code, with no failure and no skip: 87, 478 and 11 tests in check, 21 and 121 in the integration sets, 99 end to end and 5 nonfunctional, and the 3 that read the README and the CHANGELOG. The API reference has pages for the new setting. The one deviation is three test cases the plan does not list, each for something the design says that no listed case would notice if it broke: two in TestFixturesPublicationComponentTest, added in the stage Published on purpose, for coordinates stated in an afterEvaluate and for other coordinates while the fixtures are kept out or the setting is unset; and one in VersionCatalogModuleComponentTest, added in the stage The check, for which reason a catalog with Kotlin gives while the setting is unset.",
          "stages": [
            {
              "id": "setting",
              "name": "The setting",
              "state": "done",
              "rows": [
                "keep-out-setting",
                "publish-setting",
                "fixtures-tests",
                "documents"
              ],
              "brief": "A script can say what a module's publication does with its test fixtures",
              "kind": "work",
              "started": "2026-12-28T21:00:28Z",
              "finished": "2026-12-28T21:08:41Z",
              "report": "The block spartanBuild.testFixtures with its setting publication is in place, with its KDoc. The value PUBLISHED alone is behind the experimental opt-in, whose message now says that a change may come in a minor release. The setting does nothing yet. The check of build-base and build-publishing passes, and so does the nested build that pins the message."
            },
            {
              "id": "keep-out",
              "name": "Kept out",
              "state": "done",
              "rows": [
                "keep-out-setting",
                "fixtures-tests",
                "documents"
              ],
              "brief": "The publication of a module that says so holds no test fixtures",
              "kind": "work",
              "started": "2026-12-28T21:08:41Z",
              "finished": "2026-12-28T21:10:25Z",
              "report": "KEPT_OUT leaves every variant of the test fixtures out of what a library or a Gradle plugin module publishes, in every order of the plugins and also where the script applies the fixtures or sets the value in an afterEvaluate. Unset, a module publishes them as before. The check of build-publishing passes. No deviation from the plan."
            },
            {
              "id": "publish",
              "name": "Published on purpose",
              "state": "done",
              "rows": [
                "publish-setting",
                "fixtures-tests",
                "documents"
              ],
              "brief": "Fixtures published on purpose are documented, held to the explicit API mode and found by a consumer",
              "kind": "work",
              "steps": [
                {
                  "id": "reference",
                  "name": "the API reference",
                  "state": "done",
                  "finished": "2026-12-28T21:11:09Z"
                },
                {
                  "id": "explicit-api",
                  "name": "the explicit API mode",
                  "state": "done",
                  "finished": "2026-12-28T21:11:09Z"
                },
                {
                  "id": "pom-warnings",
                  "name": "the POM warnings",
                  "state": "done",
                  "finished": "2026-12-28T21:11:09Z"
                },
                {
                  "id": "coordinates",
                  "name": "the published coordinates",
                  "state": "done",
                  "finished": "2026-12-28T21:11:09Z"
                }
              ],
              "started": "2026-12-28T21:10:25Z",
              "finished": "2026-12-28T21:12:09Z",
              "report": "PUBLISHED puts the test fixtures of a library or a Gradle plugin module in its API reference, compiles them in the explicit API mode of the module's own code, silences Gradle's POM warnings for them in a plugin module, and gives them the capability of the coordinates the module is published under. A script's own word on the reference and on the mode wins. The check of build-publishing passes; the POM warnings are proved with the nested builds. No deviation from the plan."
            },
            {
              "id": "publication-check",
              "name": "The check",
              "state": "done",
              "rows": [
                "fixtures-check",
                "fixtures-tests",
                "documents"
              ],
              "brief": "The publishing plugin holds the publication to the setting",
              "kind": "work",
              "steps": [
                {
                  "id": "scan",
                  "name": "the scan",
                  "state": "done",
                  "finished": "2026-12-28T21:12:26Z"
                },
                {
                  "id": "task",
                  "name": "the task",
                  "state": "done",
                  "finished": "2026-12-28T21:14:27Z"
                },
                {
                  "id": "registration",
                  "name": "the registration",
                  "state": "done",
                  "finished": "2026-12-28T21:12:29Z"
                },
                {
                  "id": "tests",
                  "name": "the tests",
                  "state": "done",
                  "finished": "2026-12-28T21:13:52Z"
                }
              ],
              "started": "2026-12-28T21:12:09Z",
              "finished": "2026-12-28T21:13:52Z",
              "report": "The task verifyTestFixturesPublication reads the module metadata that is published and fails where it does not do with the test fixtures what the setting says. It joins check and runs before every publication of a library and a Gradle plugin module, and is skipped while the setting is unset and in a module that publishes no jar. The check of build-publishing passes. No deviation from the plan."
            },
            {
              "id": "checks-on-fixtures",
              "name": "The other checks",
              "state": "done",
              "rows": [
                "checks-on-published-fixtures",
                "fixtures-tests",
                "documents"
              ],
              "brief": "The two floors and the logging rule hold for published fixtures",
              "kind": "work",
              "steps": [
                {
                  "id": "outputs",
                  "name": "what is read"
                },
                {
                  "id": "java-floor",
                  "name": "the Java floor"
                },
                {
                  "id": "kotlin-floor",
                  "name": "the Kotlin floor"
                },
                {
                  "id": "logging-backend",
                  "name": "the logging backend"
                },
                {
                  "id": "tests",
                  "name": "the tests"
                }
              ],
              "started": "2026-12-28T21:13:52Z",
              "finished": "2026-12-28T21:16:35Z",
              "report": "While a module publishes its test fixtures on purpose, the Java-floor check and the Kotlin-floor check also read the fixtures' jar and the libraries they bring, and the logging-backend check reads those libraries. What is on both class paths is reported once, as the module's own; a finding that comes from the fixtures says so. Kept out or unset, none of it is built or read. The check of build-publishing passes. No deviation from the plan."
            },
            {
              "id": "nested-builds",
              "name": "Nested builds",
              "state": "done",
              "rows": [
                "fixtures-tests"
              ],
              "brief": "The setting and the checks work on real builds",
              "kind": "work",
              "started": "2026-12-28T21:16:35Z",
              "finished": "2026-12-28T21:26:46Z",
              "report": "Real builds now prove both values in libraries and Gradle plugin modules: the variants, the optional dependencies of the POM, the POM warnings, the pages of the reference, the explicit API mode, the opt-in, other coordinates, the test-fixtures check, and the three other checks on published fixtures above the floors or with a logging backend. The setting also holds under the configuration cache and isolated projects. All 121 nested-build tests of build-publishing pass. The documentation comments of the new check and of the checks' settings are written; both settings of the logging-backend check hold for the module and its published fixtures. No deviation from the plan."
            },
            {
              "id": "acceptance",
              "name": "Acceptance",
              "state": "done",
              "rows": [
                "fixtures-tests"
              ],
              "brief": "The tests of another build use published fixtures",
              "kind": "work",
              "started": "2026-12-28T21:26:46Z",
              "finished": "2026-12-28T21:32:05Z",
              "report": "Another build takes the framework from its test publication, publishes libraries to a repository, and compiles and runs its tests against their published test fixtures, also under another artifact id; it does not find the fixtures a library keeps out. Without the setting the check is skipped, and with it a module works under the configuration cache and isolated projects. The new and amended acceptance tests pass. No deviation from the plan."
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
              "started": "2026-12-28T21:32:05Z",
              "finished": "2026-12-28T21:34:21Z",
              "report": "The README describes the new block, its two values and the new check, with samples whose Kotlin is compiled by a test. The CHANGELOG has the two additions under 1.1.0, which was not released yet at 2026-12-28T21:34Z, so no version moves for now. CONTRIBUTING.md says that a library's script may now meet the experimental marker, and the framework's design has three dated notes. One deviation from the plan: test cases it does not list, in VersionCatalogModuleComponentTest (a catalog with the setting unset) and TestFixturesPublicationComponentTest (coordinates stated late, and no capability added while the fixtures are kept out or the setting is unset)."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "fixtures-tests",
                "documents"
              ],
              "brief": "The changed modules pass and every module builds, with outcomes and times recorded",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "the build",
                  "state": "done",
                  "finished": "2026-12-28T21:34:33Z"
                },
                {
                  "id": "verify-integration",
                  "name": "the integration sets",
                  "state": "done",
                  "finished": "2026-12-28T21:38:56Z"
                },
                {
                  "id": "verify-acceptance",
                  "name": "the acceptance sets",
                  "state": "done",
                  "finished": "2026-12-28T21:48:29Z"
                },
                {
                  "id": "verify-docs",
                  "name": "the API reference",
                  "state": "done",
                  "finished": "2026-12-28T21:49:13Z"
                },
                {
                  "id": "verify-record",
                  "name": "the record",
                  "state": "done",
                  "finished": "2026-12-28T21:50:49Z"
                }
              ],
              "started": "2026-12-28T21:34:21Z",
              "finished": "2026-12-28T21:50:49Z",
              "report": "Every set run of the three changed modules passes on the finished code, with no failure and no skip: 87, 478 and 11 tests in check, 21 and 121 in the integration sets, 99 end to end and 5 nonfunctional, and the 3 that read the README and the CHANGELOG. The API reference has pages for the new setting. The one deviation is three test cases the plan does not list, each for something the design says that no listed case would notice if it broke: two in TestFixturesPublicationComponentTest, added in the stage Published on purpose, for coordinates stated in an afterEvaluate and for other coordinates while the fixtures are kept out or the setting is unset; and one in VersionCatalogModuleComponentTest, added in the stage The check, for which reason a catalog with Kotlin gives while the setting is unset.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-28T21:51:44Z",
          "ended": "2026-12-28T22:17:06Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-28T21:51:44Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-28",
              "at": "2026-12-28T22:17:06Z",
              "findings": {},
              "note": "Changes requested on 12 findings, none of them minor: six gaps in the design, counted with the code, and six in the tests. The code does what the plan says. While the setting is unset, an explicit API mode set on the fixtures before the publishing plugin is applied is overwritten, and a build that reads the publication's artifacts early can fail. Two modules of the same group and project name, published under other names, cannot both have their fixtures used by one consumer. Two checks read Gradle's own API as if the fixtures brought it to a consumer. The new check mistakes a module whose own name ends in `-test-fixtures`. The added capability comes too late for a test class path resolved during configuration. The findings touch five Rows: the setting that keeps fixtures out, the way to publish them, the new check, the other checks and the tests. The run reports that all 822 tests of the three changed modules pass. The plan is revised and the fixes are made, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-29T01:03:02Z",
          "ended": "2026-12-29T01:28:53Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T01:03:02Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T01:28:53Z",
              "findings": {
                "test": 4,
                "code": 2
              },
              "severity": {
                "minor": 6,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on six findings, all of them minor: four in the tests and two in the code. All twelve findings of Quality Review 1 are closed. Four test cases are to be added or sharpened, all in one class: two outcomes of the explicit API mode, Gradle's refusal of the second coordinates after an early reading, coordinates that differ in the group alone, and the messages of two refusals. Two narrow limits are to be named where the code and the plan describe them. A build fails where its script reads the explicit API mode of the fixtures' compile task before it says that the fixtures are published. And a module published under another name than its project's is taken for test fixtures where its script declares the project's own name, ending in `-test-fixtures`, as a capability. The findings touch four Rows: the setting that keeps fixtures out, the way to publish them, the new check and the tests. The run reports that all 831 tests of the three changed modules pass. The fixes are made on the spot, the change's own tests are run again, and no further review follows."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-28T22:17:06Z",
          "ended": "2026-12-29T01:03:02Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T01:02:48Z",
            "note": "fixes"
          },
          "detail": "All twelve findings of the first review are answered: four by a change of the design, two as limits the README names, six by tests. The version is 1.2.0. On the finished code 484 tests in memory and 124 with nested builds passed in the publishing plugin, and 4 and 9 of the end-to-end tests that use the setting and the README's samples; none failed or was skipped. The other end-to-end classes, the nonfunctional set and the API reference are run again in the second review and the Document step.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "The plan revised",
                "state": "done",
                "started": "2026-12-28T22:17:06Z",
                "finished": "2026-12-29T00:52:28Z",
                "report": "The revised plan changes the design in four places: the explicit API mode is written only in a module that publishes its fixtures on purpose; a module that sets nothing no longer fails when its artifacts were read early; files no consumer gets are not read on the fixtures' class paths; and a module whose own name ends in test-fixtures passes the check. Two limits of Gradle's own are documented instead of changed: two modules whose projects share a group and a name, and a class path or artifacts read while the module is still being configured. Three of the six gaps in the tests are closed (fixtures used by other modules of the build, a catalog that asks to publish fixtures, the info line); the other three come with the fixes, the exact refusal of kept-out fixtures among them, which needed another assertion than first thought."
              },
              {
                "id": "fixes",
                "name": "The fixes",
                "state": "done",
                "started": "2026-12-28T22:17:06Z",
                "finished": "2026-12-29T01:02:48Z",
                "report": "All twelve findings of the first review are answered: four by a change of the design, two as limits the README names, six by tests. The version is 1.2.0. On the finished code 484 tests in memory and 124 with nested builds passed in the publishing plugin, and 4 and 9 of the end-to-end tests that use the setting and the README's samples; none failed or was skipped. The other end-to-end classes, the nonfunctional set and the API reference are run again in the second review and the Document step."
              },
              {
                "id": "review",
                "name": "The second review",
                "state": "current",
                "started": "2026-12-29T01:02:48Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-28",
              "at": "2026-12-28T22:17:06Z",
              "findings": {},
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 12 findings, none of them minor: six gaps in the design, counted with the code, and six in the tests. The code does what the plan says. While the setting is unset, an explicit API mode set on the fixtures before the publishing plugin is applied is overwritten, and a build that reads the publication's artifacts early can fail. Two modules of the same group and project name, published under other names, cannot both have their fixtures used by one consumer. Two checks read Gradle's own API as if the fixtures brought it to a consumer. The new check mistakes a module whose own name ends in `-test-fixtures`. The added capability comes too late for a test class path resolved during configuration. The findings touch five Rows: the setting that keeps fixtures out, the way to publish them, the new check, the other checks and the tests. The run reports that all 822 tests of the three changed modules pass. The plan is revised and the fixes are made, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-29T01:28:53Z",
          "ended": "2026-12-29T01:47:25Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T01:47:25Z",
            "note": "fixes"
          },
          "detail": "All six minor findings of the second review are closed. Five new test cases hold two outcomes of the explicit API mode, coordinates that differ in the group alone, and Gradle's refusals after an early reading with their words. The documentation in the code and the plan name the two narrow limits. All 836 tests of the three changed modules pass.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "The minor fixes",
                "state": "done",
                "finished": "2026-12-29T01:47:25Z",
                "report": "All six minor findings of the second review are closed. Five new test cases hold two outcomes of the explicit API mode, coordinates that differ in the group alone, and Gradle's refusals after an early reading with their words. The documentation in the code and the plan name the two narrow limits. All 836 tests of the three changed modules pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T01:28:53Z",
              "findings": {
                "test": 4,
                "code": 2
              },
              "severity": {
                "minor": 6,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "note": "Changes requested on six findings, all of them minor: four in the tests and two in the code. All twelve findings of Quality Review 1 are closed. Four test cases are to be added or sharpened, all in one class: two outcomes of the explicit API mode, Gradle's refusal of the second coordinates after an early reading, coordinates that differ in the group alone, and the messages of two refusals. Two narrow limits are to be named where the code and the plan describe them. A build fails where its script reads the explicit API mode of the fixtures' compile task before it says that the fixtures are published. And a module published under another name than its project's is taken for test fixtures where its script declares the project's own name, ending in `-test-fixtures`, as a capability. The findings touch four Rows: the setting that keeps fixtures out, the way to publish them, the new check and the tests. The run reports that all 831 tests of the three changed modules pass. The fixes are made on the spot, the change's own tests are run again, and no further review follows.",
              "route": "on-the-spot"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-29T01:47:25Z",
          "ended": "2026-12-29T03:34:03Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-29T03:32:15Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-29T01:47:25Z",
                "finished": "2026-12-29T02:03:05Z",
                "report": "The review found seven points of wording in the documentation the code carries, and none in the setup of the API reference. One did not hold when checked against Gradle; the other six are reworded or commented now."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-29T02:03:05Z",
                "finished": "2026-12-29T02:27:02Z",
                "report": "The second review left four points of wording, now applied. The API reference is generated anew without a warning, with pages for the two new types, and the publishing plugin's 489 tests in memory pass."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-29T02:27:02Z",
                "report": "The second review left four points of wording, now applied. The API reference is generated anew without a warning, with pages for the two new types, and the publishing plugin's 489 tests in memory pass."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-29T02:27:02Z",
                "finished": "2026-12-29T03:08:21Z",
                "report": "The plan's documents describe the finished build and no open point is left: six follow-ups and the known gaps are in consequences.md. The README says when nothing may read the explicit API mode of published fixtures, and by what the check knows them."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-29T03:08:21Z",
                "report": "The plan's documents describe the finished build and no open point is left: six follow-ups and the known gaps are in consequences.md. The README says when nothing may read the explicit API mode of published fixtures, and by what the check knows them."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-29T03:10:47Z",
                "finished": "2026-12-29T03:27:21Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-29T03:27:21Z",
                "finished": "2026-12-29T03:32:15Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-29T03:34:03Z",
          "ended": "2026-12-29T03:34:37Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-29T03:34:03Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-29T03:34:37Z",
          "ended": "2026-12-29T04:37:09Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-29T04:32:18Z"
          },
          "detail": "Landed in PR #99."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-28",
        "at": "2026-12-28T22:17:06Z",
        "findings": {},
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 12 findings, none of them minor: six gaps in the design, counted with the code, and six in the tests. The code does what the plan says. While the setting is unset, an explicit API mode set on the fixtures before the publishing plugin is applied is overwritten, and a build that reads the publication's artifacts early can fail. Two modules of the same group and project name, published under other names, cannot both have their fixtures used by one consumer. Two checks read Gradle's own API as if the fixtures brought it to a consumer. The new check mistakes a module whose own name ends in `-test-fixtures`. The added capability comes too late for a test class path resolved during configuration. The findings touch five Rows: the setting that keeps fixtures out, the way to publish them, the new check, the other checks and the tests. The run reports that all 822 tests of the three changed modules pass. The plan is revised and the fixes are made, then comes Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T01:28:53Z",
        "findings": {
          "test": 4,
          "code": 2
        },
        "severity": {
          "minor": 6,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "note": "Changes requested on six findings, all of them minor: four in the tests and two in the code. All twelve findings of Quality Review 1 are closed. Four test cases are to be added or sharpened, all in one class: two outcomes of the explicit API mode, Gradle's refusal of the second coordinates after an early reading, coordinates that differ in the group alone, and the messages of two refusals. Two narrow limits are to be named where the code and the plan describe them. A build fails where its script reads the explicit API mode of the fixtures' compile task before it says that the fixtures are published. And a module published under another name than its project's is taken for test fixtures where its script declares the project's own name, ending in `-test-fixtures`, as a capability. The findings touch four Rows: the setting that keeps fixtures out, the way to publish them, the new check and the tests. The run reports that all 831 tests of the three changed modules pass. The fixes are made on the spot, the change's own tests are run again, and no further review follows.",
        "route": "on-the-spot"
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
        "since": "2026-12-28T07:21:59Z",
        "ended": "2026-12-28T17:18:27Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-29T01:47:25Z",
          "finished": "2026-12-29T02:03:05Z",
          "report": "The review found seven points of wording in the documentation the code carries, and none in the setup of the API reference. One did not hold when checked against Gradle; the other six are reworded or commented now."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-29T02:03:05Z",
          "finished": "2026-12-29T02:27:02Z",
          "report": "The second review left four points of wording, now applied. The API reference is generated anew without a warning, with pages for the two new types, and the publishing plugin's 489 tests in memory pass."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-29T02:27:02Z",
          "report": "The second review left four points of wording, now applied. The API reference is generated anew without a warning, with pages for the two new types, and the publishing plugin's 489 tests in memory pass."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-29T02:27:02Z",
          "finished": "2026-12-29T03:08:21Z",
          "report": "The plan's documents describe the finished build and no open point is left: six follow-ups and the known gaps are in consequences.md. The README says when nothing may read the explicit API mode of published fixtures, and by what the check knows them."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-29T03:08:21Z",
          "report": "The plan's documents describe the finished build and no open point is left: six follow-ups and the known gaps are in consequences.md. The README says when nothing may read the explicit API mode of published fixtures, and by what the check knows them."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T03:10:47Z",
          "finished": "2026-12-29T03:27:21Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T03:27:21Z",
          "finished": "2026-12-29T03:32:15Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Current state read",
      "date": "2026-12-28",
      "ref": "../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not",
      "note": "No question needed research. The gaps come from the issue, the roadmap's design, what #68 and #78 left to this issue, and the code at the baseline, with the builds of KotlinBottools and WebTools at the commits their evidence names."
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-28",
      "ref": "plan.md",
      "note": "The options laid from the roadmap and the interview stand. `plan.md` adds those it ruled out for the setting, the coordinates and the checks, and weighs the tests and the documents."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-28",
      "ref": "plan.md",
      "note": "One setting with two values, a seventh published-output check, and three checks that read what is published on purpose. Publishing on purpose alone is experimental."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-29",
      "ref": "PR #99",
      "note": "merged as d630027"
    }
  ],
  "trail": [
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (the answers to three design questions: how the setting is written, which checks read fixtures that are published on purpose, and what the new check holds and is called)"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-28",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds the setting, the seventh published-output check, what the other checks read of published test fixtures, their code and texts, the tests and the documents that move."
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted with its five open points settled, and on a copy of the repository with the plan's code and README the nested builds of build-publishing and the acceptance tests pass."
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Open point resolved: A module that says it publishes its test fixtures but has none still logs that it publishes them."
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Open point resolved: Test fixtures that a script adds only once it has run may stay in the publication of a module that keeps them out, and the check's hint would then name the wrong cause."
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Open point resolved: The sample text of a logging finding leaves out the service files a real logging backend also shows."
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Open point resolved: A heading of the README draft says more than the checks hold for published test fixtures."
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Open point resolved: The framework's design says that every setting is Stable Core, which the experimental value PUBLISHED qualifies."
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are recorded: what changes in the published artifacts, for the two libraries that hold the rule by hand, for the later units and for the landed records, with five follow-ups and seven known gaps."
    },
    {
      "date": "2026-12-28",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Branch `feat/issue-69-test-fixtures` cut; implementation starts at setting"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "setting done; keep-out current: Kept out"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "keep-out done; publish current: Published on purpose"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "publish done; publication-check current: The check"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "publication-check done; checks-on-fixtures current: The other checks"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "checks-on-fixtures done; nested-builds current: Nested builds"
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
      "label": "Implementation done (9 stages); Quality Review next"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Quality Review 1: changes requested"
    },
    {
      "date": "2026-12-28",
      "column": "built",
      "label": "Resolution: fixes"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: fixes"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: changes requested, 6 findings (6 minor; 4 test, 2 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Correction of Quality Review 2: fixes"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landed in PR #99, merge d630027",
      "ref": "PR #99"
    }
  ],
  "rows": [
    {
      "id": "keep-out-setting",
      "group": "Code",
      "name": "The setting that keeps test fixtures out",
      "system": "publishing-plugin",
      "where": "`build-publishing`, the publication and the settings of `spartanBuild`",
      "gap": {
        "kind": "missing",
        "summary": "A library cannot tell the framework to leave its test fixtures out of what it publishes. KotlinBottools does it in its own build. Gradle's `java-test-fixtures` adds two variants of the fixtures to the publication, and the Maven publish plugin adds a third, their sources. Its move onto the framework showed what makes a skip hard to place: the framework makes a module's publication only after the module's script has run, so the sources variant does not exist yet when a script's own skip runs. KotlinBottools therefore makes the publication itself, before its skip.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt:61-68` — the four blocks the plugin adds to `spartanBuild`, none of them for test fixtures",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt:75-77` — the publication is added once the module's script has run",
          "KotlinBottools `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:36-49` at `265db47` — the skip of the three variants, by name",
          "KotlinBottools `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:28-34` at `265db47` — the publication made before the skip, and why",
          "KotlinBottools `docs/plans/89-library-on-the-framework/plan.md:155-158` at `265db47` — the skip alone still publishes the third variant"
        ],
        "source": "the roadmap §2.5",
        "link": "../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not"
      },
      "options": [
        {
          "id": "setting-unset-as-today",
          "name": "A setting that a library turns on, with today's publication while it is unset",
          "verdict": "accepted",
          "summary": "Open by parameter and Stable Core. The roadmap left its name and its form to this issue, and the interview settled them: one enum property, `publication`, in a `testFixtures` block, which also says when fixtures are published on purpose.",
          "source": "the roadmap §8",
          "link": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability"
        },
        {
          "id": "kept-out-by-default",
          "name": "Test fixtures kept out by default",
          "verdict": "declined",
          "why": "A changed default is a major release.",
          "summary": "A module that sets nothing would no longer publish its fixtures.",
          "source": "the roadmap §8",
          "link": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability"
        },
        {
          "id": "two-booleans",
          "name": "Two Booleans in the block, `keptOut` and `published`",
          "verdict": "declined",
          "why": "The interview chose the one property. Two Booleans can both be set, and that would have to be refused.",
          "summary": "Each half has a switch of its own, with the opt-in on the second.",
          "source": "the interview, 2026-12-28"
        },
        {
          "id": "two-functions",
          "name": "Two functions in the block, `keepOut()` and `publish()`",
          "verdict": "declined",
          "why": "The interview chose the one property. With two functions, the later call would win over the earlier one.",
          "summary": "A script calls the one it wants, with the opt-in on the second.",
          "source": "the interview, 2026-12-28"
        },
        {
          "id": "one-boolean",
          "name": "One Boolean in place of the enum",
          "verdict": "declined",
          "why": "Three states have to be told apart: unset, kept out and published. The opt-in can also stand on one value of an enum alone.",
          "summary": "A setting that is on or off.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-setting"
        },
        {
          "id": "inside-checks",
          "name": "The setting inside the `checks` block",
          "verdict": "declined",
          "why": "It changes what is published, not what a check does.",
          "summary": "It would stand beside the settings of the published-output checks.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-setting"
        },
        {
          "id": "variants-by-prefix",
          "name": "The variants to skip matched by the prefix of their names",
          "verdict": "declined",
          "why": "Gradle refuses the skip for a configuration that is no variant, and such a filter also returns names of configurations not yet made.",
          "summary": "Every configuration whose name starts as the fixtures' do would be skipped, with no list of names.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-kept-out"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The setting is one enum property, `publication`, in a block `testFixtures` of its own.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`TestFixturesSettings` with `publication: Property<TestFixturesPublication>`, created as the block `testFixtures` in `BuildPublishingPlugin.apply`, as the four other blocks are. It is an enum and not a Boolean, because three states must be told apart (unset, out, in) and because the opt-in can stand on one value alone. · The opt-in stands on the enum entry `PUBLISHED`. Tried in build scripts: `@file:OptIn(...)` works, `@OptIn(...)` on the enclosing `spartanBuild` block works, on the assignment alone it does not; without it the script does not compile. `valueOf(\"PUBLISHED\")` and a Groovy …",
              "hash": "2cbfa65160aa"
            }
          },
          {
            "text": "It has no default, so a module that does not set it publishes what it does today.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`TestFixturesSettings` with `publication: Property<TestFixturesPublication>`, created as the block `testFixtures` in `BuildPublishingPlugin.apply`, as the four other blocks are. It is an enum and not a Boolean, because three states must be told apart (unset, out, in) and because the opt-in can stand on one value alone. · The opt-in stands on the enum entry `PUBLISHED`. Tried in build scripts: `@file:OptIn(...)` works, `@OptIn(...)` on the enclosing `spartanBuild` block works, on the assignment alone it does not; without it the script does not compile. `valueOf(\"PUBLISHED\")` and a Groovy …",
              "hash": "2cbfa65160aa"
            }
          },
          {
            "text": "`KEPT_OUT` leaves every variant of a module's test fixtures out of its publication, the one with their sources included.",
            "ref": "plan.md#52-kept-out",
            "excerpt": {
              "ref": "plan.md#52-kept-out",
              "heading": "5.2 Kept out",
              "paragraph": "The skip. In the plugin's `afterEvaluate`, right after `addPublication(kind)`, for a kind that publishes a jar: `(components[\"java\"] as AdhocComponentWithVariants).withVariantsFromConfiguration(<variant>)` with an action that calls `skip()` while the setting is `KEPT_OUT`, for each of `testFixturesApiElements`, `testFixturesRuntimeElements` and `testFixturesSourcesElements` that the module has. This is the way Gradle's own guide documents; the guide does not name the sources variant, which the Maven publish plugin adds together with the publication. · After `addPublication`, because the …",
              "hash": "4ffb7e3eb6bb"
            }
          }
        ],
        "defense": "One property tells three states apart: unset, kept out and published. Unset, nothing moves for a library that builds on the framework today. The skip is Gradle's own documented way of leaving a variant out, placed after the framework has made the publication, because the variant with the sources exists only from then on. That is what KotlinBottools' move showed. The other modules of the build can still use the fixtures.",
        "steps": [
          {
            "id": "setting-block",
            "what": "Add the block `testFixtures` with its one property and the enum, and make the property final once the plugin has read it.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesSettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
              "build-publishing/api/build-publishing.api"
            ],
            "check": "`AppliedPluginsComponentTest` passes with five blocks, and the API check of `build-publishing` with the two new types",
            "link": "plan.md#62-mtestfixturessettingskt-new"
          },
          {
            "id": "skip-variants",
            "what": "Skip the variants that `java-test-fixtures` and the Maven publish plugin make, once the publication is there and as soon as `java-test-fixtures` is applied.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixtures.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`TestFixturesPublicationComponentTest` passes for a library and a Gradle plugin module, in every order of the plugins",
            "link": "plan.md#64-mtestfixtureskt-new"
          }
        ],
        "tests": [
          "component — `TestFixturesPublicationComponentTest`, new: the variants of the publication while the setting is unset and while it keeps them out, `java-test-fixtures` applied late, a value set in the script's own `afterEvaluate`, and one set too late, which is refused",
          "component — `AppliedPluginsComponentTest`, changed: five blocks, and nothing reads the setting before the script has run",
          "gating — `PluginAppliesGatingTest`, changed: five blocks"
        ],
        "risks": [
          "Where an earlier release of a library had its fixtures, keeping them out takes them from whoever uses them, which is a breaking change of that library.",
          "A value set after the plugin has read the setting fails the build.",
          "It rests on the names of the variants that Gradle and the Maven publish plugin make. If one changes, the check fails and names the variant that stayed.",
          "A build that includes the library's own build still finds the kept-out fixtures."
        ],
        "source": "plan.md §5.1, §5.2, §6.2 to §6.4, §10",
        "link": "plan.md#52-kept-out"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The setting was built as `publication`, in the block `spartanBuild.testFixtures` of its own. Its value is final once the script and its `afterEvaluate` actions have run, or once one of those actions has read what the module publishes.",
            "state": "amended"
          },
          {
            "text": "A module that does not set it publishes its test fixtures as before, also where something has read the artifacts of its publication early.",
            "state": "amended"
          },
          {
            "text": "`KEPT_OUT` was made to leave every variant of the test fixtures out of what a library or a Gradle plugin module publishes, in every order of the plugins. That also holds where the script applies the fixtures or sets the value in an `afterEvaluate`. Where the artifacts were read before the plugin's turn, Gradle takes no change any more, and such a module fails with Gradle's refusal.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The setting is final once the script and its `afterEvaluate` actions have run, or once one of them has read what the module publishes. The first plan made it final at the plugin's first reading.",
            "why": "The compile task of the fixtures now asks for the setting, which may be before the script has set it.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A module that does not keep its fixtures out goes on where its artifacts were read before the plugin's turn.",
            "why": "Gradle's refusal failed a module that had set nothing.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "publish-setting",
      "group": "Code",
      "name": "The way to publish test fixtures on purpose",
      "system": "publishing-plugin",
      "where": "`build-publishing`, the publication and the settings of `spartanBuild`",
      "gap": {
        "kind": "missing",
        "summary": "A library that publishes its test fixtures on purpose has no setting to say so and no help in doing it. `webtools-http` builds the whole variant by hand: a compilation of its own, a `-test-fixtures` jar, two variants with a capability that carries the version, the entries that keep the fixtures' libraries optional in the POM, explicit API mode for the fixtures and their pages in the API reference. It is the only library read for the roadmap that publishes fixtures. KotlinBottools#17 plans to publish its own, through the framework's setting.",
        "evidence": [
          "WebTools `webtools-http/build.gradle.kts:72-131` at `7a580e4` — the compilation, the API reference, explicit API mode, the jar and the two variants",
          "WebTools `webtools-http/build.gradle.kts:133-145` at `7a580e4` — the variants in the publication, and the POM",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:237` — no counterpart in the framework",
          "KotlinBottools#17 — the fixtures it plans to publish, and that they wait for a release of this issue"
        ],
        "source": "the roadmap §2.5",
        "link": "../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not"
      },
      "options": [
        {
          "id": "published-on-purpose",
          "name": "A setting that publishes the fixtures as a variant, Experimental",
          "verdict": "accepted",
          "summary": "Open by parameter. It starts as Experimental because one variant built by hand, on a multiplatform module, is all the evidence there is. By the interview's answer it is the value `PUBLISHED` of the same property that keeps fixtures out, `publication`, and that value alone needs the opt-in.",
          "source": "the roadmap §8",
          "link": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability"
        },
        {
          "id": "kept-out-only",
          "name": "Test fixtures kept out only, with no way to publish them",
          "verdict": "declined",
          "why": "`webtools-http` publishes its fixtures and could then not leave its own conventions, and KotlinBottools#17 plans to publish its own.",
          "summary": "The framework would hold the skip and its check alone.",
          "source": "the roadmap §9",
          "link": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered"
        },
        {
          "id": "opt-in-on-block",
          "name": "The opt-in on the whole block or its type",
          "verdict": "declined",
          "why": "A script that keeps its fixtures out would need the opt-in too.",
          "summary": "The marker would cover both values.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-setting"
        },
        {
          "id": "capability-always",
          "name": "The capability of the published coordinates added always",
          "verdict": "declined",
          "why": "Where the two are the same, the capability a consumer asks for is there already, and the metadata stays what Gradle writes.",
          "summary": "Every module that publishes its fixtures would get it, whatever its coordinates.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-coordinates-a-consumer-asks-for"
        },
        {
          "id": "capability-replaced",
          "name": "The capability of the published coordinates in place of the project's own",
          "verdict": "declined",
          "why": "The other modules of the build find the fixtures by the project's own.",
          "summary": "The fixtures would have one name, the published one.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-coordinates-a-consumer-asks-for"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`PUBLISHED` is an experimental value, which a build script opts in to.",
            "ref": "plan.md#51-the-setting",
            "excerpt": {
              "ref": "plan.md#51-the-setting",
              "heading": "5.1 The setting",
              "paragraph": "`TestFixturesSettings` with `publication: Property<TestFixturesPublication>`, created as the block `testFixtures` in `BuildPublishingPlugin.apply`, as the four other blocks are. It is an enum and not a Boolean, because three states must be told apart (unset, out, in) and because the opt-in can stand on one value alone. · The opt-in stands on the enum entry `PUBLISHED`. Tried in build scripts: `@file:OptIn(...)` works, `@OptIn(...)` on the enclosing `spartanBuild` block works, on the assignment alone it does not; without it the script does not compile. `valueOf(\"PUBLISHED\")` and a Groovy …",
              "hash": "2cbfa65160aa"
            }
          },
          {
            "text": "Test fixtures published on purpose are in the module's API reference.",
            "ref": "plan.md#53-published-on-purpose",
            "excerpt": {
              "ref": "plan.md#53-published-on-purpose",
              "heading": "5.3 Published on purpose",
              "paragraph": "Everything here is switched by one condition: the module's kind publishes a jar and the setting is `PUBLISHED`. A module without `java-test-fixtures` gets none of it, the log line included; the check says what is missing there.",
              "hash": "771cb34ad2f7"
            }
          },
          {
            "text": "They compile in the explicit API mode of the module's own code.",
            "ref": "plan.md#53-published-on-purpose",
            "excerpt": {
              "ref": "plan.md#53-published-on-purpose",
              "heading": "5.3 Published on purpose",
              "paragraph": "Everything here is switched by one condition: the module's kind publishes a jar and the setting is `PUBLISHED`. A module without `java-test-fixtures` gets none of it, the log line included; the check says what is missing there.",
              "hash": "771cb34ad2f7"
            }
          },
          {
            "text": "Where the module is published under other coordinates than the project's, the plugin gives them the name a consumer asks for beside the project's own.",
            "ref": "plan.md#54-the-coordinates-a-consumer-asks-for",
            "excerpt": {
              "ref": "plan.md#54-the-coordinates-a-consumer-asks-for",
              "heading": "5.4 The coordinates a consumer asks for",
              "paragraph": "A consumer writes `testFixtures(\"group:name:version\")`, and Gradle looks for the capability `group:name-test-fixtures`. The variants carry the capability of the project, `<project group>:<project name>-test-fixtures`. A module may be published under other coordinates (`README.md`, \"The library's publication\", and the Gradle plugin's bullet), and then nobody would find its fixtures by them.",
              "hash": "8311b4e7e9f3"
            }
          }
        ],
        "defense": "What the framework does here is what `webtools-http` does by hand: the variants, the API reference, the explicit API mode and the quiet POM. Each default gives way to a script that sets the tool's own value. The added name matters only where a module is published under other coordinates than its project's: a consumer asks by the published ones, and would otherwise not find the fixtures. One variant built by hand is all the evidence, so the value needs an opt-in and may change in a minor release.",
        "steps": [
          {
            "id": "marker-text",
            "what": "Let the marker's KDoc and message say that a library's script meets it in one value.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/ExperimentalSpartanBuildApi.kt"
            ],
            "check": "`BuildScriptIntegrationTest` passes with the new message",
            "link": "plan.md#61-build-base-experimentalspartanbuildapikt-changed"
          },
          {
            "id": "published-effects",
            "what": "Put the fixtures into the API reference, silence the two POM warnings of a Gradle plugin module, and add the capability of the published coordinates where they differ from the project's.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixtures.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`TestFixturesPublicationComponentTest` passes, with other coordinates in both kinds of module",
            "link": "plan.md#64-mtestfixtureskt-new"
          },
          {
            "id": "explicit-api",
            "what": "Compile the fixtures in the explicit API mode of the main code, in a file of its own because it names the Kotlin plugin's types.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesExplicitApi.kt",
              "build-publishing/build.gradle.kts"
            ],
            "check": "`TestFixturesPublicationComponentTest` passes, with the script's own value winning",
            "link": "plan.md#65-mtestfixturesexplicitapikt-new"
          }
        ],
        "tests": [
          "component — `TestFixturesPublicationComponentTest`, new: the reference and the explicit API mode with a script's two opt-outs, the capability added once and only where it is needed, and the value on a module without test fixtures, whose publication does not change",
          "integration — `BuildScriptIntegrationTest` of `build-base`, changed: the marker's new message"
        ],
        "risks": [
          "The opt-in holds in Kotlin scripts alone: a Groovy script or `valueOf(\"PUBLISHED\")` takes the value without it.",
          "Coordinates that a script changes after its `afterEvaluate` actions are not seen, and a consumer then does not find the fixtures by them.",
          "A change in published fixtures can break a consumer's tests without a finding, since `apiCheck` does not read them.",
          "A consumer that builds with Maven cannot ask for the fixtures, because a POM holds no variants."
        ],
        "source": "plan.md §5.1, §5.3, §5.4, §5.9, §6.1, §6.4, §6.5, §10",
        "link": "plan.md#53-published-on-purpose"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`PUBLISHED` was built as an experimental value, the only one a build script opts in to.",
            "state": "as-planned"
          },
          {
            "text": "With it, the test fixtures of a library or a Gradle plugin module went into the module's API reference, unless the script itself says otherwise.",
            "state": "as-planned"
          },
          {
            "text": "They were made to compile in the explicit API mode of the module's own code. In a module that does not publish its fixtures on purpose, the mode that its script or another plugin chose for them stands. Where a script reads the mode of the fixtures' compile task and says `PUBLISHED` only after that, Gradle fails the build.",
            "state": "amended"
          },
          {
            "text": "The plugin was made to give them the capability of the coordinates the module is published under, beside the project's own where the two differ. Gradle sets two limits there, which the README names.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "The explicit API mode of the fixtures is written only in a module that publishes them on purpose.",
            "why": "It was written in every module, and one a script had chosen was lost.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Two limits are named for a module whose coordinates are not the group and the name of its project. Gradle refuses a consumer that uses the fixtures of two modules whose projects share a group and a name. It also refuses a module where something resolves a class path that holds the fixtures, or reads the artifacts of the publication, while the module is still being configured.",
            "why": "Gradle refuses both cases in its own words, and the first plan did not say so. The code stays as it was.",
            "when": "Quality Review 1 · Resolution",
            "ref": "5a0a524",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A limit is named: the explicit API mode of the fixtures' compile task is final once something has read it, so a script that says `PUBLISHED` only after that fails. Said before the reading, it works.",
            "why": "A build fails there, and the plan did not say so. The code stays as it was, and its KDoc names the limit.",
            "when": "Quality Review 2 · Correction",
            "ref": "572e271",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "fixtures-check",
      "group": "Code",
      "name": "The check that test fixtures are published as the setting says",
      "system": "published-output-checks",
      "where": "`build-publishing`, the published-output checks",
      "gap": {
        "kind": "missing",
        "summary": "No check looks for test fixtures in what a module publishes. The framework has six published-output checks, so this one is the seventh: the issue calls it the sixth, as it was written before #68 added the Kotlin floor's. The check KotlinBottools wrote reads every variant of the module metadata, because the fixtures' sources are a documentation variant, and it runs before every publication. The framework's checks of the metadata pass over documentation variants, and only the release-metadata check runs before every publication. A version catalog publishes no fixtures, so the design has to say which kinds of module the check is for.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt:19-35` — the six checks, by name",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt:74` — the release-metadata check reads the library variants alone",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:147-150` — so does the Java-floor check",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/MetadataCheck.kt:56` — the one check that runs before every publication",
          "KotlinBottools `build-logic/src/main/kotlin/TestFixturesScan.kt:39-41` at `265db47` — what counts as a fixtures variant: its name or its capability",
          "KotlinBottools `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:51-59` at `265db47` — the check, before every publication and in `check`",
          "`docs/plans/78-plugin-and-catalog-modules/consequences.md:94-96` — the kinds of module are left to this design"
        ],
        "source": "the roadmap §7.2",
        "link": "../65-roadmap-after-1-0-0/architecture.md#72-kotlinbottools-first-and-now"
      },
      "options": [
        {
          "id": "seventh-check",
          "name": "A published-output check of its own, the seventh",
          "verdict": "accepted",
          "summary": "A new check name beside the six, and Stable Core with the setting that keeps the fixtures out. By the interview's answer it is `verifyTestFixturesPublication`, and it holds both keeping out and publishing on purpose.",
          "source": "the roadmap §8",
          "link": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability"
        },
        {
          "id": "keeping-out-alone-library-name",
          "name": "Keeping out alone, as `verifyNoPublishedTestFixtures`",
          "verdict": "declined",
          "why": "The interview chose a check of both. This one would not hold fixtures that are published on purpose.",
          "summary": "The check takes the name of KotlinBottools' own.",
          "source": "the interview, 2026-12-28"
        },
        {
          "id": "keeping-out-alone-own-name",
          "name": "Keeping out alone, under a name of its own such as `verifyTestFixturesKeptOut`",
          "verdict": "declined",
          "why": "The interview chose a check of both. This one would not hold fixtures that are published on purpose.",
          "summary": "The same check as KotlinBottools' own, under a name of the framework's.",
          "source": "the interview, 2026-12-28"
        },
        {
          "id": "check-per-value",
          "name": "A check for each value of the setting",
          "verdict": "declined",
          "why": "Two names in the framework's surface for one question.",
          "summary": "One check for fixtures kept out, another for fixtures published.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-check"
        },
        {
          "id": "own-switch",
          "name": "A switch of the check's own",
          "verdict": "declined",
          "why": "The setting is the switch.",
          "summary": "The check could be turned off apart from the setting.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-check"
        },
        {
          "id": "component-read",
          "name": "Gradle's component read in place of the module metadata",
          "verdict": "declined",
          "why": "The file is what a consumer receives, whoever added the variant.",
          "summary": "The check would ask Gradle what the module publishes.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-check"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyTestFixturesPublication` becomes the seventh published-output check.",
            "ref": "plan.md#55-the-check",
            "excerpt": {
              "ref": "plan.md#55-the-check",
              "heading": "5.5 The check",
              "paragraph": "The scan. `TestFixturesScan` reads one module metadata file and touches no Gradle type. A variant is one of test fixtures when it carries a capability whose name ends in `-test-fixtures`, or when its own name starts with `testFixtures`; both are case-sensitive. A capability that names the published module itself, which the file gives as its `component`, does not count, since the module may be called `http-test-fixtures`. That is the name it is published under. The project's own name still counts where the two differ, and a published file then holds it only where a script declares it as a …",
              "hash": "63bbf181a396"
            }
          },
          {
            "text": "It holds the published module metadata to the setting, for both of its values.",
            "ref": "plan.md#55-the-check",
            "excerpt": {
              "ref": "plan.md#55-the-check",
              "heading": "5.5 The check",
              "paragraph": "The scan. `TestFixturesScan` reads one module metadata file and touches no Gradle type. A variant is one of test fixtures when it carries a capability whose name ends in `-test-fixtures`, or when its own name starts with `testFixtures`; both are case-sensitive. A capability that names the published module itself, which the file gives as its `component`, does not count, since the module may be called `http-test-fixtures`. That is the name it is published under. The project's own name still counts where the two differ, and a published file then holds it only where a script declares it as a …",
              "hash": "63bbf181a396"
            }
          },
          {
            "text": "In a module that publishes a jar it runs with `check` and before every publication.",
            "ref": "plan.md#55-the-check",
            "excerpt": {
              "ref": "plan.md#55-the-check",
              "heading": "5.5 The check",
              "paragraph": "The scan. `TestFixturesScan` reads one module metadata file and touches no Gradle type. A variant is one of test fixtures when it carries a capability whose name ends in `-test-fixtures`, or when its own name starts with `testFixtures`; both are case-sensitive. A capability that names the published module itself, which the file gives as its `component`, does not count, since the module may be called `http-test-fixtures`. That is the name it is published under. The project's own name still counts where the two differ, and a published file then holds it only where a script declares it as a …",
              "hash": "63bbf181a396"
            }
          },
          {
            "text": "It is skipped while the setting is unset.",
            "ref": "plan.md#55-the-check",
            "excerpt": {
              "ref": "plan.md#55-the-check",
              "heading": "5.5 The check",
              "paragraph": "The scan. `TestFixturesScan` reads one module metadata file and touches no Gradle type. A variant is one of test fixtures when it carries a capability whose name ends in `-test-fixtures`, or when its own name starts with `testFixtures`; both are case-sensitive. A capability that names the published module itself, which the file gives as its `component`, does not count, since the module may be called `http-test-fixtures`. That is the name it is published under. The project's own name still counts where the two differ, and a published file then holds it only where a script declares it as a …",
              "hash": "63bbf181a396"
            }
          }
        ],
        "defense": "The check reads the module metadata, which is what a consumer receives, so it also finds a variant that a script or another plugin added. Its switch is the setting itself: a module that has said nothing has nothing to be held to. It is for a library and a Gradle plugin module, since a version catalog publishes no fixtures. A module that keeps fixtures out and has none passes; one that says it publishes them and has none fails, and the message says what to do.",
        "steps": [
          {
            "id": "scan",
            "what": "Tell which variants of a module metadata file are test fixtures, by their capability or their name.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesScan.kt"
            ],
            "check": "`TestFixturesScanDeterministicTest` and `TestFixturesScanComponentTest` pass",
            "link": "plan.md#66-mtestfixturesscankt-new"
          },
          {
            "id": "task",
            "what": "Write the task, with a failure for each value and its report.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyTestFixturesPublication.kt"
            ],
            "check": "`VerifyTestFixturesPublicationComponentTest` passes with each whole text",
            "link": "plan.md#67-mverifytestfixturespublicationkt-new"
          },
          {
            "id": "registration",
            "what": "Register it with the checks of the jar, join it to `check` and put it before every publication, building nothing while it is skipped.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesCheck.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorCheck.kt"
            ],
            "check": "`ChecksRegistrationComponentTest`, `ChecksNamesGatingTest` and `PluginAppliesGatingTest` pass with the seventh name",
            "link": "plan.md#68-mtestfixturescheckkt-new"
          }
        ],
        "tests": [
          "gating — `TestFixturesGatingTest`, new: the scan finds a variant, and the task fails on fixtures that are to be kept out",
          "gating — `ChecksNamesGatingTest` and `PluginAppliesGatingTest`, changed: the seventh name",
          "deterministic — `TestFixturesScanDeterministicTest`, new: what counts as a variant of test fixtures and what does not",
          "component — `TestFixturesScanComponentTest` and `VerifyTestFixturesPublicationComponentTest`, new: files that cannot be read, each failure's whole text, the report, and an earlier report gone",
          "component — `ChecksRegistrationComponentTest`, `GradlePluginModuleComponentTest` and `VersionCatalogModuleComponentTest`, changed: when it runs in each kind of module, and when it is skipped"
        ],
        "risks": [
          "Some faults pass it and first show at a consumer: published fixtures that use another module's kept-out ones, `java-test-fixtures` with no source, which publishes an empty jar, a fixtures jar that a script adds as a bare artifact, and a publication beside the framework's own."
        ],
        "source": "plan.md §5.5, §5.7, §6.6 to §6.8, §6.12, §6.13, §10",
        "link": "plan.md#55-the-check"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`verifyTestFixturesPublication` was built as the seventh published-output check.",
            "state": "as-planned"
          },
          {
            "text": "It was made to read the module metadata that is published, and to fail where that does not do with the test fixtures what the setting says. A capability that names the published module itself counts as none of test fixtures, whatever the module is called. The check knows the module by the name it is published under.",
            "state": "amended"
          },
          {
            "text": "It joined `check`, and it was put before every publication of a library and a Gradle plugin module.",
            "state": "as-planned"
          },
          {
            "text": "It is skipped while the setting is unset, and in a module that publishes no jar.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A capability that names the published module itself is none of test fixtures.",
            "why": "A module called `http-test-fixtures` failed the check.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A limit is named: the check knows a module by its published name alone. A module whose project is called `…-test-fixtures`, that is published under another name and whose script declares the project's name as a capability itself, fails the check while it keeps its fixtures out.",
            "why": "The check fails there, and the plan did not say so. The code stays as it was, and its KDoc names the limit.",
            "when": "Quality Review 2 · Correction",
            "ref": "572e271",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "checks-on-published-fixtures",
      "group": "Code",
      "name": "What the other checks hold published fixtures to",
      "system": "published-output-checks",
      "where": "`build-publishing`, the Java-floor, Kotlin-floor and logging-backend checks",
      "gap": {
        "kind": "missing",
        "summary": "The checks see published test fixtures only in part. In the module metadata, the Java-floor check reads the Java release of every library variant, and the Kotlin-floor check the standard library of every API variant, the fixtures' among them. No check opens the fixtures' jar: the two floors read the module's own jar, and the class paths the three checks read are the module's own too. `webtools-http` adds its fixtures' jar and class path to its own Java-floor check by hand. Whether the classes of published fixtures are held to the Kotlin floor was left to this issue by #68.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt:33-41` — what the checks read of a module: its own jar and its own runtime class path",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:110-115` — the variants whose Java release is read",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinFloorScan.kt:96-104` — the variants whose standard library is read",
          "`docs/plans/68-kotlin-consumer-floor/plan.md:1079-1080` — the classes of a further variant are not read",
          "`docs/plans/68-kotlin-consumer-floor/consequences.md:96-97` — the question left to this design",
          "WebTools `webtools-http/build.gradle.kts:155-171` at `7a580e4` — the fixtures' jar and class path added to its own floor check"
        ],
        "source": "#68, the consequences",
        "link": "../68-kotlin-consumer-floor/consequences.md"
      },
      "options": [
        {
          "id": "floors-and-logging-backend",
          "name": "Both floor checks and the logging-backend check read the fixtures themselves",
          "verdict": "accepted",
          "summary": "When fixtures are published on purpose, `verifyJavaFloor` and `verifyKotlinFloor` hold their classes and the libraries they bring a consumer, and `verifyNoLoggingBackend` reads their run-time class path.",
          "source": "the interview, 2026-12-28"
        },
        {
          "id": "floors-alone",
          "name": "The two floor checks alone",
          "verdict": "declined",
          "why": "The interview chose all three checks. Here no check would look for a logging backend on the fixtures' run-time class path.",
          "summary": "`verifyJavaFloor` and `verifyKotlinFloor` hold the fixtures' classes and the libraries they bring a consumer.",
          "source": "the interview, 2026-12-28"
        },
        {
          "id": "metadata-alone",
          "name": "None: the module metadata alone, as today",
          "verdict": "declined",
          "why": "The interview chose all three checks. Here no check would open the jar of published fixtures.",
          "summary": "The checks go on reading what the module metadata says of the fixtures' variants.",
          "source": "the interview, 2026-12-28"
        },
        {
          "id": "tasks-of-their-own",
          "name": "Tasks of their own for the fixtures",
          "verdict": "declined",
          "why": "Three more names in the framework's surface for the same rules.",
          "summary": "A second Java-floor, Kotlin-floor and logging-backend check for the fixtures alone.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-what-the-other-checks-read"
        },
        {
          "id": "one-class-path",
          "name": "The fixtures' libraries read as part of the module's own class path",
          "verdict": "declined",
          "why": "A finding could not say where it is, and a second version of a library would be lost.",
          "summary": "The three checks would read one longer class path.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-what-the-other-checks-read"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyJavaFloor` and `verifyKotlinFloor` hold the classes of test fixtures published on purpose and the libraries they bring a consumer.",
            "ref": "plan.md#56-what-the-other-checks-read",
            "excerpt": {
              "ref": "plan.md#56-what-the-other-checks-read",
              "heading": "5.6 What the other checks read",
              "paragraph": "`checkTestFixtures` adds inputs to the three registered tasks once `java-test-fixtures` is applied. A module without that plugin gets nothing new.",
              "hash": "09f55709feb5"
            }
          },
          {
            "text": "`verifyNoLoggingBackend` reads the runtime class path of test fixtures published on purpose.",
            "ref": "plan.md#56-what-the-other-checks-read",
            "excerpt": {
              "ref": "plan.md#56-what-the-other-checks-read",
              "heading": "5.6 What the other checks read",
              "paragraph": "`checkTestFixtures` adds inputs to the three registered tasks once `java-test-fixtures` is applied. A module without that plugin gets nothing new.",
              "hash": "09f55709feb5"
            }
          },
          {
            "text": "The two settings of the logging-backend check hold for the module and its test fixtures alike.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "`spartanBuild` gains a setting for what a module's publication does with the module's test fixtures, the source set that Gradle's plugin `java-test-fixtures` adds, and `build-publishing` gains a published-output check that holds the publication to it.",
              "hash": "485d78a8e0dc"
            }
          },
          {
            "text": "A finding on a class path of the test fixtures says so.",
            "ref": "plan.md#57-findings-and-texts",
            "excerpt": {
              "ref": "plan.md#57-findings-and-texts",
              "heading": "5.7 Findings and texts",
              "paragraph": "Letter for letter, with sample names.",
              "hash": "fc9cb6b061b4"
            }
          }
        ],
        "defense": "Test fixtures published on purpose are compiled against and run by a consumer's tests, so the rules that hold for the module's own jar hold for them. The three tasks take further inputs and no new names. The fixtures' class paths are resolved for themselves and read apart from the module's, because each can select another version of a library both have. What stands on both is reported once, as the module's.",
        "steps": [
          {
            "id": "outputs",
            "what": "Hand the three tasks the fixtures' jar and class paths, with a class path of its own for what a consumer's tests compile against.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/TestFixturesOutputs.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerClassPath.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ConsumerGraph.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt"
            ],
            "check": "`TestFixturesChecksComponentTest` passes, with nothing built while a switch is off",
            "link": "plan.md#611-mtestfixturesoutputskt-new"
          },
          {
            "id": "java-floor",
            "what": "Read the fixtures' classes and the libraries they bring in the Java-floor check.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt"
            ],
            "check": "`VerifyJavaFloorComponentTest` and `JavaFloorScanComponentTest` pass",
            "link": "plan.md#615-mverifyjavafloorkt-changed"
          },
          {
            "id": "kotlin-floor",
            "what": "Read the fixtures' classes and what they expose in the Kotlin-floor check, with a hint of their own.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyKotlinFloor.kt"
            ],
            "check": "`VerifyKotlinFloorComponentTest` passes",
            "link": "plan.md#616-mverifykotlinfloorkt-changed"
          },
          {
            "id": "logging-backend",
            "what": "Read the fixtures' runtime class path in the logging-backend check, its files and coordinates as two lists.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyNoLoggingBackend.kt"
            ],
            "check": "`VerifyNoLoggingBackendComponentTest` passes, with two jars of one name from two modules",
            "link": "plan.md#617-mverifynologgingbackendkt-changed"
          }
        ],
        "tests": [
          "component — `TestFixturesChecksComponentTest`, new: what each check takes of published fixtures, with a constant and a value source, and nothing while unset, kept out or switched off",
          "component — `VerifyJavaFloorComponentTest`, `VerifyKotlinFloorComponentTest`, `VerifyNoLoggingBackendComponentTest` and `JavaFloorScanComponentTest`, changed: the findings' whole texts, the report's added part, and a file on both class paths reported once"
        ],
        "risks": [
          "A logging backend inside the fixtures' own jar is not found, as one in the module's own jar is not.",
          "Strict dependency locking needs lock state for `kotlinFloorTestFixturesClasspath` in every module with `java-test-fixtures`, also while the setting is unset.",
          "It uses the incubating call `addAllLater` a second time; #70 meets it when the tested Gradle moves."
        ],
        "source": "plan.md §5.6, §5.7, §6.9 to §6.17, §10",
        "link": "plan.md#56-what-the-other-checks-read"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "While a module publishes its test fixtures on purpose, `verifyJavaFloor` and `verifyKotlinFloor` were made to read the fixtures' jar and the libraries they bring as well. A file that belongs to no module, such as Gradle's own API, is left out.",
            "state": "amended"
          },
          {
            "text": "`verifyNoLoggingBackend` was made to read the libraries the published fixtures bring. For a module that keeps them out or does not set the setting, none of the three checks builds or reads anything of the fixtures. It leaves out a file of no module too.",
            "state": "amended"
          },
          {
            "text": "The two settings of the logging-backend check were kept as one pair, for the module and its test fixtures alike.",
            "state": "as-planned"
          },
          {
            "text": "A finding that comes from the fixtures says so, and what is on both class paths is reported once, as the module's own.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`verifyJavaFloor` and `verifyNoLoggingBackend` leave out files of no module on the fixtures' class path.",
            "why": "No consumer gets them, and `gradleTestKit()` in the fixtures failed both checks. The same fault on a module's own class path is not part of this work: it is #98.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "fixtures-tests",
      "group": "Tests",
      "name": "Tests of the settings and of the check",
      "system": "publishing-plugin",
      "where": "the test sets of `build-publishing`, and `acceptance-tests`",
      "gap": {
        "kind": "missing",
        "summary": "No test of the framework builds a module that has test fixtures, so nothing shows what the publishing plugin publishes for one today. A gating test holds the names of the six checks and gains the new one. The two libraries have such tests in their own builds: KotlinBottools of its skip, its check and the scan behind it, and WebTools of consumers that take the published variant.",
        "evidence": [
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt:97-137` — what the publication tests hold, with no fixtures among it",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/ChecksNamesGatingTest.kt:26-46` — the six names",
          "KotlinBottools `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/TestFixturesSkipIntegrationTest.kt` at `265db47` — its test of the skip",
          "KotlinBottools `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/VerifyNoPublishedTestFixturesIntegrationTest.kt` at `265db47` — its test of the check",
          "WebTools `build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/webtools/buildlogic/FixturesPublicationEndToEndTest.kt` at `8116494` — its test of the published variant"
        ],
        "source": "#69",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Tests in memory hold the rules of the setting, the scan and the wiring of the checks.",
            "ref": "plan.md#92-build-publishing-in-memory",
            "excerpt": {
              "ref": "plan.md#92-build-publishing-in-memory",
              "heading": "9.2 `build-publishing`, in memory",
              "paragraph": "The root's edge to itself in `M/ConsumerGraph.kt` needs a resolved graph, so the nested build shows it. `ChecksSettingsComponentTest`, `KotlinFloorFindingsDeterministicTest`, `PublishedOutputsComponentTest` and `SettingsBlocksGatingTest` do not change.",
              "hash": "6965b35bf767"
            }
          },
          {
            "text": "Nested builds run the setting and the checks on real files.",
            "ref": "plan.md#93-build-publishing-nested-builds",
            "excerpt": {
              "ref": "plan.md#93-build-publishing-nested-builds",
              "heading": "9.3 `build-publishing`, nested builds",
              "paragraph": "",
              "hash": "50998b54b8d7"
            }
          },
          {
            "text": "The tests of another build compile and run against published test fixtures.",
            "ref": "plan.md#94-acceptance-tests-end-to-end",
            "excerpt": {
              "ref": "plan.md#94-acceptance-tests-end-to-end",
              "heading": "9.4 `acceptance-tests`, end to end",
              "paragraph": "The nonfunctional test's two modules share one script, and `:111` asserts that the Kotlin-floor report of `b` ends \" in 3 dependency jars\". So the setting goes on `a` alone: `a` applies `java-test-fixtures`, sets `PUBLISHED` with the opt-in and has one fixture file, and that assertion stands.",
              "hash": "65beed85ff1c"
            }
          }
        ],
        "defense": "Each kind of proof shows what the others cannot. Rules, orders of the plugins and texts are many small cases, which are cheap in memory. Nested builds show real files, real variants and the configuration cache. Only another build that takes the library from a repository shows that a consumer's tests compile and run against the fixtures, and that kept-out ones are not found.",
        "steps": [
          {
            "id": "test-support",
            "what": "Give the in-memory libraries the new block and the names of the published variants, and the samples what the nested builds share.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/InMemoryLibraries.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/CheckSamples.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt"
            ],
            "check": "`./gradlew :build-publishing:check`",
            "link": "plan.md#92-build-publishing-in-memory"
          },
          {
            "id": "nested-builds",
            "what": "Run the setting and the checks on real modules, those that pass and those that fail, and give the existing nested builds the setting.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/TestFixturesPublicationIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/TestFixturesChecksIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-publishing:integrationTest`",
            "link": "plan.md#93-build-publishing-nested-builds"
          },
          {
            "id": "acceptance",
            "what": "Publish three libraries and let the tests of another build use the fixtures of two, and find none of the third.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/TestFixturesEndToEndTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest`",
            "link": "plan.md#94-acceptance-tests-end-to-end"
          }
        ],
        "tests": [
          "integration — `TestFixturesPublicationIntegrationTest`, new: kept out, published and unset, other coordinates, the POM, the reference, and a script without the opt-in, which does not compile",
          "integration — `TestFixturesChecksIntegrationTest`, new: fixtures above each floor or with a logging backend, and the same fixtures unset, which pass",
          "integration — six nested-build classes of `build-publishing`, changed: the wiring, the fifth block, the configuration cache, a Gradle plugin module and a catalog",
          "e2e — `TestFixturesEndToEndTest`, new: a consumer's tests compile and run against published fixtures, also under another artifact id, and find none that are kept out",
          "e2e — `LibraryConventionsEndToEndTest`, changed: unset, the check is skipped",
          "nonfunctional — `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest`, changed: a module with published fixtures"
        ],
        "risks": [
          "The nested and e2e builds need the network, and Maven Central answers some bursts with HTTP 429.",
          "An IDE import, a Gradle newer than 9.7.1, a consumer that builds with Maven and a multiplatform module are not tried.",
          "A reference that aggregates several modules, and a build that includes the library's own, were tried and have no test."
        ],
        "source": "plan.md §9, §9.5, §10",
        "link": "plan.md#9-test-plan"
      },
      "options": [
        {
          "id": "three-kinds-of-proof",
          "name": "In-memory tests, nested builds and a consumer's own build",
          "verdict": "accepted",
          "summary": "In-memory modules show the rules and the wiring, nested builds the real files and variants, and another build compiles and runs its tests against the published test fixtures.",
          "link": "plan.md#9-test-plan",
          "source": "plan.md §9"
        },
        {
          "id": "in-memory-tests-alone",
          "name": "In-memory tests alone",
          "verdict": "declined",
          "why": "They resolve nothing, so they show neither a class path of the test fixtures nor what a consumer gets.",
          "link": "plan.md#9-test-plan",
          "source": "plan.md §9",
          "summary": "Every case runs on modules made in memory."
        },
        {
          "id": "nested-builds-alone",
          "name": "Nested builds alone",
          "verdict": "declined",
          "why": "Each case costs a Gradle build, and the orders of the plugins, the texts and the files that cannot be read are too many cases for that.",
          "link": "plan.md#9-test-plan",
          "source": "plan.md §9",
          "summary": "Every case runs as a Gradle build on real files."
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Tests in memory were written for the rules of the setting, the scan and the wiring of the checks, with fourteen cases more than the first plan lists.",
            "state": "amended"
          },
          {
            "text": "Nested builds were made to run the setting and the checks on real files, in libraries and Gradle plugin modules, and the setting under the configuration cache and isolated projects as well. They have three cases more than the first plan lists, and one holds that the checks read neither the module's own jar with the fixtures nor a file of no module.",
            "state": "amended"
          },
          {
            "text": "The tests of another build compiled and ran against published test fixtures, also under another artifact id. That build did not find the ones a library keeps out, and failed on the library's coordinates and `test-fixtures`.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "`TestFixturesPublicationComponentTest` has two cases the first plan does not list: coordinates stated in an `afterEvaluate`, and other coordinates while the fixtures are kept out or the setting is unset.",
            "why": "Each covers something the design says that no listed case would notice if it broke.",
            "when": "Published on purpose",
            "ref": "b101adb",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`VersionCatalogModuleComponentTest` has one case the first plan does not list: which reason a catalog with Kotlin gives while the setting is unset.",
            "why": "It covers something the design says that no listed case would notice if it broke.",
            "when": "The check",
            "ref": "b101adb",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`VersionCatalogModuleComponentTest` has one case more: a catalog with Kotlin and test fixtures whose setting is `PUBLISHED` publishes its TOML file alone, and no check builds the jar of the fixtures.",
            "why": "The listed case keeps the fixtures out, and then they are not read in any kind of module.",
            "when": "Quality Review 1 · Resolution",
            "ref": "78cd8bb",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`TestFixturesPublicationIntegrationTest` has three cases more: another module of the build compiles its tests against fixtures that are kept out, and against ones published under another artifact id, and the line at info level stands only for a module that publishes its fixtures on purpose.",
            "why": "Both values leave the use inside the build as it is, and nothing would have failed had that broken or the line gone missing.",
            "when": "Quality Review 1 · Resolution",
            "ref": "78cd8bb",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`TestFixturesPublicationComponentTest` has four cases more: a value set after something has read the artifacts is refused; a module whose artifacts are read before the plugin's turn goes on, or fails where it keeps its fixtures out; an explicit API mode chosen before the plugin came stands where the fixtures are not published on purpose; and a compile task made before the setting is given follows the module's mode too.",
            "why": "They hold what the fixes changed in the setting and in the explicit API mode.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`TestFixturesScanDeterministicTest` has one case more: a capability that names the published module is none of test fixtures, whatever the module is called.",
            "why": "It holds what the fixes changed in the check.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`TestFixturesChecksIntegrationTest` holds the fixtures' part of each report whole, with Gradle's test kit and a plain jar above the Java floor among the fixtures' dependencies.",
            "why": "It shows that the checks read neither the module's own jar with the fixtures nor a file of no module.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "In `TestFixturesEndToEndTest`, a build that asks for fixtures that are kept out must fail on the library's coordinates and `test-fixtures`.",
            "why": "Gradle prints no name of a capability, so the first form of the test proved too little.",
            "when": "Quality Review 1 · Resolution",
            "ref": "2df79a0",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`TestFixturesPublicationComponentTest` has five cases more: fixtures that a later action keeps out are refused where the artifacts were read before the plugin's turn; an explicit API mode chosen before the plugin came is replaced where the fixtures are published; fixtures that a later value keeps out after all compile in no explicit API mode; coordinates that differ in the group alone count as other coordinates; and Gradle refuses other coordinates where the artifacts were read before.",
            "why": "Only trials had shown them.",
            "when": "Quality Review 2 · Correction",
            "ref": "572e271",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "In `TestFixturesPublicationComponentTest`, two cases of a refusal hold the words Gradle refuses with.",
            "why": "They took any failure for the right one.",
            "when": "Quality Review 2 · Correction",
            "ref": "572e271",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "documents",
      "group": "Documents",
      "name": "The README, the KDoc and the changelog",
      "system": "publishing-plugin",
      "where": "`README.md`, `ChecksSettings.kt`, `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "No document of the framework says what happens to a module's test fixtures. The README lists the publishing plugin's settings and what each of the six checks holds a module to, and speaks of no fixtures: neither that they are published while nothing is set, nor how a library keeps them out. The KDoc of the checks' settings names the same six. The changelog has nothing under [Unreleased].",
        "evidence": [
          "`README.md:355-372` — the publishing plugin's settings",
          "`README.md:496-529` — the published-output checks, what each holds and when it runs",
          "`README.md:162` — the six checks, as part of the framework's surface",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt:16-22` — the checks, as the settings' KDoc lists them",
          "`CHANGELOG.md:9` — [Unreleased], empty"
        ],
        "source": "#69",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README says what the two values and the check do, with a sample of each value.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "`README.md`, each place given by its line at the baseline:",
              "hash": "85e547cfc282"
            }
          },
          {
            "text": "The KDoc says what each new declaration promises.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "The README says what the two values do, with the samples; the KDoc says what each declaration promises; the CHANGELOG names both additions; `CONTRIBUTING.md` says that the marker now reaches a library's script; and the framework's design, which lists the blocks and the checks, takes a dated note for each.",
              "hash": "dc707598bdf7"
            }
          },
          {
            "text": "The CHANGELOG names the setting and the check.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "`README.md`, each place given by its line at the baseline:",
              "hash": "85e547cfc282"
            }
          },
          {
            "text": "`CONTRIBUTING.md` says that the marker also stands on what a library's script may use before its shape is proven.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "`README.md`, each place given by its line at the baseline:",
              "hash": "85e547cfc282"
            }
          },
          {
            "text": "The framework's design keeps its text and gets three dated notes.",
            "ref": "plan.md#82-the-landed-documents",
            "excerpt": {
              "ref": "plan.md#82-the-landed-documents",
              "heading": "8.2 The landed documents",
              "paragraph": "The roadmap, `../65-roadmap-after-1-0-0/architecture.md`, is not amended: none of its passages on test fixtures becomes untrue. Lines 156, 170, 236, 237, 252, 458 and 682 give the state at its baseline; 349 and 1017 name the unit; 738 and 951 say what later work waits for; 883 already says \"a seventh published-output check\", with the tiers of 5.9; and 929-931 weighs an option.",
              "hash": "787bfff1e452"
            }
          }
        ],
        "defense": "The README names every block, setting and check with their numbers, and is where a script's author looks for a sample. A test builds each of its Kotlin samples, so what it shows works. The marker reached no library's script until now, so the README and `CONTRIBUTING.md` say where one meets it. The framework's design stays the record of what was planned for `1.0.0`, and the notes beside it say what holds from which version.",
        "steps": [
          {
            "id": "prose-readme",
            "what": "Explain the two values with their samples, a script's opt-outs, the check, and what the other checks then read.",
            "files": [
              "README.md"
            ],
            "check": "`ReadmeSnippetsEndToEndTest` builds the three new samples",
            "link": "plan.md#81-the-documents-that-move"
          },
          {
            "id": "prose-kdoc",
            "what": "Name the new check and what the others read of published fixtures in the KDoc of the checks' settings.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt"
            ],
            "check": "`dokkaGeneratePublicationHtml` passes",
            "link": "plan.md#618-mcheckssettingskt-changed-kdoc-alone"
          },
          {
            "id": "prose-root",
            "what": "Name the setting and the check under Added, and say where else the marker stands.",
            "files": [
              "CHANGELOG.md",
              "CONTRIBUTING.md"
            ],
            "check": "`ReleaseDocumentsGatingTest` passes",
            "link": "plan.md#81-the-documents-that-move"
          },
          {
            "id": "prose-landed",
            "what": "Put three dated notes into the framework's design: the fifth block, the check, and the experimental value.",
            "files": [
              "docs/plans/1-jvm-build-framework/architecture.md"
            ],
            "check": "each note says what is built and links the record of it",
            "link": "plan.md#82-the-landed-documents"
          }
        ],
        "tests": [
          "e2e — `ReadmeSnippetsEndToEndTest`, unchanged: it builds the README's three new samples",
          "gating — `ReleaseDocumentsGatingTest` of `build-logic`, unchanged: the README and the changelog are at the version"
        ],
        "risks": [
          "From the merge until the release that holds the setting, the README describes what Maven Central does not serve yet."
        ],
        "source": "plan.md §8 to §8.2; consequences.md §2",
        "link": "plan.md#81-the-documents-that-move"
      },
      "options": [
        {
          "id": "documents-and-dated-notes",
          "name": "README, KDoc, CHANGELOG and CONTRIBUTING, with dated notes in the framework's design",
          "verdict": "accepted",
          "summary": "Every document that names the blocks, the settings or the checks says what now holds, and the design keeps what was designed for 1.0.0 beside a dated note.",
          "link": "plan.md#81-the-documents-that-move",
          "source": "plan.md §8.1"
        },
        {
          "id": "kdoc-and-changelog-alone",
          "name": "KDoc and CHANGELOG alone",
          "verdict": "declined",
          "why": "The README names every block, setting and check with their numbers, which would then be wrong.",
          "link": "plan.md#81-the-documents-that-move",
          "source": "plan.md §8.1",
          "summary": "The README would stay as it is."
        },
        {
          "id": "design-rewritten",
          "name": "The framework's design rewritten in place",
          "verdict": "declined",
          "why": "The design records what was designed for 1.0.0, which a rewrite would lose and a dated note keeps.",
          "link": "plan.md#82-the-landed-documents",
          "source": "plan.md §8.2",
          "summary": "The passages on the blocks and the checks would say what holds now."
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The README was made to describe the new block, its two values and the check, with samples whose Kotlin a test compiles. It also says when the setting is final, how a script keeps an explicit API mode of its own, which two uses Gradle refuses, and which files the other checks pass over.",
            "state": "amended"
          },
          {
            "text": "The KDoc was written on the opt-in marker, the block with its property, the two values, the task of the new check and the checks' settings, and the API reference has pages for the new setting. The KDoc inside the plugin also names two limits: a mode that was read early, and a module that the check knows by its published name alone.",
            "state": "amended"
          },
          {
            "text": "The two additions, the setting and the check, were put into the CHANGELOG, where they stand in the section of `1.2.0`.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` was made to say that a library's script may now meet the experimental marker.",
            "state": "as-planned"
          },
          {
            "text": "Three dated notes were put into the framework's design. They name `1.2.0` as the first version with the setting.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The README says more than the first plan asked for: when the setting is final, when an explicit API mode of the script's own wins, the two limits of fixtures published under other coordinates, and that the checks pass over a file of no module.",
            "why": "The design changed after Quality Review 1, and the first plan did not name what Gradle refuses.",
            "when": "Quality Review 1 · Resolution",
            "ref": "5a0a524",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The KDoc of the explicit API mode's wiring and of the check's scan names a limit each.",
            "why": "A build or a check fails there, and nothing said so.",
            "when": "Quality Review 2 · Correction",
            "ref": "572e271",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "version",
      "group": "Release",
      "name": "The framework line's next version",
      "system": "publishing-plugin",
      "where": "`gradle.properties` and `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The libraries can use the settings only from a release, and no version holds them yet. New settings and a new check name are additions to the framework's surface. The framework line stands at `1.1.0`, which holds #78 and #68 and is not released; the latest release is `1.0.1`. Whether this issue goes into `1.1.0` or into the version after it is not settled.",
        "evidence": [
          "`gradle.properties:6` — the framework line at `1.1.0`",
          "`CHANGELOG.md:11-34` — what `1.1.0` adds so far",
          "no tag `1.1.0` on GitHub, read on 2026-12-28",
          "`README.md:167-168` — a release that adds to the surface is a feature release",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:1028` — WebTools' multiplatform move needs `build-publishing` from this release"
        ],
        "source": "the roadmap §10.2",
        "link": "../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies"
      },
      "options": [
        {
          "id": "feature-release",
          "name": "A feature release of the framework line",
          "verdict": "accepted",
          "summary": "New settings and a new check name make it one.",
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
              "paragraph": "A feature release (R-150 (Versioning)): a setting and a check are added, and nothing a library publishes today changes. It is `1.2.0`: `1.1.0` was released on 2026-12-29 from `main` at `52c27b7`, without this work. The places that name it:",
              "hash": "2bcf43dcd5ab"
            }
          },
          {
            "text": "It is part of `1.1.0` while that is unreleased when it lands.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "A feature release (R-150 (Versioning)): a setting and a check are added, and nothing a library publishes today changes. It is `1.2.0`: `1.1.0` was released on 2026-12-29 from `main` at `52c27b7`, without this work. The places that name it:",
              "hash": "2bcf43dcd5ab"
            }
          },
          {
            "text": "It takes `1.2.0` where `1.1.0` is released first.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "A feature release (R-150 (Versioning)): a setting and a check are added, and nothing a library publishes today changes. It is `1.2.0`: `1.1.0` was released on 2026-12-29 from `main` at `52c27b7`, without this work. The places that name it:",
              "hash": "2bcf43dcd5ab"
            }
          }
        ],
        "defense": "A setting and a check are added, and nothing a library publishes today changes, which makes it a feature. `1.1.0` is set and not released, and the step from `1.0.1` that a feature calls for is already in it, so nothing moves while that holds. The change publishes nothing itself: the release is a step of its own.",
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
          "KotlinBottools#17 and WebTools' multiplatform move wait for the release, not for the merge."
        ],
        "source": "plan.md §8.3; consequences.md §1, §7",
        "link": "plan.md#83-the-version"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The change was given a feature version of the framework line.",
            "state": "as-planned"
          },
          {
            "text": "The two entries were put under `1.1.0` on 2026-12-28. `1.1.0` was released on 2026-12-29 without this change, so they left its section again.",
            "state": "amended"
          },
          {
            "text": "The framework line was moved to `1.2.0`: in `gradle.properties`, in the README's coordinate of the catalog, with a section of its own in the CHANGELOG, and in the three dated notes of the framework's design. It was released on 2026-12-29.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The version is `1.2.0`, and not `1.1.0`.",
            "why": "`1.1.0` was released without this work.",
            "when": "Quality Review 1 · Resolution",
            "ref": "562e0ad",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "multiplatform-fixtures",
      "group": "Left for later",
      "name": "The fixtures of a multiplatform module",
      "system": "publishing-plugin",
      "where": "the multiplatform library plugin, #15, and WebTools' `webtools-http`",
      "gap": {
        "kind": "missing",
        "summary": "The one library that publishes test fixtures does so from a multiplatform module, and the publishing plugin refuses such a module. Its kind comes with the multiplatform library plugin, #15. So `webtools-http` cannot leave its own conventions with this issue alone: WebTools' second move needs a release of this issue and one of #15.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:22-23` — a multiplatform module is refused",
          "WebTools `webtools-http/build.gradle.kts:19-21` at `7a580e4` — a multiplatform module",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:738-739` — what WebTools' second move needs first",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:1028` — both needs, each met by a release"
        ],
        "source": "the roadmap §7.3",
        "link": "../65-roadmap-after-1-0-0/architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15"
      },
      "options": [
        {
          "id": "with-the-second-move",
          "name": "`webtools-http` moved in WebTools' second move, after this issue and #15",
          "verdict": "accepted",
          "summary": "The move is a unit of the roadmap of its own and waits for a release of both.",
          "source": "the roadmap §10.1",
          "link": "../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The test fixtures of a multiplatform module stay with the multiplatform library plugin's own issue, #15.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A multiplatform module's fixtures, which are [#15][i15]'s. · Applying `java-test-fixtures`, which a module does itself. · A sources variant for the fixtures of a Gradle plugin module. It has none today. · The binary-compatibility dump and `apiCheck` for published fixtures. · A separate switch for the fixtures in a check. · Fixtures of the modules an umbrella folds in. · The open defects of the other checks: an earlier report left in place ([#87][i87]), a setting from a value source that leaves a check out of `check` ([#91][i91]), texts that say library ([#92][i92]), two jars of one name …",
              "hash": "6206bcc08639"
            }
          }
        ],
        "defense": "The publishing plugin refuses a multiplatform module until #15. The names of the setting and of the check say nothing of the JVM, so #15 can take both as they are. It has to add the variants of a multiplatform module, their explicit API mode and their class paths.",
        "steps": [],
        "tests": [],
        "risks": [
          "That what a multiplatform module needs can be added without changing the names is assumed until the design of #15. `PUBLISHED` may change in a minor release; what `KEPT_OUT` means holds."
        ],
        "source": "plan.md §3, §4, §12; consequences.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The test fixtures of a multiplatform module were left to #15, which is open. The publishing plugin still refuses such a module, and the names of the setting and of the check say nothing of the JVM, so #15 can take both. No multiplatform module was tried.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "What each of the roadmap's later units takes from here is in `plan.md` section 12. What this change means for them besides:",
              "hash": "47ff7a8a2913"
            }
          }
        ]
      }
    },
    {
      "id": "kotlinbottools-skip",
      "group": "Left for later",
      "name": "The skip and the check KotlinBottools holds itself",
      "system": "publishing-plugin",
      "where": "KotlinBottools' `build-logic`",
      "gap": {
        "kind": "debt",
        "summary": "KotlinBottools goes on carrying its skip, its check and their tests until a release of the framework holds the setting. A library uses only what is published, so this issue changes nothing there. Its issue for published fixtures, KotlinBottools#17, replaces all of them with the framework's setting.",
        "evidence": [
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:682` — what stays with KotlinBottools until this issue lands",
          "KotlinBottools `docs/plans/89-library-on-the-framework/consequences.md:140-144` at `265db47` — what replaces the skip and its check",
          "KotlinBottools#17 — the replacement, in its scope"
        ],
        "source": "the roadmap §7.2",
        "link": "../65-roadmap-after-1-0-0/architecture.md#72-kotlinbottools-first-and-now"
      },
      "options": [
        {
          "id": "in-its-own-issue",
          "name": "Kept until a release holds the setting, then replaced in an issue of KotlinBottools' own",
          "verdict": "accepted",
          "summary": "The skip, the check and their tests stay with the library after its first move, until this issue covers them.",
          "source": "the roadmap §7.2",
          "link": "../65-roadmap-after-1-0-0/architecture.md#72-kotlinbottools-first-and-now"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "KotlinBottools keeps its own skip and check until its own issue takes the setting.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A multiplatform module's fixtures, which are [#15][i15]'s. · Applying `java-test-fixtures`, which a module does itself. · A sources variant for the fixtures of a Gradle plugin module. It has none today. · The binary-compatibility dump and `apiCheck` for published fixtures. · A separate switch for the fixtures in a check. · Fixtures of the modules an umbrella folds in. · The open defects of the other checks: an earlier report left in place ([#87][i87]), a setting from a value source that leaves a check out of `check` ([#91][i91]), texts that say library ([#92][i92]), two jars of one name …",
              "hash": "6206bcc08639"
            }
          }
        ],
        "defense": "A library uses only what is released, so nothing can change there with this work. The names of the setting and of the check differ from KotlinBottools' own, so the two checks can stand side by side in one module until its own goes.",
        "steps": [],
        "tests": [],
        "risks": [
          "That library's fixtures name no visibility and need KDoc on each public declaration before the setting can publish them."
        ],
        "source": "plan.md §2.4, §4; consequences.md §3",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Nothing was changed in KotlinBottools by this work. Its convention still holds the skip and `verifyNoPublishedTestFixtures`, which are left to KotlinBottools#17. That issue is open. `1.2.0`, released on 2026-12-29, is the first release that holds the setting, so it can be taken from there.",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "No module takes the setting with this change, and none has to: unset, a module publishes what it publishes today. Two of the organization's libraries hold by hand what the setting does (the roadmap, section 2.5). Each takes it in work of its own, once a release holds it.",
              "hash": "3a1dcd00556b"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "A library or a Gradle plugin module can say what its publication does with its test fixtures: leave them out, or publish them on purpose, in the reference and held by the checks. A module that says nothing publishes the same files as before. The change itself publishes nothing: it reaches a build with `1.2.0`, a release of its own, made on 2026-12-29. KotlinBottools and WebTools, which hold this by hand, each take it in work of their own.",
    "release": {
      "bump": "feat",
      "rides": null,
      "note": "`1.1.0`, which this change was to be part of while it was unreleased, was released on 2026-12-29 without it. `1.2.0` was released the same day with it. The markers' version does not move.",
      "version": "1.2.0"
    },
    "none": null,
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:build-publishing`",
        "kind": "artifact",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "Two public types more, `TestFixturesSettings` and `TestFixturesPublication`, and a seventh published-output check. Nothing is removed or renamed, and the POM gains no dependency. The API dump leaves the experimental value out.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`io.github.spartanlaboratories:build-base`",
        "kind": "artifact",
        "system": "base-plugin",
        "effect": "additive",
        "summary": "Its public API stays. The KDoc of `ExperimentalSpartanBuildApi` and the message a compiler shows for it change, since a library's script can now meet the marker.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-jvm-library`, `build-catalog` and `markers-core`",
        "kind": "artifact",
        "system": null,
        "effect": "none",
        "summary": "The JVM library plugin does not change, and the catalog names the three plugins at the release's version, as in every release. `markers-core` has a version line of its own, which does not move.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A module that does not set it",
        "kind": "consumer",
        "system": "publishing-plugin",
        "effect": "none",
        "summary": "It publishes the same files. A library or a Gradle plugin module has one task more, which is skipped, and with `java-test-fixtures` one configuration more, which the `dependencies` report lists and resolves. A version catalog changes in nothing.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A module that keeps its test fixtures out",
        "kind": "consumer",
        "system": "publishing-plugin",
        "effect": "additive",
        "compat": "notable",
        "summary": "It publishes no variant and no jar of them, and its POM does not name their libraries. Where an earlier release of the library had them, that is a breaking change of the library for whoever uses them. Where something reads the artifacts of its publication before the plugin's turn, the build fails with Gradle's refusal. The check fails one whose project is called `…-test-fixtures`, that is published under another name and whose script declares the project's name as a capability itself.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A module that publishes its test fixtures on purpose",
        "kind": "consumer",
        "system": "published-output-checks",
        "effect": "additive",
        "compat": "notable",
        "summary": "Its reference holds the fixtures' pages. Its `check` builds and reads more, and fails on a fixture without KDoc or a visibility modifier, on one above a floor, and on a library they bring that is above a floor or a logging backend. Where its coordinates are not its project's group and name, Gradle refuses a consumer that uses the fixtures of two modules whose projects share both, and any use of the fixtures while the module is still being configured. An explicit API mode that a script chose for the fixtures can give way to the module's own. A script that says `PUBLISHED` only after something has read the explicit API mode of the fixtures' compile task fails.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "KotlinBottools and WebTools",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Each can give up what it holds by hand, from `1.2.0` on, which holds the setting and was released on 2026-12-29: KotlinBottools' `bottools-core` with KotlinBottools#17, and `webtools-http` with WebTools#129, which needs #15 released as well.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "#15, #17, #18, #21, #67, #70 and #79, later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The multiplatform plugin (#15) says how such a module gets its fixtures' variants, under the same setting and the same check. A Gradle that renames a variant, or words one of three refusals anew, fails the tests here when #70 moves it. Sharing the setting between modules (#21) works for keeping fixtures out, not for publishing them, and the shared value has to reach a module while its `afterEvaluate` actions still run. The others have nothing to do for it.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Whoever runs this repository's nested-build tests",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "The integration set of `build-publishing` runs two classes more, and the e2e set one class and three samples of the README more. The nonfunctional set has a module with published fixtures in its builds. How long a first run takes is not measured again.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "A module that sets nothing",
        "need": "none",
        "system": "publishing-plugin",
        "summary": "Nothing to set and nothing to change.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A module with test fixtures and strict dependency locking",
        "need": "required",
        "system": "published-output-checks",
        "summary": "It needs lock state for `kotlinFloorTestFixturesClasspath`, also while the setting is unset.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "A library that keeps its test fixtures out by hand",
        "need": "optional",
        "system": "publishing-plugin",
        "summary": "It sets `KEPT_OUT` and removes its own skip and check. A convention that several modules share can set it for all of them, those without fixtures included.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A library that publishes its test fixtures on purpose",
        "need": "optional",
        "system": "publishing-plugin",
        "summary": "The script of the module that has them sets `PUBLISHED` and opts in. Each public declaration of the fixtures then needs KDoc and a visibility modifier, unless the script turns the two off.",
        "link": "plan.md#53-published-on-purpose"
      },
      {
        "who": "A library whose published test fixtures bring a logging backend",
        "need": "optional",
        "system": "published-output-checks",
        "summary": "It declares the backend in `testFixturesCompileOnly`, so that the consumer's tests bring one, or keeps what needs it out of what is published. Neither library's fixtures bring one today.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`spartanBuild.testFixtures`, the block `TestFixturesSettings`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "publishing-plugin",
        "summary": "The fifth block of the publishing plugin, with one property, `publication`. It has no default. The value is final once the script and its `afterEvaluate` actions have run, or once one of those actions has read what the module publishes.",
        "link": "plan.md#59-seams-and-tiers"
      },
      {
        "surface": "`TestFixturesPublication`, with the value `KEPT_OUT`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "publishing-plugin",
        "summary": "The enum of what a publication does with the module's test fixtures. A script cannot add a value.",
        "link": "plan.md#59-seams-and-tiers"
      },
      {
        "surface": "`TestFixturesPublication.PUBLISHED`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "publishing-plugin",
        "summary": "Behind `@ExperimentalSpartanBuildApi`. It may change in a minor release, and so may what follows from it alone: the reference, the explicit API mode, the added capability and what the checks do with published fixtures.",
        "link": "plan.md#59-seams-and-tiers"
      },
      {
        "surface": "The task name `verifyTestFixturesPublication`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "published-output-checks",
        "summary": "The seventh published-output check, under one name for both values. The report, the failure texts and the new configuration's name carry no promise.",
        "link": "plan.md#59-seams-and-tiers"
      }
    ],
    "conversion": [],
    "changes": [
      {
        "what": "The change goes out with `1.2.0`, and not with `1.1.0`.",
        "why": "`1.1.0` was released on 2026-12-29 without it.",
        "when": "Quality Review 1 · Resolution",
        "ref": "562e0ad"
      },
      {
        "what": "The setting is final later than planned: once the script and its `afterEvaluate` actions have run, or once one of them has read what the module publishes.",
        "why": "The compile task of the fixtures now asks for the setting, which may be before the script has set it.",
        "when": "Quality Review 1 · Resolution",
        "ref": "2df79a0",
        "entry": "api.0"
      },
      {
        "what": "Two limits of Gradle's own are named for published fixtures of a module whose coordinates are not the group and the name of its project.",
        "why": "Gradle refuses both cases, and the first plan did not say so.",
        "when": "Quality Review 1 · Resolution",
        "ref": "5a0a524",
        "entry": "downstream.5"
      },
      {
        "what": "A limit is named for a module that publishes its fixtures on purpose: its script says `PUBLISHED` before anything reads the explicit API mode of the fixtures' compile task.",
        "why": "The reading makes the mode final and Gradle then fails the build, which the plan did not say.",
        "when": "Quality Review 2 · Correction",
        "ref": "572e271",
        "entry": "downstream.5"
      },
      {
        "what": "A limit is named for a module that keeps its fixtures out: the check knows it by its published name alone.",
        "why": "The check can take the main variant of a module called `…-test-fixtures` for test fixtures, which the plan did not say.",
        "when": "Quality Review 2 · Correction",
        "ref": "572e271",
        "entry": "downstream.4"
      },
      {
        "entry": "downstream.4",
        "what": "A limit is named for a module that keeps its fixtures out: where something reads the artifacts of its publication before the plugin's turn, the build fails.",
        "why": "Gradle takes no change of a publication after that, which the first plan did not say.",
        "when": "Quality Review 1 · Resolution",
        "ref": "5309f19",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "downstream.5",
        "what": "An explicit API mode that a script chose for the fixtures can give way to the module's own, only where the module publishes its fixtures on purpose.",
        "why": "The plugin now writes the mode in such a module alone, and it cannot tell a mode that a script chose earlier from the Kotlin plugin's own value.",
        "when": "Quality Review 1 · Resolution",
        "ref": "5309f19",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "downstream.7",
        "what": "Two more things are recorded for later units. A value that modules share has to reach a module while its `afterEvaluate` actions still run (#21), and a Gradle that words one of three refusals anew fails the tests here (#70).",
        "why": "The setting is final after those actions, and the tests now hold the words of Gradle's refusals.",
        "when": "Document",
        "ref": "7745306",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "entry": "downstream.8",
        "what": "The plan expected the integration set of `build-publishing` and the e2e set to take longer. The runs do not show it for the first, which took 4 min 12 s against 4 min 8 s before. The e2e and nonfunctional sets together took 9 min 23 s, against 6 min 9 s in #68's record, which was run with two workers at most.",
        "why": "Each time is a single run with most of the downloads in place. How long a first run takes was not measured.",
        "when": "Document",
        "ref": "final-implementation.md#verification",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "source": "consequences.md §1 to §4, §7, §8; final-implementation.md; plan.md §5.2, §5.3, §5.5, §5.9, §8.3",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "52c27b7",
        "merge": "d630027",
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
            "lines": 28,
            "classes": 5,
            "members": 13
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
          "changed": true,
          "before": {
            "lines": 63,
            "classes": 10,
            "members": 33
          },
          "after": {
            "lines": 74,
            "classes": 12,
            "members": 38
          },
          "classes": {
            "added": [
              "TestFixturesPublication",
              "TestFixturesSettings"
            ],
            "removed": []
          },
          "members": {
            "added": 5,
            "removed": []
          },
          "addedKinds": {
            "final": 1,
            "abstract": 1
          },
          "seams": [
            {
              "name": "TestFixturesSettings",
              "kind": "abstract",
              "members": 1,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            }
          ]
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
    "updated": "2026-12-29T03:08:21Z",
    "added": [
      {
        "class": "TestFixturesPublicationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/TestFixturesPublicationComponentTest.kt",
        "tests": 27,
        "stage": "publish",
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "keep-out-setting",
          "publish-setting",
          "fixtures-tests"
        ]
      },
      {
        "class": "TestFixturesScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/TestFixturesScanDeterministicTest.kt",
        "tests": 9,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "TestFixturesScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/TestFixturesScanComponentTest.kt",
        "tests": 3,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "VerifyTestFixturesPublicationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyTestFixturesPublicationComponentTest.kt",
        "tests": 8,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "TestFixturesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestFixturesGatingTest.kt",
        "tests": 2,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "TestFixturesChecksComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/TestFixturesChecksComponentTest.kt",
        "tests": 7,
        "stage": "checks-on-fixtures",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "checks-on-published-fixtures"
        ]
      },
      {
        "class": "TestFixturesPublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/TestFixturesPublicationIntegrationTest.kt",
        "tests": 14,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "TestFixturesChecksIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/TestFixturesChecksIntegrationTest.kt",
        "tests": 7,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "TestFixturesEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/TestFixturesEndToEndTest.kt",
        "tests": 4,
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      }
    ],
    "amended": [
      {
        "class": "BuildScriptIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt",
        "tests": 4,
        "stage": "setting",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "publish-setting"
        ]
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "stage": "setting",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "keep-out-setting"
        ]
      },
      {
        "class": "PluginAppliesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
        "tests": 4,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "keep-out-setting",
          "fixtures-check"
        ]
      },
      {
        "class": "ChecksNamesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/ChecksNamesGatingTest.kt",
        "tests": 2,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "ChecksRegistrationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
        "tests": 22,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "VersionCatalogModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VersionCatalogModuleComponentTest.kt",
        "tests": 13,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "GradlePluginModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/GradlePluginModuleComponentTest.kt",
        "tests": 16,
        "stage": "publication-check",
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-check"
        ]
      },
      {
        "class": "JavaFloorScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt",
        "tests": 7,
        "stage": "checks-on-fixtures",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "checks-on-published-fixtures"
        ]
      },
      {
        "class": "VerifyJavaFloorComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyJavaFloorComponentTest.kt",
        "tests": 13,
        "stage": "checks-on-fixtures",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "checks-on-published-fixtures"
        ]
      },
      {
        "class": "VerifyKotlinFloorComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyKotlinFloorComponentTest.kt",
        "tests": 17,
        "stage": "checks-on-fixtures",
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "checks-on-published-fixtures"
        ]
      },
      {
        "class": "VerifyNoLoggingBackendComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyNoLoggingBackendComponentTest.kt",
        "tests": 12,
        "stage": "checks-on-fixtures",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "checks-on-published-fixtures"
        ]
      },
      {
        "class": "ChecksWiringIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
        "tests": 6,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "SettingsBlocksIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
        "tests": 2,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "ConfigurationCacheReuseIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
        "tests": 4,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
        "tests": 10,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "GradlePluginPublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
        "tests": 4,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "VersionCatalogPublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt",
        "tests": 6,
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "LibraryConventionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/LibraryConventionsEndToEndTest.kt",
        "tests": 15,
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      },
      {
        "class": "ConfigurationCacheAndIsolatedProjectsNonFunctionalTest",
        "module": "acceptance-tests",
        "testSet": "nonfunctional",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt",
        "tests": 5,
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-29T03:08:21Z"
        },
        "rows": [
          "fixtures-tests"
        ]
      }
    ],
    "relevant": [],
    "other": {
      "byModule": {
        "build-catalog": {
          "gating": 5
        },
        "build-jvm-library": {
          "gating": 5,
          "component": 6,
          "integration": 5,
          "deterministic": 3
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
      "name": "The release of `1.2.0`, which holds the setting",
      "note": "Done: `1.2.0` was released on 2026-12-29, as a step of its own, so KotlinBottools#17 and WebTools#129 no longer wait for it; WebTools#129 still needs #15 released. This repository's settings are still to move to it (consequences.md §7)."
    },
    {
      "name": "`PUBLISHED` out of Experimental",
      "note": "In a release after a consumer has built against fixtures published with the setting (consequences.md §7)."
    },
    {
      "name": "The binary-compatibility dump of published test fixtures",
      "note": "When a consumer needs one. Until then `apiCheck` does not see a change in them (consequences.md §7, §8)."
    },
    {
      "name": "What two libraries hold by hand",
      "note": "KotlinBottools' skip and check with KotlinBottools#17, and the variants of `webtools-http` with WebTools#129, after #15 (consequences.md §3, §7)."
    },
    {
      "issue": 98,
      "title": "`verifyJavaFloor` and `verifyNoLoggingBackend` fail a Gradle plugin module over files no consumer gets, such as `gradleTestKit()`",
      "note": "The two checks read files of no module on a module's own runtime class path. What they read of published test fixtures leaves such files out already (consequences.md §5, §7)."
    }
  ],
  "documents": [
    {
      "label": "The roadmap's units, in order",
      "path": "../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is the unit `test-fixtures`; it comes after KotlinBottools' move, which has landed"
    },
    {
      "label": "What the libraries' builds hold that the framework does not",
      "path": "../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not",
      "note": "the two builds that handle test fixtures by hand, file by file"
    },
    {
      "label": "KotlinBottools: what stays its own after the move",
      "path": "../65-roadmap-after-1-0-0/architecture.md#72-kotlinbottools-first-and-now",
      "note": "the skip, the check and their tests, until this issue"
    },
    {
      "label": "WebTools: its multiplatform modules",
      "path": "../65-roadmap-after-1-0-0/architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15",
      "note": "why `webtools-http` needs the published half"
    },
    {
      "label": "The surface and its stability",
      "path": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability",
      "note": "keeping fixtures out is Stable Core, publishing them is Experimental, and unset nothing changes"
    },
    {
      "label": "The alternatives the roadmap weighed",
      "path": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered",
      "note": "fixtures kept out only, declined"
    },
    {
      "label": "What the Kotlin floor leaves to this issue",
      "path": "../68-kotlin-consumer-floor/consequences.md",
      "note": "whether the classes of published fixtures are held to the floor"
    },
    {
      "label": "The first plan of this issue",
      "path": "superseded/plan-2026-12-29.md",
      "note": "what the verdicts were written from; `plan.md` is its revision after Quality Review 1"
    },
    {
      "label": "The release of `1.1.0`",
      "path": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases/tag/1.1.0",
      "note": "released on 2026-12-29 without this change, which therefore takes `1.2.0`"
    },
    {
      "label": "The release of `1.2.0`",
      "path": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases/tag/1.2.0",
      "note": "released on 2026-12-29, the first release that holds the setting"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "An implementation stage's report of 2026-12-28 21:08:41 UTC is reworded in the report that closed setting: The sentence read as if the whole block needed the opt-in; the value PUBLISHED alone does. The passage now reads \"The block spartanBuild.testFixtures with its setting publication is in place, with its KDoc. The value PUBLISHED alone is behind the experimental opt-in, whose message now says that a change may come in a minor release.\"",
        "when": "2026-12-28",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-28T21:08:41Z",
          "from": "sha256:d011d524d9c7",
          "to": "sha256:fe5d70d08040"
        }
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "publishing-plugin": "../../dashboards/publishing-plugin/index.html",
      "published-output-checks": "../../dashboards/published-output-checks/index.html",
      "base-plugin": "../../dashboards/base-plugin/index.html"
    }
  },
  "issueBoards": {
    "65": "../65-roadmap-after-1-0-0/dashboard.html",
    "68": "../68-kotlin-consumer-floor/dashboard.html",
    "78": "../78-plugin-and-catalog-modules/dashboard.html",
    "79": "../79-self-publication/dashboard.html"
  }
}
);
