/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 78,
  "slug": "78-plugin-and-catalog-modules",
  "folder": "docs/plans/78-plugin-and-catalog-modules",
  "kind": "issue",
  "title": "Plugin and catalog modules",
  "issueTitle": "A Gradle plugin module and a version catalog in the publishing plugin",
  "function": "The publishing plugin signs and publishes a Kotlin/JVM library, writes its POM and its API reference, and checks what goes out. It refuses every other kind of module. This repository publishes three Gradle plugin modules and a version catalog, so its own releases go out through `build-logic`'s convention, without those checks. This work teaches the plugin both kinds: a Gradle plugin module that has Kotlin, and a version catalog, also one that applies Kotlin for its tests. The POM of each plugin marker takes its name and description from the settings, unless the plugin's declaration states its own. Each check and the API reference apply by kind, and the release-metadata check gets a rule for a catalog: at a release version it fails when an entry names a `-SNAPSHOT` version, unless a new setting, for catalogs only, allows it. A library that publishes today sees no change, and no plugin id or task name is added. It is a unit of the roadmap after 1.0.0 (#65); #79, the framework's own modules on the plugin, waits for its release.",
  "status": "built",
  "sized": "2026-12-27T07:26:13Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-78-plugin-and-catalog-modules",
  "baseline": {
    "ref": "main",
    "sha": "e2f198c1e4cb5940e23ef3bd3553536debf6b497",
    "date": "2026-12-27"
  },
  "asBuilt": {
    "sha": "197ce0f22cb4a20ef0da094ea7947fc6f3bdcb0f",
    "merge": "197ce0f22cb4a20ef0da094ea7947fc6f3bdcb0f",
    "pr": 93,
    "date": "2026-12-27",
    "at": "2026-12-27T22:21:09Z",
    "commits": [
      {
        "sha": "7aa3ee9",
        "at": "2026-12-27T15:16:11Z",
        "step": "research"
      },
      {
        "sha": "447fd81",
        "at": "2026-12-27T15:26:43Z",
        "step": "research"
      },
      {
        "sha": "a0f9203",
        "at": "2026-12-27T15:27:15Z",
        "step": "research"
      },
      {
        "sha": "a3311f6",
        "at": "2026-12-27T15:31:48Z",
        "step": "research"
      },
      {
        "sha": "6996b11",
        "at": "2026-12-27T17:57:35Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "e2f198c",
        "merge": "197ce0f",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 114,
        "add": 32713,
        "del": 2741,
        "byKind": {
          "code": {
            "files": 21,
            "add": 803,
            "del": 225
          },
          "tests": {
            "files": 29,
            "add": 2904,
            "del": 90
          },
          "dump": {
            "files": 1,
            "add": 1,
            "del": 0
          },
          "build": {
            "files": 2,
            "add": 6,
            "del": 4
          },
          "documents": {
            "files": 12,
            "add": 3512,
            "del": 44
          },
          "boards": {
            "files": 49,
            "add": 25487,
            "del": 2378
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 58,
          "add": 28836,
          "del": 2382,
          "kinds": {
            "documents": 3353,
            "boards": 27865
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 18,
              "add": 25296,
              "del": 1028,
              "kinds": {
                "documents": 3353,
                "boards": 22971
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/78-plugin-and-catalog-modules/",
                  "files": 10,
                  "add": 21501,
                  "del": 0,
                  "kinds": {
                    "documents": 3341,
                    "boards": 18160
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/78-plugin-and-catalog-modules/research/",
                      "files": 4,
                      "add": 1235,
                      "del": 0,
                      "kinds": {
                        "documents": 1235
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 4,
                  "add": 3009,
                  "del": 912,
                  "kinds": {
                    "documents": 3,
                    "boards": 3918
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 3,
                      "add": 3006,
                      "del": 912,
                      "kinds": {
                        "boards": 3918
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/65-roadmap-after-1-0-0/",
                  "files": 1,
                  "add": 5,
                  "del": 4,
                  "kinds": {
                    "documents": 9
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 40,
              "add": 3540,
              "del": 1354,
              "kinds": {
                "boards": 4894
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/published-output-checks/",
                  "files": 4,
                  "add": 681,
                  "del": 235,
                  "kinds": {
                    "boards": 916
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/publishing-plugin/",
                  "files": 4,
                  "add": 633,
                  "del": 219,
                  "kinds": {
                    "boards": 852
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/acceptance-tests/",
                  "files": 4,
                  "add": 335,
                  "del": 115,
                  "kinds": {
                    "boards": 450
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/project-site/",
                  "files": 4,
                  "add": 315,
                  "del": 71,
                  "kinds": {
                    "boards": 386
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/base-plugin/",
                  "files": 4,
                  "add": 221,
                  "del": 95,
                  "kinds": {
                    "boards": 316
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/version-catalog/",
                  "files": 4,
                  "add": 187,
                  "del": 91,
                  "kinds": {
                    "boards": 278
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/jvm-library-plugin/",
                  "files": 4,
                  "add": 181,
                  "del": 85,
                  "kinds": {
                    "boards": 266
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-build/",
                  "files": 4,
                  "add": 177,
                  "del": 81,
                  "kinds": {
                    "boards": 258
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/continuous-integration/",
                  "files": 1,
                  "add": 121,
                  "del": 51,
                  "kinds": {
                    "boards": 172
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/markers/",
                  "files": 1,
                  "add": 121,
                  "del": 51,
                  "kinds": {
                    "boards": 172
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-harness/",
                  "files": 1,
                  "add": 121,
                  "del": 51,
                  "kinds": {
                    "boards": 172
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 47,
          "add": 3066,
          "del": 309,
          "kinds": {
            "code": 1028,
            "tests": 2338,
            "dump": 1,
            "build": 8
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 45,
              "add": 3060,
              "del": 306,
              "kinds": {
                "code": 1028,
                "tests": 2338
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 24,
                  "add": 2257,
                  "del": 81,
                  "kinds": {
                    "tests": 2338
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 22,
                      "add": 2255,
                      "del": 81,
                      "kinds": {
                        "tests": 2336
                      },
                      "system": null,
                      "systems": 2
                    },
                    {
                      "path": "build-publishing/src/test/resources/",
                      "files": 2,
                      "add": 2,
                      "del": 0,
                      "kinds": {
                        "tests": 2
                      },
                      "system": "publishing-plugin"
                    }
                  ]
                },
                {
                  "path": "build-publishing/src/main/",
                  "files": 21,
                  "add": 803,
                  "del": 225,
                  "kinds": {
                    "code": 1028
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/main/kotlin/",
                      "files": 21,
                      "add": 803,
                      "del": 225,
                      "kinds": {
                        "code": 1028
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
              "add": 1,
              "del": 0,
              "kinds": {
                "dump": 1
              },
              "system": "publishing-plugin"
            }
          ]
        },
        {
          "path": "acceptance-tests/",
          "files": 5,
          "add": 647,
          "del": 9,
          "kinds": {
            "tests": 656
          },
          "system": "acceptance-tests",
          "children": [
            {
              "path": "acceptance-tests/src/",
              "files": 5,
              "add": 647,
              "del": 9,
              "kinds": {
                "tests": 656
              },
              "system": "acceptance-tests",
              "children": [
                {
                  "path": "acceptance-tests/src/test/",
                  "files": 5,
                  "add": 647,
                  "del": 9,
                  "kinds": {
                    "tests": 656
                  },
                  "system": "acceptance-tests",
                  "children": [
                    {
                      "path": "acceptance-tests/src/test/kotlin/",
                      "files": 5,
                      "add": 647,
                      "del": 9,
                      "kinds": {
                        "tests": 656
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
          "path": "website/",
          "files": 1,
          "add": 1,
          "del": 1,
          "kinds": {
            "documents": 2
          },
          "system": "project-site"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/dashboard.html",
          "add": 9867,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/plan.js",
          "add": 4148,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/plan.json",
          "add": 4145,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/plan.md",
          "add": 1738,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/dashboard.html",
          "add": 1002,
          "del": 304,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/plan.js",
          "add": 1002,
          "del": 304,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/37-isolated-projects-root-library/plan.json",
          "add": 1002,
          "del": 304,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/index.html",
          "add": 401,
          "del": 143,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/index.html",
          "add": 377,
          "del": 135,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 284,
          "del": 130,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/research/catalog-version-forms.md",
          "add": 351,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/published-output-checks/content.json",
          "add": 263,
          "del": 79,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/GradlePluginModuleComponentTest.kt",
          "add": 316,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/research/marker-pom-defaults.md",
          "add": 312,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/acceptance-tests/index.html",
          "add": 228,
          "del": 83,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 261,
          "del": 38,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 260,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 260,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing-plugin/content.json",
          "add": 229,
          "del": 61,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/research/README.md",
          "add": 290,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/research/kotlin-dsl-module.md",
          "add": 282,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/project-site/index.html",
          "add": 218,
          "del": 61,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CatalogReaderDeterministicTest.kt",
          "add": 255,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VersionCatalogModuleComponentTest.kt",
          "add": 253,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/dashboards/base-plugin/index.html",
          "add": 171,
          "del": 73,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/consequences.md",
          "add": 228,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/version-catalog/index.html",
          "add": 154,
          "del": 71,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/jvm-library-plugin/index.html",
          "add": 151,
          "del": 68,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-build/index.html",
          "add": 149,
          "del": 66,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
          "add": 184,
          "del": 23,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/VersionCatalogReleaseEndToEndTest.kt",
          "add": 188,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "README.md",
          "add": 144,
          "del": 39,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt",
          "add": 175,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
          "add": 174,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/dashboards/continuous-integration/index.html",
          "add": 121,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/markers/index.html",
          "add": 121,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-harness/index.html",
          "add": 121,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 122,
          "del": 44,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt",
          "add": 162,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/GradlePluginReleaseEndToEndTest.kt",
          "add": 150,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableCatalogIntegrationTest.kt",
          "add": 143,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/plans/78-plugin-and-catalog-modules/final-implementation.md",
          "add": 140,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/PublishedModuleSample.kt",
          "add": 135,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "acceptance-tests"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
          "add": 78,
          "del": 55,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt",
          "add": 107,
          "del": 25,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/CatalogReader.kt",
          "add": 124,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/InMemoryLibraries.kt",
          "add": 105,
          "del": 11,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/dashboards/acceptance-tests/content.json",
          "add": 90,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyReleasableMetadataComponentTest.kt",
          "add": 112,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ModuleKindComponentTest.kt",
          "add": 109,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        }
      ],
      "rest": {
        "files": 64,
        "add": 1311,
        "del": 371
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
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-27T22:37:30Z",
    "updated": "2026-12-27T22:37:30Z",
    "detail": "Landed in PR #93.",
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
        "text": "Should a version catalog at a release version fail the release-metadata check when one of its entries names a -SNAPSHOT version?",
        "options": [
          "a: No. The check holds a catalog to its version and its tag only.",
          "b: Yes. Version and tag, and no -SNAPSHOT version in any entry.",
          "c: Yes, and strictPins is held against the catalog's entries as well."
        ],
        "answer": "b, with a setting added: it fails by default, and a new setting, for catalogs only, lets a consumer allow it. strictPins stays a rule for libraries.",
        "asked": "2026-12-27T07:29:43Z",
        "answered": "2026-12-27T14:47:07Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "kind",
        "name": "The kinds and the refusals",
        "state": "done",
        "rows": [
          "module-kinds",
          "kotlin-dsl-module",
          "other-forms",
          "kind-tests"
        ],
        "brief": "The plugin tells a library, a Gradle plugin and a version catalog apart, and refuses every other module with a message that says why",
        "kind": "work",
        "steps": [
          {
            "id": "kind-list",
            "name": "ModuleKind.kt",
            "state": "done",
            "finished": "2026-12-27T19:08:54Z"
          },
          {
            "id": "kind-refusals",
            "name": "SupportedModule.kt",
            "state": "done",
            "finished": "2026-12-27T19:08:54Z"
          },
          {
            "id": "kind-support",
            "name": "the tests' in-memory modules and stand-in plugins",
            "state": "done",
            "finished": "2026-12-27T19:08:54Z"
          },
          {
            "id": "kind-tests",
            "name": "the component and gating tests, and the two texts RootScriptsEndToEndTest holds",
            "state": "done",
            "finished": "2026-12-27T19:07:50Z"
          }
        ],
        "started": "2026-12-27T19:02:52Z",
        "finished": "2026-12-27T19:08:01Z",
        "report": "The publishing plugin tells a library, a Gradle plugin written in Kotlin and a version catalog apart by the plugins applied, in any order. Every other module is refused once its script has run, with one message that says why."
      },
      {
        "id": "publication",
        "name": "The publications and the markers' POMs",
        "state": "done",
        "rows": [
          "publication-form",
          "marker-poms",
          "kind-tests"
        ],
        "brief": "A Gradle plugin module and a version catalog get their publications, and every plugin marker a POM with a name and a description",
        "kind": "work",
        "steps": [
          {
            "id": "publication-form",
            "name": "the form of each kind",
            "state": "done",
            "finished": "2026-12-27T19:12:22Z"
          },
          {
            "id": "publication-markers",
            "name": "the defaults of a marker's POM",
            "state": "done",
            "finished": "2026-12-27T19:12:23Z"
          },
          {
            "id": "publication-tests",
            "name": "the component and gating tests of the publications and the POMs",
            "state": "done",
            "finished": "2026-12-27T19:11:45Z"
          }
        ],
        "started": "2026-12-27T19:08:01Z",
        "finished": "2026-12-27T19:11:47Z",
        "report": "A Gradle plugin module is published with its jar, its sources, its API reference and a marker for each declared plugin, and a version catalog with its TOML file alone, also when it has Kotlin. Each marker's POM takes its name and its description from the plugin's declaration, and from the settings where the declaration gives none."
      },
      {
        "id": "catalog-rule",
        "name": "The rule for a catalog and its setting",
        "state": "done",
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "brief": "A catalog that asks for a snapshot version fails its release check, and one setting turns that off",
        "kind": "work",
        "steps": [
          {
            "id": "catalog-reader",
            "name": "the reader and the scan",
            "state": "done",
            "finished": "2026-12-27T19:16:30Z"
          },
          {
            "id": "catalog-task",
            "name": "the check's inputs, action and texts",
            "state": "done",
            "finished": "2026-12-27T19:16:30Z"
          },
          {
            "id": "catalog-setting",
            "name": "the setting, its default and the API dump",
            "state": "done",
            "finished": "2026-12-27T19:16:31Z"
          },
          {
            "id": "catalog-tests",
            "name": "the deterministic and component tests",
            "state": "done",
            "finished": "2026-12-27T19:15:35Z"
          }
        ],
        "started": "2026-12-27T19:11:47Z",
        "finished": "2026-12-27T19:15:43Z",
        "report": "The release-metadata check has a rule for a version catalog: at a release version it fails on an entry that asks for a snapshot, and at any version on a line it does not know. The setting `failOnCatalogSnapshots` is there, on by default; the next stage connects both to a catalog's own check."
      },
      {
        "id": "checks",
        "name": "The checks and the API reference by kind",
        "state": "done",
        "rows": [
          "release-metadata",
          "checks-by-kind",
          "documents",
          "kind-tests"
        ],
        "brief": "The release-metadata check is there in every module, and the checks of the jar and the API reference run where a jar is published",
        "kind": "work",
        "steps": [
          {
            "id": "checks-outputs",
            "name": "the published metadata by kind",
            "state": "done",
            "finished": "2026-12-27T19:25:27Z"
          },
          {
            "id": "checks-metadata",
            "name": "the registration of the release-metadata check",
            "state": "done",
            "finished": "2026-12-27T19:25:27Z"
          },
          {
            "id": "checks-jar",
            "name": "the four checks of the jar",
            "state": "done",
            "finished": "2026-12-27T19:25:27Z"
          },
          {
            "id": "checks-reference",
            "name": "the API reference",
            "state": "done",
            "finished": "2026-12-27T19:25:28Z"
          },
          {
            "id": "checks-tests",
            "name": "the component and gating tests of the checks and the reference",
            "state": "done",
            "finished": "2026-12-27T19:25:28Z"
          }
        ],
        "started": "2026-12-27T19:15:43Z",
        "finished": "2026-12-27T19:23:49Z",
        "report": "Every module now has the release-metadata check, on `check` and before every publication, and a version catalog's is held to its entries' versions by the setting. The checks of the jar and the API reference are off in a catalog, and a library's checks are as they were."
      },
      {
        "id": "nested-builds",
        "name": "The nested-build tests",
        "state": "done",
        "rows": [
          "kind-tests"
        ],
        "brief": "Real builds publish both kinds, run their checks and reuse the configuration cache with isolated projects",
        "kind": "work",
        "steps": [
          {
            "id": "nested-plugin",
            "name": "the plugin module",
            "state": "done",
            "finished": "2026-12-27T19:32:25Z"
          },
          {
            "id": "nested-catalog",
            "name": "the catalog and its rule",
            "state": "done",
            "finished": "2026-12-27T19:32:24Z"
          },
          {
            "id": "nested-changed",
            "name": "the two classes that change",
            "state": "done",
            "finished": "2026-12-27T19:32:25Z"
          }
        ],
        "started": "2026-12-27T19:23:49Z",
        "finished": "2026-12-27T19:31:40Z",
        "report": "Real builds publish a Gradle plugin module with its markers and a version catalog with its TOML file, and run their checks. A catalog that asks for a snapshot fails at a release unless the setting is off, and both kinds reuse the configuration cache with isolated projects."
      },
      {
        "id": "acceptance",
        "name": "The end-to-end tests",
        "state": "done",
        "rows": [
          "kotlin-dsl-module",
          "kind-tests"
        ],
        "brief": "A consumer applies a published plugin by its id and imports a published catalog, and a module with `kotlin-dsl` publishes",
        "kind": "work",
        "steps": [
          {
            "id": "acceptance-plugin",
            "name": "the signed release of a plugin",
            "state": "done",
            "finished": "2026-12-27T19:35:26Z"
          },
          {
            "id": "acceptance-catalog",
            "name": "the signed release of a catalog",
            "state": "done",
            "finished": "2026-12-27T19:35:26Z"
          },
          {
            "id": "acceptance-kotlin-dsl",
            "name": "a plugin class published and a script refused",
            "state": "done",
            "finished": "2026-12-27T19:36:12Z"
          }
        ],
        "started": "2026-12-27T19:31:40Z",
        "finished": "2026-12-27T19:36:20Z",
        "report": "A plugin and a version catalog are published, signed and used by a consumer's build from the published files alone. A module with `kotlin-dsl` whose plugin is a class publishes, and one with a precompiled script is refused with a message that names the script."
      },
      {
        "id": "prose",
        "name": "The documents and the version",
        "state": "done",
        "rows": [
          "documents",
          "landed-record",
          "version"
        ],
        "brief": "The documents say what the plugin publishes, and the version is 1.1.0",
        "kind": "work",
        "steps": [
          {
            "id": "prose-readme",
            "name": "the README",
            "state": "done",
            "finished": "2026-12-27T19:43:35Z"
          },
          {
            "id": "prose-version",
            "name": "the version and the changelog",
            "state": "done",
            "finished": "2026-12-27T19:43:36Z"
          },
          {
            "id": "prose-site",
            "name": "the project site, and the POM's description with the test that pins it",
            "state": "done",
            "finished": "2026-12-27T19:43:36Z"
          },
          {
            "id": "prose-design",
            "name": "the roadmap's three passages and the note in the framework's design",
            "state": "done",
            "finished": "2026-12-27T19:43:36Z"
          }
        ],
        "started": "2026-12-27T19:36:20Z",
        "finished": "2026-12-27T19:42:43Z",
        "report": "The README, the changelog, the project site and the two design documents describe the three kinds of module the publishing plugin publishes, and the framework's version is 1.1.0. Every Kotlin block the README shows configures in a build."
      },
      {
        "id": "verification",
        "name": "The repository check",
        "state": "done",
        "rows": [
          "kind-tests",
          "documents"
        ],
        "brief": "The whole build, the nested-build tests and the API reference pass, and the measured times are recorded",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "./gradlew build",
            "state": "done",
            "finished": "2026-12-27T20:00:26Z"
          },
          {
            "id": "verify-integration",
            "name": "./gradlew :build-publishing:integrationTest",
            "state": "done",
            "finished": "2026-12-27T20:00:26Z"
          },
          {
            "id": "verify-acceptance",
            "name": "./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest",
            "state": "done",
            "finished": "2026-12-27T20:00:27Z"
          },
          {
            "id": "verify-docs",
            "name": "./gradlew dokkaGeneratePublicationHtml and a search of the pages for the setting",
            "state": "done",
            "finished": "2026-12-27T20:00:27Z"
          },
          {
            "id": "verify-record",
            "name": "the outcomes and the measured times recorded",
            "state": "done",
            "finished": "2026-12-27T19:59:31Z"
          }
        ],
        "started": "2026-12-27T19:42:43Z",
        "finished": "2026-12-27T19:59:56Z",
        "report": "The whole build, the publishing plugin's nested builds, the acceptance tests and the API reference pass at version 1.1.0. The new tests add about a minute to the nested-build sets. The README's list of what the plugin does not publish now also names a plugin module that declares no plugin and one with `automatedPublishing` set to `false`."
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
          "finished": "2026-12-27T20:33:30Z"
        }
      ]
    },
    "open": [
      {
        "text": "The release check cannot name the metadata files of a module without a library variant from the scans alone.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-27T18:07:10Z",
        "resolved": "One function lists the files for the scans and for that text, and a library's texts stay as they are."
      },
      {
        "text": "The logging-backend check may lose the jars it reads where a value source gives its setting.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-27T18:07:10Z",
        "resolved": "A trial build showed that it keeps them. `check` leaves the check out there, a defect of 1.0.0 and 1.0.1 that is recorded as a follow-up."
      },
      {
        "text": "A stage could commit a test that passes only after a later stage.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-27T18:07:10Z",
        "resolved": "Each stage has its own tests, and none commits one that fails or is skipped."
      },
      {
        "text": "The README's account of what is published speaks of a library's jar alone.",
        "raised": "plan-stage",
        "shownOpen": "2026-12-27T18:07:10Z",
        "resolved": "That passage changes with the README's others."
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-27T22:37:30Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-27T07:26:13Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-27T07:26:13Z",
          "ended": "2026-12-27T07:29:43Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-27T07:26:13Z"
          },
          "detail": "The publishing plugin learns two more kinds of module, a Gradle plugin module with Kotlin and a version catalog.",
          "interview": [
            {
              "text": "Should a version catalog at a release version fail the release-metadata check when one of its entries names a -SNAPSHOT version?",
              "options": [
                "a: No. The check holds a catalog to its version and its tag only.",
                "b: Yes. Version and tag, and no -SNAPSHOT version in any entry.",
                "c: Yes, and strictPins is held against the catalog's entries as well."
              ],
              "answer": "b, with a setting added: it fails by default, and a new setting, for catalogs only, lets a consumer allow it. strictPins stays a rule for libraries.",
              "asked": "2026-12-27T07:29:43Z",
              "answered": "2026-12-27T14:47:07Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-27T14:47:07Z",
          "ended": "2026-12-27T15:08:03Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-27T14:47:07Z"
          },
          "detail": "A catalog at a release version that names a -SNAPSHOT version in an entry fails the release-metadata check by default, and a new setting, for catalogs only, lets a consumer allow it. strictPins stays a rule for libraries.",
          "interview": [
            {
              "text": "Should a version catalog at a release version fail the release-metadata check when one of its entries names a -SNAPSHOT version?",
              "options": [
                "a: No. The check holds a catalog to its version and its tag only.",
                "b: Yes. Version and tag, and no -SNAPSHOT version in any entry.",
                "c: Yes, and strictPins is held against the catalog's entries as well."
              ],
              "answer": "b, with a setting added: it fails by default, and a new setting, for catalogs only, lets a consumer allow it. strictPins stays a rule for libraries.",
              "asked": "2026-12-27T07:29:43Z",
              "answered": "2026-12-27T14:47:07Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-27T15:08:03Z",
          "ended": "2026-12-27T17:57:37Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-27T15:41:32Z"
          },
          "detail": "Research: verifying 3 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-27T15:08:03Z",
              "research": "2026-12-27T15:14:18Z",
              "verification": "2026-12-27T15:41:32Z",
              "complete": "2026-12-27T17:57:37Z"
            }
          },
          "questions": [
            {
              "question": "marker-pom-defaults",
              "rows": [
                "marker-poms",
                "publication-form"
              ],
              "findings": "research/marker-pom-defaults.md",
              "state": "complete",
              "started": "2026-12-27T15:14:18Z",
              "returned": "2026-12-27T15:27:15Z"
            },
            {
              "question": "catalog-version-forms",
              "rows": [
                "release-metadata"
              ],
              "findings": "research/catalog-version-forms.md",
              "state": "complete",
              "started": "2026-12-27T15:14:18Z",
              "returned": "2026-12-27T15:26:07Z"
            },
            {
              "question": "kotlin-dsl-module",
              "rows": [
                "kotlin-dsl-module",
                "module-kinds"
              ],
              "findings": "research/kotlin-dsl-module.md",
              "state": "complete",
              "started": "2026-12-27T15:14:18Z",
              "returned": "2026-12-27T15:31:42Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-27T17:57:37Z",
          "ended": "2026-12-27T18:59:52Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-27T18:59:52Z"
          },
          "detail": "`consequences.md` records the published artifacts, the modules and builds the change reaches, the later units, the landed follow-ups it touches, five follow-ups and eight known gaps.",
          "plan": {
            "state": "writing",
            "since": "2026-12-27T17:57:37Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-27T17:57:37Z",
                "finished": "2026-12-27T18:07:10Z",
                "report": "The plan is drafted: three kinds of module, the rule for a catalog's versions with the one setting that turns it off, ten refusals, the files, the tests by set and eight stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-27T18:07:10Z",
                "finished": "2026-12-27T18:34:19Z",
                "report": "The plan was checked against the code and by trial builds: its open points are settled, repeated passages are gone, and nothing is left to fix.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-27T18:34:19Z",
                "finished": "2026-12-27T18:59:52Z",
                "report": "`consequences.md` records the published artifacts, the modules and builds the change reaches, the later units, the landed follow-ups it touches, five follow-ups and eight known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-27T18:59:52Z",
                "finished": "2026-12-27T18:59:52Z",
                "report": "The plan is accepted with nothing left open: the publishing plugin gets three kinds of module, and a catalog that names a snapshot fails its release check unless one setting turns that off."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-27T18:59:52Z",
          "ended": "2026-12-27T19:02:52Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-27T18:59:52Z"
          },
          "detail": "The plan is accepted with nothing left open: the publishing plugin gets three kinds of module, and a catalog that names a snapshot fails its release check unless one setting turns that off.",
          "branch": "feat/issue-78-plugin-and-catalog-modules"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-27T19:02:52Z",
          "ended": "2026-12-27T20:00:28Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T19:59:56Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The whole build, the publishing plugin's nested builds, the acceptance tests and the API reference pass at version 1.1.0. The new tests add about a minute to the nested-build sets. The README's list of what the plugin does not publish now also names a plugin module that declares no plugin and one with `automatedPublishing` set to `false`.",
          "stages": [
            {
              "id": "kind",
              "name": "The kinds and the refusals",
              "state": "done",
              "rows": [
                "module-kinds",
                "kotlin-dsl-module",
                "other-forms",
                "kind-tests"
              ],
              "brief": "The plugin tells a library, a Gradle plugin and a version catalog apart, and refuses every other module with a message that says why",
              "kind": "work",
              "steps": [
                {
                  "id": "kind-list",
                  "name": "ModuleKind.kt",
                  "state": "done",
                  "finished": "2026-12-27T19:08:54Z"
                },
                {
                  "id": "kind-refusals",
                  "name": "SupportedModule.kt",
                  "state": "done",
                  "finished": "2026-12-27T19:08:54Z"
                },
                {
                  "id": "kind-support",
                  "name": "the tests' in-memory modules and stand-in plugins",
                  "state": "done",
                  "finished": "2026-12-27T19:08:54Z"
                },
                {
                  "id": "kind-tests",
                  "name": "the component and gating tests, and the two texts RootScriptsEndToEndTest holds",
                  "state": "done",
                  "finished": "2026-12-27T19:07:50Z"
                }
              ],
              "started": "2026-12-27T19:02:52Z",
              "finished": "2026-12-27T19:08:01Z",
              "report": "The publishing plugin tells a library, a Gradle plugin written in Kotlin and a version catalog apart by the plugins applied, in any order. Every other module is refused once its script has run, with one message that says why."
            },
            {
              "id": "publication",
              "name": "The publications and the markers' POMs",
              "state": "done",
              "rows": [
                "publication-form",
                "marker-poms",
                "kind-tests"
              ],
              "brief": "A Gradle plugin module and a version catalog get their publications, and every plugin marker a POM with a name and a description",
              "kind": "work",
              "steps": [
                {
                  "id": "publication-form",
                  "name": "the form of each kind",
                  "state": "done",
                  "finished": "2026-12-27T19:12:22Z"
                },
                {
                  "id": "publication-markers",
                  "name": "the defaults of a marker's POM",
                  "state": "done",
                  "finished": "2026-12-27T19:12:23Z"
                },
                {
                  "id": "publication-tests",
                  "name": "the component and gating tests of the publications and the POMs",
                  "state": "done",
                  "finished": "2026-12-27T19:11:45Z"
                }
              ],
              "started": "2026-12-27T19:08:01Z",
              "finished": "2026-12-27T19:11:47Z",
              "report": "A Gradle plugin module is published with its jar, its sources, its API reference and a marker for each declared plugin, and a version catalog with its TOML file alone, also when it has Kotlin. Each marker's POM takes its name and its description from the plugin's declaration, and from the settings where the declaration gives none."
            },
            {
              "id": "catalog-rule",
              "name": "The rule for a catalog and its setting",
              "state": "done",
              "rows": [
                "release-metadata",
                "kind-tests"
              ],
              "brief": "A catalog that asks for a snapshot version fails its release check, and one setting turns that off",
              "kind": "work",
              "steps": [
                {
                  "id": "catalog-reader",
                  "name": "the reader and the scan",
                  "state": "done",
                  "finished": "2026-12-27T19:16:30Z"
                },
                {
                  "id": "catalog-task",
                  "name": "the check's inputs, action and texts",
                  "state": "done",
                  "finished": "2026-12-27T19:16:30Z"
                },
                {
                  "id": "catalog-setting",
                  "name": "the setting, its default and the API dump",
                  "state": "done",
                  "finished": "2026-12-27T19:16:31Z"
                },
                {
                  "id": "catalog-tests",
                  "name": "the deterministic and component tests",
                  "state": "done",
                  "finished": "2026-12-27T19:15:35Z"
                }
              ],
              "started": "2026-12-27T19:11:47Z",
              "finished": "2026-12-27T19:15:43Z",
              "report": "The release-metadata check has a rule for a version catalog: at a release version it fails on an entry that asks for a snapshot, and at any version on a line it does not know. The setting `failOnCatalogSnapshots` is there, on by default; the next stage connects both to a catalog's own check."
            },
            {
              "id": "checks",
              "name": "The checks and the API reference by kind",
              "state": "done",
              "rows": [
                "release-metadata",
                "checks-by-kind",
                "documents",
                "kind-tests"
              ],
              "brief": "The release-metadata check is there in every module, and the checks of the jar and the API reference run where a jar is published",
              "kind": "work",
              "steps": [
                {
                  "id": "checks-outputs",
                  "name": "the published metadata by kind",
                  "state": "done",
                  "finished": "2026-12-27T19:25:27Z"
                },
                {
                  "id": "checks-metadata",
                  "name": "the registration of the release-metadata check",
                  "state": "done",
                  "finished": "2026-12-27T19:25:27Z"
                },
                {
                  "id": "checks-jar",
                  "name": "the four checks of the jar",
                  "state": "done",
                  "finished": "2026-12-27T19:25:27Z"
                },
                {
                  "id": "checks-reference",
                  "name": "the API reference",
                  "state": "done",
                  "finished": "2026-12-27T19:25:28Z"
                },
                {
                  "id": "checks-tests",
                  "name": "the component and gating tests of the checks and the reference",
                  "state": "done",
                  "finished": "2026-12-27T19:25:28Z"
                }
              ],
              "started": "2026-12-27T19:15:43Z",
              "finished": "2026-12-27T19:23:49Z",
              "report": "Every module now has the release-metadata check, on `check` and before every publication, and a version catalog's is held to its entries' versions by the setting. The checks of the jar and the API reference are off in a catalog, and a library's checks are as they were."
            },
            {
              "id": "nested-builds",
              "name": "The nested-build tests",
              "state": "done",
              "rows": [
                "kind-tests"
              ],
              "brief": "Real builds publish both kinds, run their checks and reuse the configuration cache with isolated projects",
              "kind": "work",
              "steps": [
                {
                  "id": "nested-plugin",
                  "name": "the plugin module",
                  "state": "done",
                  "finished": "2026-12-27T19:32:25Z"
                },
                {
                  "id": "nested-catalog",
                  "name": "the catalog and its rule",
                  "state": "done",
                  "finished": "2026-12-27T19:32:24Z"
                },
                {
                  "id": "nested-changed",
                  "name": "the two classes that change",
                  "state": "done",
                  "finished": "2026-12-27T19:32:25Z"
                }
              ],
              "started": "2026-12-27T19:23:49Z",
              "finished": "2026-12-27T19:31:40Z",
              "report": "Real builds publish a Gradle plugin module with its markers and a version catalog with its TOML file, and run their checks. A catalog that asks for a snapshot fails at a release unless the setting is off, and both kinds reuse the configuration cache with isolated projects."
            },
            {
              "id": "acceptance",
              "name": "The end-to-end tests",
              "state": "done",
              "rows": [
                "kotlin-dsl-module",
                "kind-tests"
              ],
              "brief": "A consumer applies a published plugin by its id and imports a published catalog, and a module with `kotlin-dsl` publishes",
              "kind": "work",
              "steps": [
                {
                  "id": "acceptance-plugin",
                  "name": "the signed release of a plugin",
                  "state": "done",
                  "finished": "2026-12-27T19:35:26Z"
                },
                {
                  "id": "acceptance-catalog",
                  "name": "the signed release of a catalog",
                  "state": "done",
                  "finished": "2026-12-27T19:35:26Z"
                },
                {
                  "id": "acceptance-kotlin-dsl",
                  "name": "a plugin class published and a script refused",
                  "state": "done",
                  "finished": "2026-12-27T19:36:12Z"
                }
              ],
              "started": "2026-12-27T19:31:40Z",
              "finished": "2026-12-27T19:36:20Z",
              "report": "A plugin and a version catalog are published, signed and used by a consumer's build from the published files alone. A module with `kotlin-dsl` whose plugin is a class publishes, and one with a precompiled script is refused with a message that names the script."
            },
            {
              "id": "prose",
              "name": "The documents and the version",
              "state": "done",
              "rows": [
                "documents",
                "landed-record",
                "version"
              ],
              "brief": "The documents say what the plugin publishes, and the version is 1.1.0",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-readme",
                  "name": "the README",
                  "state": "done",
                  "finished": "2026-12-27T19:43:35Z"
                },
                {
                  "id": "prose-version",
                  "name": "the version and the changelog",
                  "state": "done",
                  "finished": "2026-12-27T19:43:36Z"
                },
                {
                  "id": "prose-site",
                  "name": "the project site, and the POM's description with the test that pins it",
                  "state": "done",
                  "finished": "2026-12-27T19:43:36Z"
                },
                {
                  "id": "prose-design",
                  "name": "the roadmap's three passages and the note in the framework's design",
                  "state": "done",
                  "finished": "2026-12-27T19:43:36Z"
                }
              ],
              "started": "2026-12-27T19:36:20Z",
              "finished": "2026-12-27T19:42:43Z",
              "report": "The README, the changelog, the project site and the two design documents describe the three kinds of module the publishing plugin publishes, and the framework's version is 1.1.0. Every Kotlin block the README shows configures in a build."
            },
            {
              "id": "verification",
              "name": "The repository check",
              "state": "done",
              "rows": [
                "kind-tests",
                "documents"
              ],
              "brief": "The whole build, the nested-build tests and the API reference pass, and the measured times are recorded",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "./gradlew build",
                  "state": "done",
                  "finished": "2026-12-27T20:00:26Z"
                },
                {
                  "id": "verify-integration",
                  "name": "./gradlew :build-publishing:integrationTest",
                  "state": "done",
                  "finished": "2026-12-27T20:00:26Z"
                },
                {
                  "id": "verify-acceptance",
                  "name": "./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest",
                  "state": "done",
                  "finished": "2026-12-27T20:00:27Z"
                },
                {
                  "id": "verify-docs",
                  "name": "./gradlew dokkaGeneratePublicationHtml and a search of the pages for the setting",
                  "state": "done",
                  "finished": "2026-12-27T20:00:27Z"
                },
                {
                  "id": "verify-record",
                  "name": "the outcomes and the measured times recorded",
                  "state": "done",
                  "finished": "2026-12-27T19:59:31Z"
                }
              ],
              "started": "2026-12-27T19:42:43Z",
              "finished": "2026-12-27T19:59:56Z",
              "report": "The whole build, the publishing plugin's nested builds, the acceptance tests and the API reference pass at version 1.1.0. The new tests add about a minute to the nested-build sets. The README's list of what the plugin does not publish now also names a plugin module that declares no plugin and one with `automatedPublishing` set to `false`."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-27T20:00:28Z",
          "ended": "2026-12-27T20:12:30Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T20:00:28Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T20:12:30Z",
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
              "note": "Changes requested on 4 findings, all on the tests, 3 of them minor; none on the code. They touch two Rows: the release-metadata check of each kind, and the tests of the two kinds. Three small tests are missing. The fourth finding is not minor: the patterns with which the catalog reader matches a list can overflow the stack on a list of about two thousand entries. The run reports that 746 tests ran in all, with none failed and none skipped. The fixes are made, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-27T20:16:30Z",
          "ended": "2026-12-27T20:24:30Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T20:16:30Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T20:24:30Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1
              },
              "route": "on-the-spot",
              "note": "Changes requested on 1 finding, minor and on the tests; none on the code. The four findings of Quality Review 1 are closed. One small test is missing: that a Gradle plugin module with a `.gradle.kts` file in its main sources, but without `kotlin-dsl`, is accepted. It touches one Row: the kinds of module the plugin takes. The run reports that 763 tests ran in all, with none failed and none skipped. The test is written on the spot, with no further review.",
              "report": "build/reports/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-27T20:12:30Z",
          "ended": "2026-12-27T20:16:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T20:16:00Z",
            "note": "All four findings are fixed: the catalog reader reads a list of thousands of entries, and the three missing tests are written."
          },
          "detail": "Correction: Quality Review 2.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-27T20:16:00Z"
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-27T20:16:00Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T20:12:30Z",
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
              "note": "Changes requested on 4 findings, all on the tests, 3 of them minor; none on the code. They touch two Rows: the release-metadata check of each kind, and the tests of the two kinds. Three small tests are missing. The fourth finding is not minor: the patterns with which the catalog reader matches a list can overflow the stack on a list of about two thousand entries. The run reports that 746 tests ran in all, with none failed and none skipped. The fixes are made, then comes Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-27T20:24:30Z",
          "ended": "2026-12-27T20:34:00Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T20:33:30Z",
            "note": "The missing test is written: a plugin module with a .gradle.kts file in its main sources and without kotlin-dsl is accepted. Every test the change exercises passed after it."
          },
          "detail": "Correction of Quality Review 2: 1 stage done; every stage done.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-27T20:33:30Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T20:24:30Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1
              },
              "route": "on-the-spot",
              "note": "Changes requested on 1 finding, minor and on the tests; none on the code. The four findings of Quality Review 1 are closed. One small test is missing: that a Gradle plugin module with a `.gradle.kts` file in its main sources, but without `kotlin-dsl`, is accepted. It touches one Row: the kinds of module the plugin takes. The run reports that 763 tests ran in all, with none failed and none skipped. The test is written on the spot, with no further review.",
              "report": "build/reports/tests/index.html"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-27T20:34:00Z",
          "ended": "2026-12-27T22:08:39Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-27T22:06:45Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-27T20:34:00Z",
                "finished": "2026-12-27T20:50:06Z",
                "report": "The review read every changed source and test and found 38 points, all but a few in the wording of comments and descriptions."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-27T20:50:06Z",
                "finished": "2026-12-27T21:15:25Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-27T21:15:25Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-27T21:15:25Z",
                "finished": "2026-12-27T21:43:00Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-27T21:43:00Z",
                "finished": "2026-12-27T21:45:00Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-27T21:45:00Z",
                "finished": "2026-12-27T22:03:33Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-27T22:03:33Z",
                "finished": "2026-12-27T22:06:45Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-27T22:08:39Z",
          "ended": "2026-12-27T22:09:17Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-27T22:08:39Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-27T22:09:17Z",
          "ended": "2026-12-27T22:37:30Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-27T22:31:13Z"
          },
          "detail": "Landed in PR #93."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T20:12:30Z",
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
        "note": "Changes requested on 4 findings, all on the tests, 3 of them minor; none on the code. They touch two Rows: the release-metadata check of each kind, and the tests of the two kinds. Three small tests are missing. The fourth finding is not minor: the patterns with which the catalog reader matches a list can overflow the stack on a list of about two thousand entries. The run reports that 746 tests ran in all, with none failed and none skipped. The fixes are made, then comes Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T20:24:30Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 1
        },
        "route": "on-the-spot",
        "note": "Changes requested on 1 finding, minor and on the tests; none on the code. The four findings of Quality Review 1 are closed. One small test is missing: that a Gradle plugin module with a `.gradle.kts` file in its main sources, but without `kotlin-dsl`, is accepted. It touches one Row: the kinds of module the plugin takes. The run reports that 763 tests ran in all, with none failed and none skipped. The test is written on the spot, with no further review.",
        "report": "build/reports/tests/index.html"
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
        "since": "2026-12-27T07:29:43Z",
        "ended": "2026-12-27T14:47:07Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-27T20:34:00Z",
          "finished": "2026-12-27T20:50:06Z",
          "report": "The review read every changed source and test and found 38 points, all but a few in the wording of comments and descriptions."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-27T20:50:06Z",
          "finished": "2026-12-27T21:15:25Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-27T21:15:25Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-27T21:15:25Z",
          "finished": "2026-12-27T21:43:00Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-27T21:43:00Z",
          "finished": "2026-12-27T21:45:00Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-27T21:45:00Z",
          "finished": "2026-12-27T22:03:33Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-27T22:03:33Z",
          "finished": "2026-12-27T22:06:45Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-27",
      "ref": "research/README.md#verification-results",
      "note": "Three questions, on the POM of a plugin marker, the versions in a published catalog and a module made by `kotlin-dsl`. Of 34 claims re-checked at their sources 33 hold, some in a narrower reading; the one that fails, on where Dokka leaves generated files out, changes nothing that rests on it. Throwaway builds beside the findings published both kinds with the tools the plugin carries, but not through the plugin itself, which refuses them. The gaps written at the start from the issue, the roadmap's findings and the code at the baseline are completed from this research."
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "The options come from the sections of `plan.md` that decide each part, and from the research behind them."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "The publishing plugin takes three kinds of module. A catalog that names a snapshot fails its release check unless one setting turns that off, and that setting is the one thing added beyond the issue's words."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-27",
      "ref": "PR #93",
      "note": "merged as 197ce0f"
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
      "label": "Halted at the interview: waiting on you (What the release-metadata check holds a version catalog to waits on you.)"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research started: `marker-pom-defaults`, `catalog-version-forms`, `kotlin-dsl-module`"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research returned: `catalog-version-forms`",
      "ref": "research/catalog-version-forms.md"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research returned: `marker-pom-defaults`",
      "ref": "research/marker-pom-defaults.md"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research returned: `kotlin-dsl-module`",
      "ref": "research/kotlin-dsl-module.md"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Verification started: 3 findings"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: three kinds of module, the rule for a catalog's versions with the one setting that turns it off, ten refusals, the files, the tests by set and eight stages."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan was checked against the code and by trial builds: its open points are settled, repeated passages are gone, and nothing is left to fix."
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Open point resolved: The release check cannot name the metadata files of a module without a library variant from the scans alone."
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Open point resolved: The logging-backend check may lose the jars it reads where a value source gives its setting."
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Open point resolved: A stage could commit a test that passes only after a later stage."
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Open point resolved: The README's account of what is published speaks of a library's jar alone."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — `consequences.md` records the published artifacts, the modules and builds the change reaches, the later units, the landed follow-ups it touches, five follow-ups and eight known gaps."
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
      "label": "Branch `feat/issue-78-plugin-and-catalog-modules` cut; implementation starts at kind"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "kind done; publication current: The publications and the markers' POMs"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "publication done; catalog-rule current: The rule for a catalog and its setting"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "catalog-rule done; checks current: The checks and the API reference by kind"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "checks done; nested-builds current: The nested-build tests"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "nested-builds done; acceptance current: The end-to-end tests"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "acceptance done; prose current: The documents and the version"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "prose done; verification current: The repository check"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: changes requested, 4 findings (3 minor, 1 other; 4 test)"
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
      "label": "Quality Review 2: changes requested, 1 finding (1 minor; 1 test)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; every stage done"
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
      "label": "Landed in PR #93, merge 197ce0f",
      "ref": "PR #93"
    }
  ],
  "rows": [
    {
      "id": "module-kinds",
      "group": "Code",
      "name": "The kinds of module the plugin takes",
      "system": "publishing-plugin",
      "where": "`build-publishing`, `SupportedModule.kt`",
      "gap": {
        "kind": "missing",
        "summary": "The plugin takes one kind of module, a Kotlin/JVM library. It refuses a Gradle plugin module and a version catalog by a list of plugin ids, so a build with either fails once its script has run. The check has no notion of a kind: everything after it assumes a library. The first change to bring a further kind has to give the plugin that notion, this one or the multiplatform one (#15), and the other then adds to it.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:13-14` — both kinds are on the list of those refused",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:23-35` — the check: a listed plugin, or no Kotlin/JVM plugin, fails the module",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt:66` — every module goes through it, after its script",
          "#78 — the two kinds, and the order with #15",
          "`research/README.md:164-167` — in a trial the framework's JVM library plugin worked beside both kinds, so the refusal is this plugin's alone"
        ],
        "source": "the roadmap's findings §2",
        "link": "../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md#2-what-the-frameworks-publishing-plugin-has-to-add"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The plugin names one kind for each module: a library, a Gradle plugin or a version catalog.",
            "ref": "plan.md#51-the-kinds-of-module",
            "excerpt": {
              "ref": "plan.md#51-the-kinds-of-module",
              "heading": "5.1 The kinds of module",
              "paragraph": "A kind is what the plugin publishes a module as. New file `M/ModuleKind.kt`:",
              "hash": "1d709cca8346"
            }
          },
          {
            "text": "A module's kind follows from the plugins applied to it, whatever their order.",
            "ref": "plan.md#51-the-kinds-of-module",
            "excerpt": {
              "ref": "plan.md#51-the-kinds-of-module",
              "heading": "5.1 The kinds of module",
              "paragraph": "A kind is what the plugin publishes a module as. New file `M/ModuleKind.kt`:",
              "hash": "1d709cca8346"
            }
          },
          {
            "text": "A catalog that has Kotlin for its tests is a catalog.",
            "ref": "plan.md#51-the-kinds-of-module",
            "excerpt": {
              "ref": "plan.md#51-the-kinds-of-module",
              "heading": "5.1 The kinds of module",
              "paragraph": "A kind is what the plugin publishes a module as. New file `M/ModuleKind.kt`:",
              "hash": "1d709cca8346"
            }
          },
          {
            "text": "A library cannot add a kind of its own.",
            "ref": "plan.md#51-the-kinds-of-module",
            "excerpt": {
              "ref": "plan.md#51-the-kinds-of-module",
              "heading": "5.1 The kinds of module",
              "paragraph": "A kind is what the plugin publishes a module as. New file `M/ModuleKind.kt`:",
              "hash": "1d709cca8346"
            }
          }
        ],
        "defense": "The kind is asked for when it is needed, never while a plugin is applied, so the order of the plugins does not matter. `version-catalog` is asked for first, because a catalog that has Kotlin for its tests is still a catalog. Whether a module is supported is known only once its script has run, so every message that names the kind comes after the refusals. The multiplatform kind (#15) is added as one more entry and a branch in two places.",
        "steps": [
          {
            "id": "kind-list",
            "what": "Add the three kinds, and the function that names a module's kind from the plugins applied to it.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ModuleKind.kt"
            ],
            "check": "`ModuleKindComponentTest` passes",
            "link": "plan.md#61-mmodulekindkt-new"
          },
          {
            "id": "kind-refusals",
            "what": "Make the check of the module return its kind, which the publication then takes.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt"
            ],
            "check": "`UnsupportedModuleComponentTest` passes",
            "link": "plan.md#62-msupportedmodulekt-changed"
          }
        ],
        "tests": [
          "component — `ModuleKindComponentTest`, new: the kind for each set of plugins in each order, a kind asked for before a plugin is applied, and the names of Gradle's own tasks and publications"
        ],
        "risks": [
          "The names `pluginMaven`, `<name>PluginMarkerMaven` and `generateCatalogAsToml` are Gradle's. A Gradle that changes one fails the tests when the wrapper moves.",
          "A plugin that gives a module its kind in an `afterEvaluate` of its own comes too late: the module is published or refused by what it was before."
        ],
        "source": "plan.md §5.1, §6.1, §10",
        "link": "plan.md#51-the-kinds-of-module"
      },
      "options": [
        {
          "id": "own-kind",
          "name": "A list of kinds in the plugin, read from the applied plugins",
          "verdict": "accepted",
          "summary": "One internal list of three kinds. Each holds its main publication's name and whether it publishes a jar, and the rest of the plugin asks the kind.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-kinds-of-module"
        },
        {
          "id": "ask-publish-plugin",
          "name": "The form the Maven publish plugin chose",
          "why": "Its public API does not say which form it chose, and it takes a catalog with Kotlin for a library.",
          "verdict": "declined",
          "summary": "The plugin keeps no notion of its own and reads the form back from the plugin that makes the publications.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-kinds-of-module"
        },
        {
          "id": "conditions",
          "name": "A condition on plugin ids at each place that differs",
          "why": "Every new kind would touch every place.",
          "verdict": "declined",
          "summary": "The publication, the checks and the API reference each test which plugins the module applies.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-kinds-of-module"
        },
        {
          "id": "open-kinds",
          "name": "Kinds that a library can add",
          "why": "What the plugin promises of a kind rests on conventions and tests of its own, so a kind a library adds could carry no promise.",
          "verdict": "declined",
          "summary": "The list is an extension point, and a library registers a kind of module of its own.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-kinds-of-module"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`ModuleKind` names the three kinds: a library, a Gradle plugin and a version catalog. Each holds what a message calls it, the name of its main publication and whether it publishes a jar."
          },
          {
            "state": "as-planned",
            "text": "`moduleKind()` read the kind from the plugins applied when it was asked for, so their order made no difference and a plugin applied later still counted."
          },
          {
            "state": "as-planned",
            "text": "`version-catalog` was asked for first, so a catalog that has Kotlin for its tests counted as a catalog."
          },
          {
            "state": "as-planned",
            "text": "`ModuleKind` was made an internal enum, so a library cannot add a kind to it."
          }
        ],
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ModuleKind.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt"
        ],
        "commits": [
          "c846ce2",
          "b084912"
        ]
      }
    },
    {
      "id": "kotlin-dsl-module",
      "group": "Code",
      "name": "A module made by `kotlin-dsl`",
      "system": "publishing-plugin",
      "where": "`build-publishing`, `SupportedModule.kt`",
      "gap": {
        "kind": "risk",
        "summary": "Nothing says yet what happens to a module that `kotlin-dsl` makes, and such modules do not all behave alike. One that holds plugin classes alone publishes as any Gradle plugin module does. One that holds a precompiled script publishes too, each script with its marker, but its API reference fails under this plugin's defaults: Dokka reports the class Gradle generates for the script, and the script itself. Today both are refused with the rest. No module of the organization publishes such a script; MyGameServer applies `kotlin-dsl` in its one module, which is an application.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:14` — `java-gradle-plugin`, which `kotlin-dsl` brings, is refused today",
          "`research/kotlin-dsl-module.md:39-43` — a module of plugin classes passes unchanged",
          "`research/kotlin-dsl-module.md:45-68` — one precompiled script makes the API reference fail, with what Dokka reports",
          "`research/kotlin-dsl-module.md:70-80` — Dokka's own suppression of generated files does not reach what `kotlin-dsl` generates",
          "`docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md:133` — MyGameServer's module, refused for that reason",
          "#78 — \"The design says what the plugin does with a module made by `kotlin-dsl`\""
        ],
        "source": "`kotlin-dsl-module.md` §3",
        "link": "research/kotlin-dsl-module.md#3-findings"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A module with `kotlin-dsl` whose plugins are classes is published, with nothing added for it.",
            "ref": "plan.md#52-a-module-with-kotlin-dsl",
            "excerpt": {
              "ref": "plan.md#52-a-module-with-kotlin-dsl",
              "heading": "5.2 A module with kotlin-dsl",
              "paragraph": "`kotlin-dsl` applies `java-gradle-plugin` and Kotlin's JVM plugin, so such a module is a Gradle plugin module.",
              "hash": "1804ad1352f4"
            }
          },
          {
            "text": "A module with a precompiled script plugin is refused, by the script's name.",
            "ref": "plan.md#52-a-module-with-kotlin-dsl",
            "excerpt": {
              "ref": "plan.md#52-a-module-with-kotlin-dsl",
              "heading": "5.2 A module with kotlin-dsl",
              "paragraph": "`kotlin-dsl` applies `java-gradle-plugin` and Kotlin's JVM plugin, so such a module is a Gradle plugin module.",
              "hash": "1804ad1352f4"
            }
          },
          {
            "text": "The JVM library plugin beside `kotlin-dsl` is not part of this work.",
            "ref": "plan.md#follow-ups",
            "excerpt": {
              "ref": "plan.md#follow-ups",
              "heading": "Follow-ups",
              "paragraph": "A precompiled script plugin: due when a library of the organization has to publish one. The adjustment of what Dokka reads is known (`kotlin-dsl-module.md`, section 6). · The JVM library plugin beside `kotlin-dsl`: due when a module wants both. Nobody has built the two together; Gradle warns of the second Kotlin. · `check` and a setting that a value source gives: `check` leaves out the logging-backend check and the umbrella checks where their setting comes from an environment variable, a system property or a `ValueSource` (5.5). It is a defect of the checks as they are, with an issue of its …",
              "hash": "79d972e441ae"
            }
          }
        ],
        "defense": "This departs from the research, which recommends accepting a script with Dokka's sources adjusted. No library of the organization publishes one, and accepting it later is an addition, where refusing it later would break a library. The adjustment would also rest on the names of folders Gradle generates. A script counts only in the main sources: one among a test's resources, or in the module's own `buildSrc`, does not.",
        "steps": [
          {
            "id": "kind-refusals",
            "what": "Find a precompiled script in the main Kotlin sources, and refuse the module by the script's name.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt"
            ],
            "check": "`UnsupportedModuleComponentTest` passes, with one script, several, and one among the test resources",
            "link": "plan.md#58-what-is-refused"
          },
          {
            "id": "acceptance-kotlin-dsl",
            "what": "Publish a module with `kotlin-dsl` whose plugin is a class, and refuse one with a script, in real builds.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt"
            ],
            "check": "`./gradlew :acceptance-tests:e2eTest`",
            "link": "plan.md#95-end-to-end"
          }
        ],
        "tests": [
          "component — `UnsupportedModuleComponentTest`, changed: the refusal of a script, letter for letter",
          "e2e — `KotlinDslModuleEndToEndTest`, new: a plugin class published after `check`, and a script refused"
        ],
        "risks": [
          "The plugin's whole way through such a module has not been tried in one piece, only its parts. If the e2e test fails, the wiring is mended before the change lands.",
          "Dokka reads the sources at Kotlin 2.4 though they compile at 2.2. No page and no warning differed in the trial.",
          "detekt logs a compiler error for a lambda whose receiver `kotlin-dsl` gives, and passes (#90)."
        ],
        "source": "plan.md §5.2; `kotlin-dsl-module.md` F1 to F3, F9, §6",
        "link": "plan.md#52-a-module-with-kotlin-dsl"
      },
      "options": [
        {
          "id": "refuse-script",
          "name": "Publish a plugin that is a class, and refuse a precompiled script",
          "verdict": "accepted",
          "summary": "A module whose plugins are classes goes the way of any Gradle plugin module. One with a `.gradle.kts` file in its main sources fails, and the message names the file and says to write the plugin as a class.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-a-module-with-kotlin-dsl"
        },
        {
          "id": "adjust-dokka",
          "name": "Accept a script too, with what Dokka reads adjusted",
          "why": "No module of the organization publishes such a script, and the API reference would leave out the class Gradle generates for one without saying so.",
          "verdict": "deferred",
          "summary": "Dokka's source folders are computed again without the scripts and without what Gradle generates for them. Trial builds published such a module this way.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-a-module-with-kotlin-dsl"
        },
        {
          "id": "refuse-all",
          "name": "Refuse every module with `kotlin-dsl`",
          "why": "It would refuse what publishes unchanged.",
          "verdict": "declined",
          "summary": "The plugin `kotlin-dsl` alone is reason enough to refuse the module.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-a-module-with-kotlin-dsl"
        },
        {
          "id": "accept-as-is",
          "name": "Accept a script with nothing added",
          "why": "The API reference fails on the class Gradle generates for it, and `check` fails with it.",
          "verdict": "declined",
          "summary": "A script is published as Gradle publishes it, with this plugin's defaults for the API reference.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-a-module-with-kotlin-dsl"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt"
        ],
        "commits": [
          "c846ce2",
          "640f719",
          "b084912"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "A module with `kotlin-dsl` whose plugin is a class was published with nothing added for it. In a real build it passed `check`, its API reference included, and left its jar, sources, reference and marker in the repository."
          },
          {
            "state": "as-planned",
            "text": "A module with a precompiled script among its main Kotlin sources was refused once its own script had run. The message names the script, or the first of several and how many more; a script among the test resources is let through, and so is a `.gradle.kts` file in the main sources of a plugin module without `kotlin-dsl`."
          },
          {
            "state": "as-planned",
            "text": "The JVM library plugin beside `kotlin-dsl` was left out: the real builds apply the publishing plugin beside `kotlin-dsl` alone."
          }
        ]
      }
    },
    {
      "id": "publication-form",
      "group": "Code",
      "name": "The publication of each kind",
      "system": "publishing-plugin",
      "where": "`build-publishing`, `Publication.kt`",
      "gap": {
        "kind": "missing",
        "summary": "The plugin makes one publication, named `maven`, in the form the Maven publish plugin detects. That detection is right for a Gradle plugin module, whose publications Gradle makes itself: `pluginMaven` and one marker for each plugin id. It is wrong for a version catalog that applies Kotlin for its tests, as `build-catalog` does: it takes the module for a Kotlin/JVM library. The catalog's kind has to be stated, and a form can be chosen only once, so not where the script has chosen one. A plugin module that turns Gradle's automated publishing off, and makes no publication itself, has none: its publish tasks succeed with nothing published.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:26-27` — the one publication name the plugin knows",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:76-82` — the form follows from the plugins applied",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:56-63` — this build's own convention states the form of both kinds",
          "`build-catalog/build.gradle.kts:17-19` — a catalog module with the Kotlin plugin, for its tests alone",
          "`research/README.md:144-150` — a module's form is chosen once, and a plugin module has room for one publication beside its markers",
          "`research/marker-pom-defaults.md:144-157` — what a module gets with `automatedPublishing = false`"
        ],
        "source": "the research's facts beside the findings",
        "link": "research/README.md#facts-beside-the-findings"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The Maven publish plugin's detection gives a library and a Gradle plugin module their publications.",
            "ref": "plan.md#53-the-publications",
            "excerpt": {
              "ref": "plan.md#53-the-publications",
              "heading": "5.3 The publications",
              "paragraph": "The names are constants of `M/Publication.kt`: `PUBLICATION = \"maven\"` stays, and `PLUGIN_PUBLICATION = \"pluginMaven\"` and `MARKER_SUFFIX = \"PluginMarkerMaven\"` are new. Gradle documents both names.",
              "hash": "5769056a59b9"
            }
          },
          {
            "text": "The plugin states a version catalog's form itself.",
            "ref": "plan.md#53-the-publications",
            "excerpt": {
              "ref": "plan.md#53-the-publications",
              "heading": "5.3 The publications",
              "paragraph": "The names are constants of `M/Publication.kt`: `PUBLICATION = \"maven\"` stays, and `PLUGIN_PUBLICATION = \"pluginMaven\"` and `MARKER_SUFFIX = \"PluginMarkerMaven\"` are new. Gradle documents both names.",
              "hash": "5769056a59b9"
            }
          },
          {
            "text": "A form that the script has chosen stays.",
            "ref": "plan.md#53-the-publications",
            "excerpt": {
              "ref": "plan.md#53-the-publications",
              "heading": "5.3 The publications",
              "paragraph": "The names are constants of `M/Publication.kt`: `PUBLICATION = \"maven\"` stays, and `PLUGIN_PUBLICATION = \"pluginMaven\"` and `MARKER_SUFFIX = \"PluginMarkerMaven\"` are new. Gradle documents both names.",
              "hash": "5769056a59b9"
            }
          }
        ],
        "defense": "The detection looks for Kotlin before it looks for a catalog, so it would publish a catalog with Kotlin as a library with an empty jar. For the other two kinds it does what is wanted, and the library's path stays the code of today. A module's form can be chosen only once, so where the script has chosen one the plugin makes no second choice.",
        "steps": [
          {
            "id": "publication-form",
            "what": "Give each kind its publication, and a message of its own where the name `maven` is taken.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`GradlePluginModuleComponentTest` and `VersionCatalogModuleComponentTest` pass, and `PublicationComponentTest` keeps its assertions",
            "link": "plan.md#63-mpublicationkt-changed"
          }
        ],
        "tests": [
          "component — `GradlePluginModuleComponentTest`, new: `pluginMaven` with its three jars and one marker for each plugin, in both orders of the plugins",
          "component — `VersionCatalogModuleComponentTest`, new: the TOML file alone, with Kotlin and without it",
          "gating — `PluginAppliesGatingTest`, changed: a module of each new kind evaluates with its publications"
        ],
        "risks": [
          "A catalog whose script chooses a library's jars publishes them, and gets no check of them.",
          "A second publication that a plugin module's script adds in an `afterEvaluate` fails with the Maven publish plugin's own text, which does not say what to do."
        ],
        "source": "plan.md §5.3, §6.3",
        "link": "plan.md#53-the-publications"
      },
      "options": [
        {
          "id": "stated-for-catalog",
          "name": "Stated for a catalog, detected for the others",
          "verdict": "accepted",
          "summary": "The plugin asks for a catalog's form by name, and leaves a library and a Gradle plugin module to the detection.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-publications"
        },
        {
          "id": "detected",
          "name": "Detection for every kind",
          "why": "It publishes a catalog with Kotlin as a library.",
          "verdict": "declined",
          "summary": "The Maven publish plugin finds the form of all three kinds from the plugins applied.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-publications"
        },
        {
          "id": "stated",
          "name": "A stated form for every kind",
          "why": "A form is chosen once, so a script's own choice of jars would fail.",
          "verdict": "declined",
          "summary": "The plugin asks for the form of each of the three kinds by name.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-publications"
        },
        {
          "id": "own-publications",
          "name": "Publications made by the plugin itself",
          "why": "They would repeat what Gradle and the Maven publish plugin do, and lose the jars the latter adds.",
          "verdict": "declined",
          "summary": "The plugin creates the publications and attaches the jars itself.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-publications"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "A library and a Gradle plugin module got their publications from the Maven publish plugin's detection. A plugin module has `pluginMaven` with its jar, sources and API reference, and one marker for each declared plugin, in either order of the plugins."
          },
          {
            "state": "as-planned",
            "text": "The plugin stated a version catalog's form itself, so a catalog publishes its TOML file alone, with Kotlin and without. A publication named `maven` that the script makes is refused with a message that names a version catalog."
          },
          {
            "state": "as-planned",
            "text": "A form the script had chosen stayed: the jars it picks for a plugin module, and its own `configure(VersionCatalog())` in a catalog."
          }
        ],
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
        ],
        "commits": [
          "4a11c85"
        ]
      }
    },
    {
      "id": "marker-poms",
      "group": "Code",
      "name": "The POMs of the plugin markers",
      "system": "publishing-plugin",
      "where": "`build-publishing`, `Publication.kt`",
      "gap": {
        "kind": "missing",
        "summary": "A plugin marker's POM would go out without the name or the description that its plugin's declaration leaves out. The settings reach every POM as defaults, but Gradle lays the declaration's two strings over them once the script has run, and one that is not stated clears the default. Each field goes its own way: a declaration that states only its display name gives a POM with no description. Maven Central requires both. No setting repairs it: a value set for every publication would also replace what a declaration states for itself.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:208-211` — the name and the description are set as defaults only",
          "`research/marker-pom-defaults.md:94-111` — the marker POMs of the trial builds, field by field, with Gradle alone",
          "`research/marker-pom-defaults.md:39-74` — when Gradle lays its defaults, in either order of the plugins",
          "`research/marker-pom-defaults.md:192-200` — a value for every publication wins over each declaration's own",
          "`docs/plans/65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md:90-92` — the defaults Gradle 9.7.1 gives a marker's POM"
        ],
        "source": "`marker-pom-defaults.md` §3.2",
        "link": "research/marker-pom-defaults.md#32-the-poms-the-trial-builds-generated"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A marker's name comes from the plugin's declaration, else from the setting `pom.name`.",
            "ref": "plan.md#54-the-pom-of-a-plugin-marker",
            "excerpt": {
              "ref": "plan.md#54-the-pom-of-a-plugin-marker",
              "heading": "5.4 The POM of a plugin marker",
              "paragraph": "Gradle's `java-gradle-plugin` lays a declaration's `displayName` and `description` on the marker's POM as conventions, in an `afterEvaluate` action of its own, and a `null` clears the convention that stood there. So the framework's defaults are laid after that action, once for each field:",
              "hash": "c74dc2d365e5"
            }
          },
          {
            "text": "A marker's description comes from the plugin's declaration, else from the setting `pom.description`.",
            "ref": "plan.md#54-the-pom-of-a-plugin-marker",
            "excerpt": {
              "ref": "plan.md#54-the-pom-of-a-plugin-marker",
              "heading": "5.4 The POM of a plugin marker",
              "paragraph": "Gradle's `java-gradle-plugin` lays a declaration's `displayName` and `description` on the marker's POM as conventions, in an `afterEvaluate` action of its own, and a `null` clears the convention that stood there. So the framework's defaults are laid after that action, once for each field:",
              "hash": "c74dc2d365e5"
            }
          },
          {
            "text": "A value the script sets on a marker's POM wins over both.",
            "ref": "plan.md#54-the-pom-of-a-plugin-marker",
            "excerpt": {
              "ref": "plan.md#54-the-pom-of-a-plugin-marker",
              "heading": "5.4 The POM of a plugin marker",
              "paragraph": "Gradle's `java-gradle-plugin` lays a declaration's `displayName` and `description` on the marker's POM as conventions, in an `afterEvaluate` action of its own, and a `null` clears the convention that stood there. So the framework's defaults are laid after that action, once for each field:",
              "hash": "c74dc2d365e5"
            }
          }
        ],
        "defense": "Gradle lays a declaration's strings on the marker's POM once the script has run, and a missing one clears what stood there. An action added inside an `afterEvaluate` action runs after all of those, in either order of the plugins, so the defaults come last. A blank string counts as none. With no description anywhere, the marker's POM fails and names `spartanBuild.pom.description`, as every POM does.",
        "steps": [
          {
            "id": "publication-markers",
            "what": "Lay each marker's name and description after Gradle's own action, field by field, and say in the settings' KDoc that markers take them.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt"
            ],
            "check": "`GradlePluginModuleComponentTest` passes",
            "link": "plan.md#54-the-pom-of-a-plugin-marker"
          }
        ],
        "tests": [
          "component — `GradlePluginModuleComponentTest`, new: a declaration with both strings, one, none and a blank one, each field on its own, and a value of the script's that wins",
          "integration — `GradlePluginPublicationIntegrationTest`, new: the markers' POMs as a real build writes them"
        ],
        "risks": [
          "A default that a script lays on a marker's POM with `.convention(…)` is lost; a value set with `=` or `.set(…)` wins.",
          "A plugin's id outside the account's namespaces is found by Maven Central alone, which then refuses the whole upload. The README says which ids it takes."
        ],
        "source": "plan.md §5.4, §6.3, §6.15; `marker-pom-defaults.md` §3",
        "link": "plan.md#54-the-pom-of-a-plugin-marker"
      },
      "options": [
        {
          "id": "defaults-after",
          "name": "Defaults laid after Gradle's own action, field by field",
          "verdict": "accepted",
          "summary": "Once Gradle has laid the declaration's two strings on the marker's POM, the plugin lays its own defaults: the declaration's string where there is one, else the setting.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-pom-of-a-plugin-marker"
        },
        {
          "id": "into-declarations",
          "name": "The settings written into the declarations",
          "why": "In one of the two orders of the plugins Gradle has read them already.",
          "verdict": "declined",
          "summary": "Each declaration that lacks a string gets the setting's before Gradle reads it.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-pom-of-a-plugin-marker"
        },
        {
          "id": "with-xml",
          "name": "The text of the POM changed with `pom.withXml`",
          "why": "The model stays empty for whatever reads it, and the text would have to be looked for.",
          "verdict": "declined",
          "summary": "The finished POM is completed as text when it is written.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-pom-of-a-plugin-marker"
        },
        {
          "id": "both-required",
          "name": "A rule that every declaration states both",
          "why": "The fallback to the settings is what the issue asks for.",
          "verdict": "declined",
          "summary": "A declaration without a name or a description fails the build.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-pom-of-a-plugin-marker"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "A marker's name was taken from its plugin's declaration, and from `pom.name` where the declaration states none or a blank one."
          },
          {
            "state": "as-planned",
            "text": "A marker's description was taken the same way, with `pom.description` behind it. With neither, the POM is not generated and the failure names `spartanBuild.pom.description`."
          },
          {
            "state": "as-planned",
            "text": "A value the script set won over both, on one marker's POM or on every POM, and the other field kept its own source."
          }
        ],
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt"
        ],
        "commits": [
          "4a11c85"
        ]
      }
    },
    {
      "id": "release-metadata",
      "group": "Code",
      "name": "The release-metadata check of each kind",
      "system": "published-output-checks",
      "where": "`build-publishing`, `PublishedOutputs.kt`, `ChecksSettings.kt` and the release-metadata check",
      "gap": {
        "kind": "missing",
        "summary": "The check reads the metadata file of the publication `maven` and wants a library variant in it. A Gradle plugin module writes its file for `pluginMaven`, which the check does not look for. A catalog's one variant is of the category `platform`, so the check would find nothing to check, and the versions a catalog gives its consumers stand in its generated `.toml` file alone, which nothing reads. A plain search of that file for `-SNAPSHOT` would miss two forms a consumer reads as a snapshot, an escape and the shorthand `1.0-SNAPSHOT!!`, and Gradle gives a plugin neither a parser for it nor a model of its entries. The check's one setting, `strictPins`, is a rule for libraries: none lets a consumer allow such an entry in a catalog.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt:66-71` — the metadata file and the version, both of the publication `maven`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt:89` — the one task name it looks up",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt:72` — only variants of the category `library` are read",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt:83-87` — the search for a snapshot at a release version, in those variants",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyReleasableMetadata.kt:79-83` — no library variant is itself a finding",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt:112-120` — the check's settings: `strictPins` alone",
          "`research/catalog-version-forms.md:55-116` — every form in which Gradle writes a version",
          "`research/catalog-version-forms.md:133-145` — the two forms that hide a snapshot, both reproduced",
          "`research/catalog-version-forms.md:147-162` — the parsers and models a plugin can reach: none for this file"
        ],
        "source": "`catalog-version-forms.md` §3",
        "link": "research/catalog-version-forms.md#3-findings"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "At a release version, a catalog with a `-SNAPSHOT` version in any entry fails `verifyReleasableMetadata`.",
            "ref": "plan.md#56-the-release-metadata-check-of-a-catalog",
            "excerpt": {
              "ref": "plan.md#56-the-release-metadata-check-of-a-catalog",
              "heading": "5.6 The release-metadata check of a catalog",
              "paragraph": "What `verifyReleasableMetadata` holds a catalog to: the component's version in its module metadata is the published one; the release tag, where one is given, is one of the three accepted forms; and at a release version no entry of the catalog asks for a version that ends in `-SNAPSHOT`, unless the setting of 5.7 is off.",
              "hash": "3f1833b89d6d"
            }
          },
          {
            "text": "The setting `checks.releaseMetadata.failOnCatalogSnapshots`, `true` by default, turns that rule off.",
            "ref": "plan.md#57-the-setting",
            "excerpt": {
              "ref": "plan.md#57-the-setting",
              "heading": "5.7 The setting",
              "paragraph": "`spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots`, on `ReleaseMetadataSettings` in `M/ChecksSettings.kt`:",
              "hash": "4f862f5354ca"
            }
          },
          {
            "text": "The setting reaches version catalogs only.",
            "ref": "plan.md#57-the-setting",
            "excerpt": {
              "ref": "plan.md#57-the-setting",
              "heading": "5.7 The setting",
              "paragraph": "`spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots`, on `ReleaseMetadataSettings` in `M/ChecksSettings.kt`:",
              "hash": "4f862f5354ca"
            }
          },
          {
            "text": "`strictPins` is not held against a catalog's entries.",
            "ref": "plan.md#56-the-release-metadata-check-of-a-catalog",
            "excerpt": {
              "ref": "plan.md#56-the-release-metadata-check-of-a-catalog",
              "heading": "5.6 The release-metadata check of a catalog",
              "paragraph": "What `verifyReleasableMetadata` holds a catalog to: the component's version in its module metadata is the published one; the release tag, where one is given, is one of the three accepted forms; and at a release version no entry of the catalog asks for a version that ends in `-SNAPSHOT`, unless the setting of 5.7 is off.",
              "hash": "3f1833b89d6d"
            }
          },
          {
            "text": "A line of the catalog's file that the check does not know fails it.",
            "ref": "plan.md#56-the-release-metadata-check-of-a-catalog",
            "excerpt": {
              "ref": "plan.md#56-the-release-metadata-check-of-a-catalog",
              "heading": "5.6 The release-metadata check of a catalog",
              "paragraph": "What `verifyReleasableMetadata` holds a catalog to: the component's version in its module metadata is the published one; the release tag, where one is given, is one of the three accepted forms; and at a release version no entry of the catalog asks for a version that ends in `-SNAPSHOT`, unless the setting of 5.7 is off.",
              "hash": "3f1833b89d6d"
            }
          }
        ],
        "defense": "What is read is the file a consumer receives, not the script behind it. Gradle writes it in a few line forms and escapes nothing, so a strict reader can know them all and misread none. The file is read at every version and a snapshot is a finding at a release version only, so an unknown form shows in a daily build and not on the day of a release. A catalog may name a snapshot on purpose, which is why the rule can be turned off. That one setting is what this work adds beyond the issue's words.",
        "steps": [
          {
            "id": "catalog-reader",
            "what": "Write the reader of the file's lines, and the scan that finds the snapshots.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/CatalogReader.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableCatalogScan.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt"
            ],
            "check": "`CatalogReaderDeterministicTest` and `ReleasableCatalogScanComponentTest` pass",
            "link": "plan.md#68-mcatalogreaderkt-new"
          },
          {
            "id": "catalog-task",
            "what": "Give the check the catalog's file and texts of its own, each with the way out where there is one, and leave a library's path as it is.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyReleasableMetadata.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/CheckResults.kt"
            ],
            "check": "`VerifyReleasableMetadataComponentTest` passes, a library's assertions unchanged",
            "link": "plan.md#612-mverifyreleasablemetadatakt-changed"
          },
          {
            "id": "catalog-setting",
            "what": "Add the setting with its default, and its line in the API dump.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
              "build-publishing/api/build-publishing.api"
            ],
            "check": "`ChecksSettingsComponentTest` and the API check pass",
            "link": "plan.md#613-mcheckssettingskt-changed"
          },
          {
            "id": "checks-metadata",
            "what": "Read the metadata of the main publication of the module's kind.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/MetadataCheck.kt"
            ],
            "check": "`ChecksRegistrationComponentTest` passes",
            "link": "plan.md#65-mmetadatacheckkt-new"
          }
        ],
        "tests": [
          "deterministic — `CatalogReaderDeterministicTest`, new: every line form Gradle writes, and each unknown one refused by its line's number",
          "component — `ReleasableCatalogScanComponentTest`, new: a snapshot in each table, and what is no finding",
          "component — `VerifyReleasableMetadataComponentTest`, changed: a catalog's findings, their hints and the report",
          "integration — `ReleasableCatalogIntegrationTest`, new: six catalogs at `1.0.0`, with the setting on and off",
          "e2e — `VersionCatalogReleaseEndToEndTest`, new: a snapshot fails the release, and passes with the setting off"
        ],
        "risks": [
          "The reader knows the lines Gradle 9.7.1 writes. A form that a later Gradle adds stops the check at every version. The message names the line and the setting that lets the catalog out, with its versions unchecked meanwhile."
        ],
        "source": "plan.md §5.6, §5.7, §6.8 to §6.13; `catalog-version-forms.md` §3, §6",
        "link": "plan.md#56-the-release-metadata-check-of-a-catalog"
      },
      "options": [
        {
          "id": "line-reader",
          "name": "A strict reader of the lines Gradle writes, with the setting `failOnCatalogSnapshots`",
          "verdict": "accepted",
          "summary": "The published file is read line by line, one whole-line pattern for each table. A line of another form fails the check, and one setting turns the rule off.",
          "source": "plan.md §5.6, §5.7",
          "link": "plan.md#56-the-release-metadata-check-of-a-catalog"
        },
        {
          "id": "text-search",
          "name": "A search of the file for `-SNAPSHOT`",
          "why": "It misses a snapshot in the short form `1.0-SNAPSHOT!!`, takes an alias that ends so for a version, and lets a new form pass unread.",
          "verdict": "declined",
          "summary": "The check looks for the text `-SNAPSHOT` anywhere in the file.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-release-metadata-check-of-a-catalog"
        },
        {
          "id": "toml-parser",
          "name": "A TOML parser of the plugin's own",
          "why": "It is a fourth dependency of the published POM, or a parser repackaged into the jar, for a file of a handful of line forms.",
          "verdict": "declined",
          "summary": "The plugin carries a parser of the format and walks the parsed tables.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-release-metadata-check-of-a-catalog"
        },
        {
          "id": "gradle-parser",
          "name": "Gradle's own parser or the catalog's model",
          "why": "The parser is hidden from a plugin, and the model behind the task is an internal class.",
          "verdict": "declined",
          "summary": "The check reads the catalog through what Gradle itself uses for it.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-release-metadata-check-of-a-catalog"
        },
        {
          "id": "no-setting",
          "name": "The rule without a setting",
          "why": "Nothing but another plugin version would get out a catalog that names a snapshot on purpose.",
          "verdict": "declined",
          "summary": "A catalog that names a snapshot fails at every release version, with no way round it.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-setting"
        },
        {
          "id": "allow-name",
          "name": "The setting named `allowCatalogSnapshots`",
          "why": "Its default would be `false`, the one setting that turns a check on by a negative.",
          "verdict": "declined",
          "summary": "The same switch, read the other way round.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-setting"
        },
        {
          "id": "short-name",
          "name": "The setting named `failOnSnapshots`",
          "why": "It reads as if it reached a library's dependencies.",
          "verdict": "declined",
          "summary": "The same switch under a name that does not mention catalogs.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-setting"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/CatalogReader.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableCatalogScan.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyReleasableMetadata.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/CheckResults.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/MetadataCheck.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt",
          "build-publishing/api/build-publishing.api"
        ],
        "commits": [
          "79cef3a",
          "c0ed894",
          "4193e86"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "A catalog's check was given the TOML file its consumers receive. At a release version a `-SNAPSHOT` version in any of its tables fails the check, and the message names the setting that lets the catalog out."
          },
          {
            "state": "as-planned",
            "text": "`failOnCatalogSnapshots` was added, `true` by default. At `false` the check takes no file of the catalog, and still holds it to its version and its release tag."
          },
          {
            "state": "as-planned",
            "text": "The setting is asked for in a version catalog alone. The check of every other module takes no catalog's file and never reads the setting."
          },
          {
            "state": "as-planned",
            "text": "No pin of `strictPins` reaches a catalog's check. Every other module is held to its pins as before."
          },
          {
            "state": "amended",
            "text": "A line of a form the reader does not know fails the check at any version while the setting is on, and the message names the setting. The reader's patterns differ from the plan's in one point, so that a bundle or a `reject` list of thousands of entries is read too."
          }
        ],
        "changes": [
          {
            "what": "The repeated groups in the patterns of `CatalogReader` are possessive, `*+`, where the plan has `*`.",
            "why": "Java matches the plan's form by recursion, so a bundle or a `reject` list of thousands of entries ended in a stack overflow. The lines that match are the same.",
            "when": "The fixes after Quality Review 1",
            "ref": "4193e86",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "checks-by-kind",
      "group": "Code",
      "name": "The other checks and the API reference, by kind",
      "system": "published-output-checks",
      "where": "`build-publishing`, `Checks.kt` and `ApiDocs.kt`",
      "gap": {
        "kind": "missing",
        "summary": "Which checks a module gets depends on the Kotlin plugin alone, not on its kind. A catalog that applies Kotlin for its tests would get all five checks and the API reference on `check`, though it publishes no jar, no sources jar and no javadoc jar. A catalog without Kotlin has the task `check`, which signing brings, and would get nothing on it: no release-metadata check, and no POM generated. A Gradle plugin module has all three jars, under a library's task names, and passed in the roadmap's trial.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt:44` — the checks are registered with the Kotlin/JVM plugin",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt:68-70` — the checks that join `check`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt:53-59` — the API reference joins `check` with the same plugin",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:62-64` — `check` generates the POMs with the same plugin",
          "`research/README.md:30-33` — a plugin module's jars come from a library's tasks, and a catalog without Kotlin has `check`"
        ],
        "source": "the roadmap's findings §2",
        "link": "../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md#2-what-the-frameworks-publishing-plugin-has-to-add"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyReleasableMetadata` is registered in every module, as soon as the plugin is applied.",
            "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
            "excerpt": {
              "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
              "heading": "5.5 The checks and the API reference by kind",
              "paragraph": "\"Off\" for a check of the jar is what it is today for a check a setting switches off: the task is not part of `check`, is skipped when it is run by name, and builds none of its inputs. A catalog without Kotlin has none of the four tasks; a catalog with Kotlin has them, off.",
              "hash": "455e66940e2e"
            }
          },
          {
            "text": "The four checks of the jar run where the module's kind publishes a jar.",
            "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
            "excerpt": {
              "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
              "heading": "5.5 The checks and the API reference by kind",
              "paragraph": "\"Off\" for a check of the jar is what it is today for a check a setting switches off: the task is not part of `check`, is skipped when it is run by name, and builds none of its inputs. A catalog without Kotlin has none of the four tasks; a catalog with Kotlin has them, off.",
              "hash": "455e66940e2e"
            }
          },
          {
            "text": "The API reference is off in a version catalog unless its script turns it on.",
            "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
            "excerpt": {
              "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
              "heading": "5.5 The checks and the API reference by kind",
              "paragraph": "\"Off\" for a check of the jar is what it is today for a check a setting switches off: the task is not part of `check`, is skipped when it is run by name, and builds none of its inputs. A catalog without Kotlin has none of the four tasks; a catalog with Kotlin has them, off.",
              "hash": "455e66940e2e"
            }
          },
          {
            "text": "A library keeps its tasks and their part in `check`.",
            "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
            "excerpt": {
              "ref": "plan.md#55-the-checks-and-the-api-reference-by-kind",
              "heading": "5.5 The checks and the API reference by kind",
              "paragraph": "\"Off\" for a check of the jar is what it is today for a check a setting switches off: the task is not part of `check`, is skipped when it is run by name, and builds none of its inputs. A catalog without Kotlin has none of the four tasks; a catalog with Kotlin has them, off.",
              "hash": "455e66940e2e"
            }
          }
        ],
        "defense": "A catalog may have no Kotlin, so the release-metadata check cannot wait for the Kotlin plugin. A check that is off for a module's kind behaves as one a setting switches off does today: it is not part of `check`, is skipped when it is run by name, and builds nothing it would read. A Gradle plugin module gets every check and the API reference of a library.",
        "steps": [
          {
            "id": "checks-outputs",
            "what": "Split what is read of a module's metadata from what is read of its jars.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt"
            ],
            "check": "`ChecksRegistrationComponentTest` passes",
            "link": "plan.md#64-mpublishedoutputskt-changed"
          },
          {
            "id": "checks-metadata",
            "what": "Register the release-metadata check in every module, and generate the POMs on `check` in every module.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/MetadataCheck.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt"
            ],
            "check": "`ChecksRegistrationComponentTest` passes",
            "link": "plan.md#65-mmetadatacheckkt-new"
          },
          {
            "id": "checks-jar",
            "what": "Switch the four checks of the jar by the kind, with no input while they are off.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt"
            ],
            "check": "`ChecksRegistrationComponentTest` passes, a library's assertions word for word",
            "link": "plan.md#66-mcheckskt-changed"
          },
          {
            "id": "checks-reference",
            "what": "Turn the API reference off by default in a kind without a jar.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocsSettings.kt"
            ],
            "check": "`VersionCatalogModuleComponentTest` passes",
            "link": "plan.md#67-mapidocskt-changed"
          }
        ],
        "tests": [
          "component — `ChecksRegistrationComponentTest`, changed: which check is there with which plugin, and a library's part in `check` as before",
          "component — `VersionCatalogModuleComponentTest`, new: no footer needed, the reference skipped, and the four checks out of `check`",
          "integration — `BuildFeaturesIntegrationTest`, changed: both new kinds beside two libraries, with isolated projects and a stored configuration cache"
        ],
        "risks": [
          "`check` in a Gradle plugin module is as heavy as a library's: it makes the API reference, which needs the sources documented.",
          "`check` leaves out the logging-backend and umbrella checks where a value source gives their setting. That is a defect of `1.0.0` and `1.0.1`, which this change leaves as it is and records as a follow-up."
        ],
        "source": "plan.md §5.5, §6.4 to §6.7",
        "link": "plan.md#55-the-checks-and-the-api-reference-by-kind"
      },
      "options": [
        {
          "id": "by-lazy-kind",
          "name": "Registered as the plugins are applied, and switched by the kind",
          "verdict": "accepted",
          "summary": "The release-metadata check comes with the publishing plugin, and the four checks of the jar with the Kotlin plugin, as today. The kind then switches the four on or off.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-checks-and-the-api-reference-by-kind"
        },
        {
          "id": "after-script",
          "name": "Registered by kind once the script has run",
          "why": "A script could not name the tasks in its own text, which it can today.",
          "verdict": "declined",
          "summary": "Nothing is registered until the kind is certain, and a module gets just the tasks of its kind.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-checks-and-the-api-reference-by-kind"
        },
        {
          "id": "all-everywhere",
          "name": "All five tasks in every module",
          "why": "A catalog would list four checks that can never run.",
          "verdict": "declined",
          "summary": "The five tasks come with the publishing plugin, whatever the module is.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-checks-and-the-api-reference-by-kind"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`verifyReleasableMetadata` was registered as soon as the publishing plugin is applied, with Kotlin and without. It is part of `check` and runs before every publication, a marker's included. `check` generates the POMs in every module too."
          },
          {
            "state": "as-planned",
            "text": "The four checks of the jar still come with the Kotlin plugin, and the kind switches them. A Gradle plugin module has them as a library does. In a catalog with Kotlin they are out of `check`, are skipped when run by name and build nothing, and a catalog without Kotlin has none of them."
          },
          {
            "state": "as-planned",
            "text": "Dokka's publication was turned off by default in a catalog and the reference left out of `check`, so a catalog needs no footer. A script that sets `enabled` to `true` on that publication wins."
          },
          {
            "state": "as-planned",
            "text": "A library kept its five tasks, their group and their part in `check`, in either order of the plugins."
          }
        ],
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/MetadataCheck.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt"
        ],
        "commits": [
          "c0ed894"
        ]
      }
    },
    {
      "id": "kind-tests",
      "group": "Tests",
      "name": "Tests of the two kinds",
      "system": "publishing-plugin",
      "where": "`build-publishing`, its test sets",
      "gap": {
        "kind": "missing",
        "summary": "The tests hold the plugin to refusing both kinds. No test publishes a Gradle plugin module or a version catalog through it, reads a marker's POM, or gives the release-metadata check a catalog's file.",
        "evidence": [
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt:56-63` — both kinds are rejected, whichever plugin comes first",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt:65-70` — a Gradle plugin written in Kotlin is rejected",
          "`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt:72-78` — a version catalog is rejected",
          "`research/README.md:277-280` — no trial published either kind through the publishing plugin itself, and none signed or uploaded anything"
        ],
        "source": "#78",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Component tests hold the publications, the checks and the refusals of each kind.",
            "ref": "plan.md#92-component",
            "excerpt": {
              "ref": "plan.md#92-component",
              "heading": "9.2 Component",
              "paragraph": "`T/component/build/publishing/`; modules evaluated in memory.",
              "hash": "6f6c852edf7c"
            }
          },
          {
            "text": "Nested builds publish a Gradle plugin module and a version catalog to a file repository.",
            "ref": "plan.md#94-integration",
            "excerpt": {
              "ref": "plan.md#94-integration",
              "heading": "9.4 Integration",
              "paragraph": "`T/integration/build/publishing/`; one sample and as few builds as serve for each class.",
              "hash": "d43499369936"
            }
          },
          {
            "text": "A consumer's build takes a signed release of each kind in the e2e set.",
            "ref": "plan.md#95-end-to-end",
            "excerpt": {
              "ref": "plan.md#95-end-to-end",
              "heading": "9.5 End to end",
              "paragraph": "`A/e2e/build/acceptance/`; the framework taken from its own publication to a file repository, by alias from the published catalog; `LibraryReleaseEndToEndTest` is the model.",
              "hash": "cedba333d4fa"
            }
          },
          {
            "text": "A module with `kotlin-dsl` is built in the e2e set.",
            "ref": "plan.md#95-end-to-end",
            "excerpt": {
              "ref": "plan.md#95-end-to-end",
              "heading": "9.5 End to end",
              "paragraph": "`A/e2e/build/acceptance/`; the framework taken from its own publication to a file repository, by alias from the published catalog; `LibraryReleaseEndToEndTest` is the model.",
              "hash": "cedba333d4fa"
            }
          }
        ],
        "defense": "The names that are Gradle's own and the refusals' texts are held in memory, where a case costs little. Nested builds show what only files can: what each kind puts into a repository, and that the configuration cache and isolated projects stay on. The e2e set shows that a consumer can use what was published. That a library sees no change is shown by assertions that stay as they are.",
        "steps": [
          {
            "id": "kind-support",
            "what": "Give the tests an in-memory module of each kind, and stand-ins for the two plugins they cannot have.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/InMemoryLibraries.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/StubPlugins.kt",
              "build-publishing/src/test/resources/META-INF/gradle-plugins/"
            ],
            "check": "the component tests of the kinds run on them",
            "link": "plan.md#97-test-support"
          },
          {
            "id": "nested-plugin",
            "what": "Publish Gradle plugin modules to a file repository in a nested build.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-publishing:integrationTest`",
            "link": "plan.md#94-integration"
          },
          {
            "id": "nested-catalog",
            "what": "Do the same for a catalog, and hold its rule at a release version.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableCatalogIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-publishing:integrationTest`",
            "link": "plan.md#94-integration"
          },
          {
            "id": "acceptance-plugin",
            "what": "Publish a signed Gradle plugin, and apply it by its id in a consumer's build.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/GradlePluginReleaseEndToEndTest.kt"
            ],
            "check": "`./gradlew :acceptance-tests:e2eTest`",
            "link": "plan.md#95-end-to-end"
          },
          {
            "id": "acceptance-catalog",
            "what": "Publish a signed catalog, and import it in a consumer's build.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/VersionCatalogReleaseEndToEndTest.kt"
            ],
            "check": "`./gradlew :acceptance-tests:e2eTest`",
            "link": "plan.md#95-end-to-end"
          }
        ],
        "tests": [
          "component — four new classes and five changed",
          "deterministic — `CatalogReaderDeterministicTest`, new, and `CheckResultsDeterministicTest`, changed",
          "gating — `RefusalsGatingTest`, `PluginAppliesGatingTest` and `PublishedPluginGatingTest`, changed",
          "integration — three new classes and two changed",
          "e2e — three new classes, and `RootScriptsEndToEndTest` with the new refusal texts"
        ],
        "risks": [
          "The sets that start nested builds take longer. They are timed before and after, and the documented time is corrected where it no longer holds.",
          "The e2e builds need Maven Central, which may answer 429, and one more class needs the Gradle Plugin Portal.",
          "No test shows that Maven Central takes either kind from this plugin; the first release does."
        ],
        "source": "plan.md §9, §10",
        "link": "plan.md#9-test-plan"
      },
      "options": [
        {
          "id": "kotlin-dsl-e2e",
          "name": "The sets of the plugin's own module, and the e2e set for a consumer and for `kotlin-dsl`",
          "verdict": "accepted",
          "summary": "The module's own sets hold each kind in memory and in nested builds. The e2e set takes a signed release as a consumer does, and builds the module with `kotlin-dsl`.",
          "source": "plan.md §9.5",
          "link": "plan.md#95-end-to-end"
        },
        {
          "id": "kotlin-dsl-integration",
          "name": "The module with `kotlin-dsl` among the nested builds of the plugin's own module",
          "why": "`kotlin-dsl` is on the Gradle Plugin Portal alone, and cannot share the class path that a nested build there injects.",
          "verdict": "declined",
          "summary": "The integration set of `build-publishing` builds that module too, with the plugin under test on its class path.",
          "source": "plan.md §9.5",
          "link": "plan.md#95-end-to-end"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ModuleKindComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/GradlePluginModuleComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VersionCatalogModuleComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/InMemoryLibraries.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/StubPlugins.kt",
          "build-publishing/src/test/resources/META-INF/gradle-plugins/",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CatalogReaderDeterministicTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ReleasableCatalogScanComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyReleasableMetadataComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CheckResultsDeterministicTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksSettingsComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableCatalogIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/GradlePluginReleaseEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/VersionCatalogReleaseEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/PublishedModuleSample.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt"
        ],
        "commits": [
          "c846ce2",
          "4a11c85",
          "79cef3a",
          "c0ed894",
          "2c6376d",
          "640f719",
          "acdf41a",
          "975f5d9",
          "4193e86",
          "61e4409",
          "b084912"
        ],
        "changes": [
          {
            "what": "The test support has a value source the plan does not list: `TrueSource` and `trueFromValueSource` in `InMemoryLibraries.kt`.",
            "why": "Two component classes give a setting by a value source, which Gradle treats apart from a value that a script sets.",
            "when": "The checks and the API reference by kind stage",
            "ref": "c0ed894",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`UnsupportedModuleComponentTest` has two cases more than the plan lists: a precompiled script outside the module's directory, which the message names by its file name, and a script in a module without the plugin that makes plugins of scripts, which is accepted.",
            "why": "The plan fixes that wording and says what is refused, and none of the cases it lists held either.",
            "when": "The kinds and the refusals stage",
            "ref": "c846ce2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`CatalogReaderDeterministicTest`, `GradlePluginModuleComponentTest`, `RefusalsGatingTest` and `PluginAppliesGatingTest` hold cases the plan does not list: more lines the reader refuses and lists of 5,000 entries, a plugin module's stated coordinates and its metadata check, a refused catalog, and the description in a marker's POM.",
            "why": "Each case holds something the design says and the listed cases leave untested.",
            "when": "Implementation and the two remediations",
            "ref": "final-implementation.md#deviations",
            "link": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "text": "The component tests held the publications, the checks and the refusals of each kind, with deterministic and gating tests beside them. Five test classes hold cases the plan does not list, and the test support holds one value source more; no class was added that the plan does not name. Some of the cases came after the two Quality Reviews: a plugin module's metadata check and stated coordinates, a refused catalog, lists of thousands of entries, and a plugin module with a `.gradle.kts` file in its main sources and without `kotlin-dsl`, which is accepted. A library's assertions stayed as they were.",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Five test classes hold cases the plan does not list (sections 9.1 to 9.3). Each case holds something the design says and the listed cases leave untested. There is no test class that the plan does not name. · `CatalogReaderDeterministicTest`. The reader refuses every line it does not know (section 6.8), so the class has more such lines than the plan: a tab in a value, single quotation marks, a trailing comma, an empty `reject`, a comment after a value, an entry without its spaces or with one before it, an alias with a dot, an entry under no table, and a line that ends in a carriage return. It …",
              "hash": "5462b166245f"
            }
          },
          {
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "text": "The nested builds published both kinds to a directory, held six catalogs to the snapshot rule at `1.0.0`, and reused the configuration cache with isolated projects. The integration set passed with 81 tests in 2 min 16 s, against 64 in 2 min 15 s before. The documented time of a first run, about half an hour, stayed, and no first run was measured.",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "On 2026-12-27, at version `1.1.0`, each command with `--max-workers=2` on Linux, with the nested builds' downloads already in place:",
              "hash": "23e20a1f01a8"
            }
          },
          {
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "text": "A consumer's build applied a signed plugin by its id, and another imported a signed catalog in its settings. The e2e and nonfunctional sets passed with 85 and 3 tests in 4 min 3 s, against 72 and 3 in 4 min 5 s before.",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "On 2026-12-27, at version `1.1.0`, each command with `--max-workers=2` on Linux, with the nested builds' downloads already in place:",
              "hash": "23e20a1f01a8"
            }
          },
          {
            "state": "as-planned",
            "text": "A module with `kotlin-dsl` whose plugin is a class passed `check` and was published with its marker. One with a precompiled script was refused, with a message that names the script."
          }
        ]
      }
    },
    {
      "id": "documents",
      "group": "Documents",
      "name": "The README, the plugin's KDoc and the changelog",
      "system": "publishing-plugin",
      "where": "`README.md`, `BuildPublishingPlugin.kt`, `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README and the plugin's KDoc say that the plugin publishes a Kotlin/JVM library and nothing else. The README names a Gradle plugin and a version catalog among what it does not publish. The changelog has nothing under [Unreleased].",
        "evidence": [
          "`README.md:476-478` — what the plugin does not publish",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt:30-31` — a module that is not a Kotlin/JVM library fails",
          "`CHANGELOG.md:9` — [Unreleased], empty"
        ],
        "source": "#78",
        "link": "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README shows the script of a Gradle plugin module.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "The texts below are drafts, to be fitted to each file. Each place is given by its line at the baseline.",
              "hash": "b6bfa524e6b3"
            }
          },
          {
            "text": "The README shows the script of a version catalog, with the setting that turns its rule off.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "The texts below are drafts, to be fitted to each file. Each place is given by its line at the baseline.",
              "hash": "b6bfa524e6b3"
            }
          },
          {
            "text": "The README names every module the plugin refuses.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "The texts below are drafts, to be fitted to each file. Each place is given by its line at the baseline.",
              "hash": "b6bfa524e6b3"
            }
          },
          {
            "text": "The project site names the three kinds the plugin publishes.",
            "ref": "plan.md#81-the-documents-that-move",
            "excerpt": {
              "ref": "plan.md#81-the-documents-that-move",
              "heading": "8.1 The documents that move",
              "paragraph": "The texts below are drafts, to be fitted to each file. Each place is given by its line at the baseline.",
              "hash": "b6bfa524e6b3"
            }
          }
        ],
        "defense": "A test builds every script of the README as a module of its own, so each new one has to work as it stands. Where the README, the settings' KDoc and the project site speak of a library alone, they now say what holds for every module and what for a kind. The POM's description of `build-publishing` changes with them.",
        "steps": [
          {
            "id": "prose-readme",
            "what": "Show the script of each new kind, say what each publishes and is checked for, and rewrite what the plugin does not publish.",
            "files": [
              "README.md"
            ],
            "check": "`ReadmeSnippetsEndToEndTest` builds the new scripts",
            "link": "plan.md#81-the-documents-that-move"
          },
          {
            "id": "prose-version",
            "what": "Write the changelog's section for `1.1.0`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "`ReleaseDocumentsGatingTest` passes",
            "link": "plan.md#81-the-documents-that-move"
          },
          {
            "id": "prose-site",
            "what": "Change the project site's line on the plugin, and the description in the module's POM.",
            "files": [
              "website/index.html",
              "build-publishing/build.gradle.kts"
            ],
            "check": "`PublishedPluginGatingTest` passes with the new description",
            "link": "plan.md#81-the-documents-that-move"
          }
        ],
        "tests": [
          "e2e — `ReadmeSnippetsEndToEndTest`, unchanged: it builds the README's new scripts",
          "gating — `PublishedPluginGatingTest`, changed: the POM's description"
        ],
        "risks": [
          "From the merge until the release of `1.1.0`, the README and the project site describe a version Maven Central does not serve yet."
        ],
        "source": "plan.md §8, §8.1; consequences.md §2",
        "link": "plan.md#81-the-documents-that-move"
      },
      "options": [
        {
          "id": "a-script-for-each-kind",
          "name": "A script for each new kind in the README, and `kotlin-dsl` in prose",
          "verdict": "accepted",
          "summary": "Two new bullets, each with a whole build script, and a passage on `kotlin-dsl` beside the first.",
          "source": "plan.md §8.1",
          "link": "plan.md#81-the-documents-that-move"
        },
        {
          "id": "a-script-for-kotlin-dsl",
          "name": "A script for a module with `kotlin-dsl` too",
          "why": "The README's test would build it beside the JVM library plugin, and the two together are not part of this work.",
          "verdict": "declined",
          "summary": "A third script shows a module with `kotlin-dsl`.",
          "source": "plan.md §8.1",
          "link": "plan.md#81-the-documents-that-move"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocsSettings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt",
          "README.md",
          "CHANGELOG.md",
          "website/index.html",
          "build-publishing/build.gradle.kts",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt"
        ],
        "commits": [
          "4a11c85",
          "79cef3a",
          "c0ed894",
          "acdf41a",
          "975f5d9",
          "e1b8704",
          "c73a36b"
        ],
        "statements": [
          {
            "text": "The README got a section on a Gradle plugin module with its script. It says what is published, where a marker's name and description come from, and when a module with `kotlin-dsl` is published as it is.",
            "state": "as-planned"
          },
          {
            "text": "The README got a section on a version catalog with its script, and the one line that sets `failOnCatalogSnapshots` to `false`. The settings table has a row for that setting.",
            "state": "as-planned"
          },
          {
            "text": "The README's list of what the plugin does not publish was rewritten. It names each kind of module that is refused, a plugin module with `com.gradle.plugin-publish` or a precompiled script plugin, and a module that is a plugin and a catalog at once. It also names three that the plan's text left out: a plugin module that declares no plugin, one with `automatedPublishing` set to `false`, and one with a publication beside Gradle's own. It says that each refusal names what the module is and, where there is a way out, what to do.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Five test classes hold cases the plan does not list (sections 9.1 to 9.3). Each case holds something the design says and the listed cases leave untested. There is no test class that the plan does not name. · `CatalogReaderDeterministicTest`. The reader refuses every line it does not know (section 6.8), so the class has more such lines than the plan: a tab in a value, single quotation marks, a trailing comma, an empty `reject`, a comment after a value, an entry without its spaces or with one before it, an alias with a dot, an entry under no table, and a line that ends in a carriage return. It …",
              "hash": "5462b166245f"
            }
          },
          {
            "text": "The project site's line on the plugin names a library, a Gradle plugin and a version catalog, and says which of them go with their sources and API reference. The POM's description of `build-publishing` names the three as well.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The README's list of refused modules has three cases more than the plan's text: a plugin module with `automatedPublishing` set to `false`, one that declares no plugin, and one with a publication beside Gradle's own.",
            "why": "A reader would else take these modules for published.",
            "when": "Implementation and remediation",
            "ref": "975f5d9",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The KDoc of the Java-floor and logging-backend checks, their scans, `LoggingBackendSettings`, the POM's licence, developer and organization blocks and `ApiDocsSettings` says \"module\" where the plan leaves \"library\".",
            "why": "These contracts hold for a Gradle plugin module too, and those of the POM for a version catalog as well.",
            "when": "The Document step",
            "ref": "e4af66b",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "landed-record",
      "group": "Documents",
      "name": "The publishing plugin's record",
      "system": "publishing-plugin",
      "where": "`consequences.md` of #8",
      "gap": {
        "kind": "debt",
        "summary": "The record of #8 says that MyGameServer has to drop `kotlin-dsl` before it can apply the plugin, because the plugin refuses a Gradle plugin module. Once the plugin takes one that has Kotlin, that reason no longer holds as written. What the record should say follows from the answer on `kotlin-dsl`.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md:133` — the refusal, as MyGameServer meets it"
        ],
        "source": "#8's consequences §3",
        "link": "../1-jvm-build-framework/8-publishing-plugin/consequences.md#3-adoption"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The roadmap's two passages on this unit say that one setting is added.",
            "ref": "plan.md#82-the-landed-documents",
            "excerpt": {
              "ref": "plan.md#82-the-landed-documents",
              "heading": "8.2 The landed documents",
              "paragraph": "The roadmap, `../65-roadmap-after-1-0-0/architecture.md`: three passages, amended in place, since they state what this unit adds.",
              "hash": "fc22aaee70e2"
            }
          },
          {
            "text": "The roadmap's non-goal says that a module with `com.gradle.plugin-publish` is refused.",
            "ref": "plan.md#82-the-landed-documents",
            "excerpt": {
              "ref": "plan.md#82-the-landed-documents",
              "heading": "8.2 The landed documents",
              "paragraph": "The roadmap, `../65-roadmap-after-1-0-0/architecture.md`: three passages, amended in place, since they state what this unit adds.",
              "hash": "fc22aaee70e2"
            }
          },
          {
            "text": "The framework's design gets a dated note on the two kinds.",
            "ref": "plan.md#82-the-landed-documents",
            "excerpt": {
              "ref": "plan.md#82-the-landed-documents",
              "heading": "8.2 The landed documents",
              "paragraph": "The roadmap, `../65-roadmap-after-1-0-0/architecture.md`: three passages, amended in place, since they state what this unit adds.",
              "hash": "fc22aaee70e2"
            }
          }
        ],
        "defense": "The record of #8 stays as it is. MyGameServer's module still has to drop `kotlin-dsl` before it can apply the plugin, now because it declares no plugin. What has to change is elsewhere: the roadmap says that this unit adds no setting, and it adds one. The note in the framework's design is written once the change is built, since it says what was built.",
        "steps": [
          {
            "id": "prose-design",
            "what": "Amend the roadmap's three passages, and add the dated note to the framework's design.",
            "files": [
              "docs/plans/65-roadmap-after-1-0-0/architecture.md",
              "docs/plans/1-jvm-build-framework/architecture.md"
            ],
            "check": "read against the change as built",
            "link": "plan.md#82-the-landed-documents"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §8.2; consequences.md §3, §6",
        "link": "plan.md#82-the-landed-documents"
      },
      "options": [
        {
          "id": "amend-the-roadmap",
          "name": "The roadmap's passages amended in place, and a dated note in the framework's design",
          "verdict": "accepted",
          "summary": "Three passages of the roadmap say what this unit now adds and refuses, and the framework's design gets a callout under its list of supported modules.",
          "source": "plan.md §8.2",
          "link": "plan.md#82-the-landed-documents"
        },
        {
          "id": "notes-alone",
          "name": "Dated notes in both documents",
          "why": "The roadmap's passages state what this unit adds, so they have to say it themselves.",
          "verdict": "declined",
          "summary": "The passages stay as written, and a dated note beside each says what changed.",
          "source": "plan.md §8.2",
          "link": "plan.md#82-the-landed-documents"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The roadmap's table of surfaces and its list of units say that no plugin id and no task name is added, and that one setting is. The unit's row links to #78.",
            "state": "as-planned"
          },
          {
            "text": "The roadmap's non-goal says that a module with `com.gradle.plugin-publish` is refused, as one without Kotlin is, each with an error that says why.",
            "state": "as-planned"
          },
          {
            "text": "The framework's design got a note dated 2026-12-27 under its supported modules: from `1.1.0` the plugin also publishes a Gradle plugin module written in Kotlin and a version catalog.",
            "state": "as-planned"
          }
        ],
        "files": [
          "docs/plans/65-roadmap-after-1-0-0/architecture.md",
          "docs/plans/1-jvm-build-framework/architecture.md"
        ],
        "commits": [
          "acdf41a"
        ]
      }
    },
    {
      "id": "version",
      "group": "Release",
      "name": "The framework line's next version",
      "system": "publishing-plugin",
      "where": "`gradle.properties` and the catalog's coordinate in `README.md`",
      "gap": {
        "kind": "missing",
        "summary": "The change is a feature release: two kinds of module publish where the build failed before. The framework line stands at `1.0.1`, a fix release with no tag yet. `build-logic`'s own convention publishes this release, as it published `1.0.0`, and #79 waits for `build-publishing` from it on Maven Central.",
        "evidence": [
          "`gradle.properties:6` — the framework line at `1.0.1`",
          "`CHANGELOG.md:11` — 1.0.1, dated 2026-12-26",
          "no tag `1.0.1` on GitHub, read on 2026-12-27",
          "#79 — needs the release of `io.github.spartanlaboratories:build-publishing`"
        ],
        "source": "the roadmap §10.2",
        "link": "../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The framework's version moves from `1.0.1` to `1.1.0`, a feature release.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "`1.0.1` to `1.1.0`, a feature release (R-150 (Versioning)): two kinds of module and one setting are added, and nothing a library publishes today changes. `gradle.properties:6`, the README's coordinate and the CHANGELOG's section move in the same change, which `ReleaseDocumentsGatingTest` holds. The framework's modules share the version; the markers' line (`markersVersion`) does not move.",
              "hash": "67452afe82fb"
            }
          },
          {
            "text": "The markers' version does not move.",
            "ref": "plan.md#83-the-version",
            "excerpt": {
              "ref": "plan.md#83-the-version",
              "heading": "8.3 The version",
              "paragraph": "`1.0.1` to `1.1.0`, a feature release (R-150 (Versioning)): two kinds of module and one setting are added, and nothing a library publishes today changes. `gradle.properties:6`, the README's coordinate and the CHANGELOG's section move in the same change, which `ReleaseDocumentsGatingTest` holds. The framework's modules share the version; the markers' line (`markersVersion`) does not move.",
              "hash": "67452afe82fb"
            }
          },
          {
            "text": "The release of `1.1.0` is a step of its own.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A Kotlin Multiplatform module, which is [#15][i15]'s, and a platform, the roadmap's `platform-modules`. · A Gradle plugin module without Kotlin, one with `com.gradle.plugin-publish`, one with a precompiled script plugin and a module of two kinds: each is refused with a message of its own (5.8), and accepting one later is an addition. · This repository's own modules on the plugin, which is [#79][i79]'s: `buildframework.publication` and the script of `build-catalog` stay as they are, and build `1.1.0` as they built `1.0.0`. · The release of `1.1.0`, a step of its own. · A kind of module that a …",
              "hash": "2e6db8cba5e3"
            }
          }
        ],
        "defense": "Two kinds of module and one setting are added, and nothing that a library publishes today changes. `1.0.1` has been released since the gap was written, so `1.1.0` is a release of its own after it. The change itself publishes nothing.",
        "steps": [
          {
            "id": "prose-version",
            "what": "Move the version, the README's coordinate of the catalog and the changelog together.",
            "files": [
              "gradle.properties",
              "README.md",
              "CHANGELOG.md"
            ],
            "check": "`ReleaseDocumentsGatingTest` holds the three to one version",
            "link": "plan.md#83-the-version"
          }
        ],
        "tests": [
          "gating — `ReleaseDocumentsGatingTest` of `build-logic`, unchanged: the README's coordinate and the changelog's section are at the version"
        ],
        "risks": [
          "#79 can start only once `1.1.0` is on Maven Central."
        ],
        "source": "plan.md §8.3, §1",
        "link": "plan.md#83-the-version"
      },
      "options": [
        {
          "id": "feature-release",
          "name": "`1.1.0`, a feature release of the framework's modules",
          "verdict": "accepted",
          "summary": "The framework's four modules move together, and the changelog gets a section of its own.",
          "source": "plan.md §8.3",
          "link": "plan.md#83-the-version"
        },
        {
          "id": "fix-release",
          "name": "`1.0.2`, a fix release",
          "why": "Two kinds of module and one setting are added.",
          "verdict": "declined",
          "summary": "The next number after `1.0.1`, as for a repair.",
          "source": "plan.md §8.3",
          "link": "plan.md#83-the-version"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The framework's version was moved from `1.0.1` to `1.1.0` in `gradle.properties`, together with the catalog's coordinate in the README and a changelog section for `1.1.0`.",
            "state": "as-planned"
          },
          {
            "text": "`markersVersion` stayed at `1.0.0`.",
            "state": "as-planned"
          },
          {
            "text": "The change released nothing. The release of `1.1.0` is still to be made, as a step of its own.",
            "state": "as-planned"
          }
        ],
        "files": [
          "gradle.properties",
          "README.md",
          "CHANGELOG.md"
        ],
        "commits": [
          "acdf41a"
        ]
      }
    },
    {
      "id": "other-forms",
      "group": "Left for later",
      "name": "Other forms of a Gradle plugin module",
      "system": "publishing-plugin",
      "where": "`build-publishing`, `SupportedModule.kt`",
      "gap": {
        "kind": "missing",
        "summary": "Two forms of a Gradle plugin module stay outside this change. One without Kotlin has nothing its API reference could be made from: it stays refused, with an error that says why. One that applies `com.gradle.plugin-publish` is published in another form, with jars that plugin makes, and is not covered. That plugin applies `java-gradle-plugin` itself, so such a module looks like the kind that is taken unless it is told apart. No build of the organization has either form, and neither was tried with the publishing plugin.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:27` — a module without the Kotlin/JVM plugin is refused",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:274-278` — both stated as no goal of the roadmap",
          "#78 — both stated in the issue's scope",
          "`research/README.md:151-153` — `com.gradle.plugin-publish` applies `java-gradle-plugin` and `maven-publish` itself"
        ],
        "source": "the roadmap's findings §5",
        "link": "../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md#5-gaps"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A module that applies `com.gradle.plugin-publish` is refused, with an error that names that plugin.",
            "ref": "plan.md#58-what-is-refused",
            "excerpt": {
              "ref": "plan.md#58-what-is-refused",
              "heading": "5.8 What is refused",
              "paragraph": "`requireSupportedModule()` runs first in the publishing plugin's `afterEvaluate` action, as today, and one refusal stops everything after it, so a refused module fails with one error. It returns the kind. Each case has a reason of its own, and the first that holds, in this order, is the one reported:",
              "hash": "a260465b546b"
            }
          },
          {
            "text": "A module that is a Gradle plugin and a version catalog at once is refused.",
            "ref": "plan.md#58-what-is-refused",
            "excerpt": {
              "ref": "plan.md#58-what-is-refused",
              "heading": "5.8 What is refused",
              "paragraph": "`requireSupportedModule()` runs first in the publishing plugin's `afterEvaluate` action, as today, and one refusal stops everything after it, so a refused module fails with one error. It returns the kind. Each case has a reason of its own, and the first that holds, in this order, is the one reported:",
              "hash": "a260465b546b"
            }
          },
          {
            "text": "A Gradle plugin module without Kotlin stays refused.",
            "ref": "plan.md#58-what-is-refused",
            "excerpt": {
              "ref": "plan.md#58-what-is-refused",
              "heading": "5.8 What is refused",
              "paragraph": "`requireSupportedModule()` runs first in the publishing plugin's `afterEvaluate` action, as today, and one refusal stops everything after it, so a refused module fails with one error. It returns the kind. Each case has a reason of its own, and the first that holds, in this order, is the one reported:",
              "hash": "a260465b546b"
            }
          },
          {
            "text": "A Gradle plugin module that declares no plugin is refused.",
            "ref": "plan.md#58-what-is-refused",
            "excerpt": {
              "ref": "plan.md#58-what-is-refused",
              "heading": "5.8 What is refused",
              "paragraph": "`requireSupportedModule()` runs first in the publishing plugin's `afterEvaluate` action, as today, and one refusal stops everything after it, so a refused module fails with one error. It returns the kind. Each case has a reason of its own, and the first that holds, in this order, is the one reported:",
              "hash": "a260465b546b"
            }
          },
          {
            "text": "A Kotlin Multiplatform module stays refused.",
            "ref": "plan.md#58-what-is-refused",
            "excerpt": {
              "ref": "plan.md#58-what-is-refused",
              "heading": "5.8 What is refused",
              "paragraph": "`requireSupportedModule()` runs first in the publishing plugin's `afterEvaluate` action, as today, and one refusal stops everything after it, so a refused module fails with one error. It returns the kind. Each case has a reason of its own, and the first that holds, in this order, is the one reported:",
              "hash": "a260465b546b"
            }
          },
          {
            "text": "A platform stays refused.",
            "ref": "plan.md#58-what-is-refused",
            "excerpt": {
              "ref": "plan.md#58-what-is-refused",
              "heading": "5.8 What is refused",
              "paragraph": "`requireSupportedModule()` runs first in the publishing plugin's `afterEvaluate` action, as today, and one refusal stops everything after it, so a refused module fails with one error. It returns the kind. Each case has a reason of its own, and the first that holds, in this order, is the one reported:",
              "hash": "a260465b546b"
            }
          }
        ],
        "defense": "Every one of these modules is refused today, and accepting one later is an addition. Some would do harm without a word of their own. A plugin module that declares no plugin would release what nobody can apply by its id, and one with Gradle's automated publishing off would publish nothing and pass. A module with `com.gradle.plugin-publish` would carry a javadoc jar that is not the API reference.",
        "steps": [
          {
            "id": "kind-refusals",
            "what": "Ask the ten cases in their order, each with its text.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt"
            ],
            "check": "`UnsupportedModuleComponentTest` holds each text letter for letter",
            "link": "plan.md#62-msupportedmodulekt-changed"
          },
          {
            "id": "kind-tests",
            "what": "Take the new texts into the tests that hold them.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt"
            ],
            "check": "the component, gating and e2e sets pass",
            "link": "plan.md#92-component"
          }
        ],
        "tests": [
          "component — `UnsupportedModuleComponentTest`, changed: one test for each new case, in both orders of the plugins where the case is about plugins",
          "gating — `RefusalsGatingTest`, changed: `com.gradle.plugin-publish` is refused by its name",
          "e2e — `RootScriptsEndToEndTest`, changed: the two texts a root script meets"
        ],
        "risks": [
          "A publication that a plugin module's script adds in an `afterEvaluate` comes too late for its refusal, and fails with another plugin's text."
        ],
        "source": "plan.md §5.8, §6.2",
        "link": "plan.md#58-what-is-refused"
      },
      "options": [
        {
          "id": "refuse-by-name",
          "name": "Refused, each with a message of its own",
          "verdict": "accepted",
          "summary": "Ten cases, asked in a fixed order. The first that holds is the one error, and it says what the module is and what to do.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-what-is-refused"
        },
        {
          "id": "publish-portal-form",
          "name": "The form of `com.gradle.plugin-publish` published too",
          "why": "It is a third set of publications, none of whose conventions are this plugin's, for no build of the organization.",
          "verdict": "declined",
          "summary": "A module set up for the Gradle Plugin Portal is published in the form that plugin gives it.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-what-is-refused"
        },
        {
          "id": "one-text",
          "name": "One message for every refused module",
          "why": "The way out differs from one to the next.",
          "verdict": "declined",
          "summary": "A single message names the three kinds the plugin publishes, and leaves the reason to the reader.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-what-is-refused"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "A module that applies `com.gradle.plugin-publish` was refused with an error that names that plugin and says to leave it out, with Kotlin and without."
          },
          {
            "state": "as-planned",
            "text": "A module that applies `version-catalog` and `java-gradle-plugin` was refused as two kinds, and told to put the catalog in a module of its own."
          },
          {
            "state": "as-planned",
            "text": "A Gradle plugin module without Kotlin stayed refused, and the error now says that Kotlin is what it lacks."
          },
          {
            "state": "as-planned",
            "text": "A Gradle plugin module that declares no plugin once its script has run was refused, and told how to declare one or to publish as a library."
          },
          {
            "state": "as-planned",
            "text": "A Kotlin Multiplatform module stayed refused, by that plugin's id."
          },
          {
            "state": "as-planned",
            "text": "A platform stayed refused, by the id `java-platform`."
          }
        ],
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt"
        ],
        "commits": [
          "c846ce2"
        ]
      }
    },
    {
      "id": "own-modules",
      "group": "Left for later",
      "name": "The framework's own modules on the plugin",
      "system": "publishing-plugin",
      "where": "`build-logic`, and the scripts of the four modules",
      "gap": {
        "kind": "debt",
        "summary": "This change does not move the framework's own modules. `build-base`, `build-jvm-library`, `build-publishing` and `build-catalog` stay on `build-logic`'s convention, which runs none of the plugin's checks. A build uses only what is published, so they can move once this change is released. #79 does that.",
        "evidence": [
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:56-63` — the convention's branch for each of the two kinds",
          "`docs/plans/65-roadmap-after-1-0-0/architecture.md:442-445` — why the move follows the release"
        ],
        "source": "the roadmap §7.1",
        "link": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build"
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "This repository's own modules stay on `build-logic`'s publication, because a release that holds the two kinds has to exist before it can build them.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A Kotlin Multiplatform module, which is [#15][i15]'s, and a platform, the roadmap's `platform-modules`. · A Gradle plugin module without Kotlin, one with `com.gradle.plugin-publish`, one with a precompiled script plugin and a module of two kinds: each is refused with a message of its own (5.8), and accepting one later is an addition. · This repository's own modules on the plugin, which is [#79][i79]'s: `buildframework.publication` and the script of `build-catalog` stay as they are, and build `1.1.0` as they built `1.0.0`. · The release of `1.1.0`, a step of its own. · A kind of module that a …",
              "hash": "2e6db8cba5e3"
            }
          }
        ],
        "defense": "The framework's own modules are built by its latest release, so a new feature reaches them one release late. `build-logic` publishes `1.1.0` as it published `1.0.0`, and #79 then moves the four modules. `build-logic` itself is published nowhere and stays.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until #79 lands, this repository's own releases go out without the plugin's checks."
        ],
        "source": "plan.md §4, §12; consequences.md §3",
        "link": "plan.md#4-non-goals"
      },
      "options": [
        {
          "id": "after-the-release",
          "name": "Left on `build-logic` until a release holds the two kinds",
          "verdict": "accepted",
          "summary": "The four modules move with #79, once `1.1.0` is on Maven Central.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "in-this-change",
          "name": "Moved onto the plugin in this change",
          "why": "A build uses only what is published, and no release holds the two kinds yet.",
          "verdict": "declined",
          "summary": "The modules apply the publishing plugin as this change builds it.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "conventions-first",
          "name": "The JVM library plugin on the plugin modules now, their publication left on `build-logic`",
          "why": "Each module's script would change twice.",
          "verdict": "declined",
          "summary": "The modules take the framework's library conventions first, and its publication later.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "This repository's own modules stayed on `build-logic`'s publication, which did not change, and it builds `1.1.0` as it built `1.0.0`. Their move onto the plugin stays with #79, which is open and waits for `1.1.0` on Maven Central.",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "Nothing moves onto the two kinds with this change. The builds of the organization that have a Gradle plugin module, a version catalog or a platform, as the roadmap's findings name them, each with its verdict:",
              "hash": "e7a228afb369"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The publishing plugin publishes two more kinds of module, a Gradle plugin written in Kotlin and a version catalog, and one setting is added. A library that publishes today sees no change and has nothing to set. The change itself publishes nothing: it reaches a build with the framework's `1.1.0`, a release of its own, which #79 waits for.",
    "release": {
      "bump": "feat",
      "version": "1.1.0",
      "note": "the framework's four modules move together from `1.0.1`; the markers' version does not move"
    },
    "none": null,
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:build-publishing`",
        "kind": "artifact",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "One public setting more, and none removed or renamed. Its POM keeps its three dependencies and gets a new description. In its API reference the pages of nine of its ten public types change: one gains the setting, and the rest is wording.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-base`, `build-jvm-library` and `build-catalog`",
        "kind": "artifact",
        "system": null,
        "effect": "none",
        "summary": "They move to `1.1.0` with it, since the framework's modules share one version. Nothing else in them changes.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that publishes today",
        "kind": "consumer",
        "system": "publishing-plugin",
        "effect": "none",
        "summary": "It publishes the same files and runs the same tasks and checks. Its release-metadata check is there as soon as the publishing plugin is applied, so a script can name it earlier.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A build with a Gradle plugin module written in Kotlin",
        "kind": "consumer",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "The module publishes where the build failed before: its jar, sources jar, API reference, POM and module metadata, and a marker for each plugin it declares. It gets every check of a library. Some messages still call it a library, which #92 is to change; what they say to do is right.",
        "link": "plan.md#53-the-publications"
      },
      {
        "who": "A build with a version catalog",
        "kind": "consumer",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "The catalog publishes where the build failed before: its TOML file, POM and module metadata. At a release version a snapshot in an entry fails it, unless the setting is off. That rule breaks no build, because no earlier release publishes a catalog.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A module the plugin does not publish",
        "kind": "consumer",
        "system": "publishing-plugin",
        "effect": "none",
        "summary": "It is refused as before, with another text, which is no part of the framework's surface. MyGameServer's one module and SpartanGraphics' `graphics-bom` are among them. A Kotlin module whose plugins are `.gradle` scripts is not published either, and no message names the script.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "Whoever runs this repository's nested-build tests",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "The integration set and the e2e set run three classes more each, in about the time they took before, and one more e2e class needs the Gradle Plugin Portal. No module of this repository applies the plugin, so its own publications do not change.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#79, the framework's own modules on the plugin",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "It can start once `1.1.0` is on Maven Central; that is the one thing it still waits for.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#15, #68, #69, #71, #17, #18 and #70, later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The multiplatform plugin (#15) adds its kind to a list that is there. A new check of what a module publishes has to say which kinds it is for, and the root's joined API reference has to leave a catalog out.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A library that publishes today",
        "need": "none",
        "system": "publishing-plugin",
        "summary": "Nothing to set and nothing to change.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A build with a Gradle plugin module",
        "need": "optional",
        "system": "publishing-plugin",
        "summary": "To publish it, apply the publishing plugin at `1.1.0` beside `java-gradle-plugin` and Kotlin, declare each plugin, and state the settings a library states. A plugin kept as a precompiled script is written as a class first.",
        "link": "plan.md#81-the-documents-that-move"
      },
      {
        "who": "A build with a version catalog",
        "need": "optional",
        "system": "publishing-plugin",
        "summary": "To publish it, apply the publishing plugin at `1.1.0` beside `version-catalog`, and state the repository's address and a description. A catalog needs no footer.",
        "link": "plan.md#81-the-documents-that-move"
      },
      {
        "who": "A catalog that names a snapshot on purpose",
        "need": "optional",
        "system": "published-output-checks",
        "summary": "It sets `checks.releaseMetadata.failOnCatalogSnapshots` to `false`; its entries are then not read.",
        "link": "plan.md#57-the-setting"
      }
    ],
    "api": [
      {
        "surface": "`ReleaseMetadataSettings.failOnCatalogSnapshots`",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "published-output-checks",
        "summary": "A yes-or-no setting, `true` by default, that reaches version catalogs only. The default does not change inside `1.x`.",
        "link": "plan.md#57-the-setting"
      },
      {
        "surface": "A Gradle plugin module and a version catalog as kinds the plugin publishes",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "system": "publishing-plugin",
        "summary": "A build that failed now publishes. The list of kinds is the plugin's own, and a library cannot add to it.",
        "link": "plan.md#511-seams-openness-and-stability"
      },
      {
        "surface": "A plugin marker's name and description from `pom.name` and `pom.description`",
        "change": "added",
        "tier": "stable-core",
        "system": "publishing-plugin",
        "summary": "The two settings are the default of every marker's POM, each field on its own, where the plugin's declaration states none.",
        "link": "plan.md#511-seams-openness-and-stability"
      }
    ],
    "conversion": [],
    "source": "consequences.md §1 to §4, §7, §8; final-implementation.md; plan.md §5.3, §5.7, §5.11, §8.3",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "e2f198c",
        "merge": "197ce0f",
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
          "changed": true,
          "before": {
            "lines": 62,
            "classes": 10,
            "members": 32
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
            "added": 1,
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
    },
    "changes": [
      {
        "entry": "downstream.0",
        "system": "publishing-plugin",
        "what": "The pages of nine of the ten public types change in the API reference, all but that of `UmbrellaJarsSettings`. The plan named five.",
        "why": "The KDoc says \"module\" wherever a contract holds for more than a library. The plan had left \"library\" in some of those types.",
        "when": "Document",
        "ref": "e4af66b",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "entry": "downstream.6",
        "what": "The sets that start nested builds take about as long as before, where the plan expected them to take longer. The README and `CONTRIBUTING.md` keep the time they give for a first run, which was not measured.",
        "why": "Measured with the downloads in place: the integration set took 2 min 16 s against 2 min 15 s, and the e2e and nonfunctional sets 4 min 3 s against 4 min 5 s.",
        "when": "Document",
        "ref": "final-implementation.md#verification",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "downstream.5",
        "system": "publishing-plugin",
        "what": "One limit more is recorded as a known gap: a precompiled Groovy script plugin is not refused by name.",
        "why": "The plugin looks for `.gradle.kts` scripts alone, in a module with the plugin that `kotlin-dsl` brings.",
        "when": "Document",
        "ref": "fc51f57",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "entry": "downstream.3",
        "system": "publishing-plugin",
        "what": "Some messages say \"library\" in a Gradle plugin module, and one of them in a version catalog too. It is recorded as a known gap and filed as #92.",
        "why": "The task descriptions and the failure texts stayed as the plan has them, while the KDoc was brought to \"module\".",
        "when": "Document",
        "ref": "4ca4fac",
        "link": "consequences.md#8-known-gaps"
      }
    ]
  },
  "tests": {
    "updated": "2026-12-27T20:50:06Z",
    "added": [
      {
        "class": "ModuleKindComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ModuleKindComponentTest.kt",
        "tests": 6,
        "rows": [
          "module-kinds",
          "kind-tests"
        ],
        "stage": "kind",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "GradlePluginModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/GradlePluginModuleComponentTest.kt",
        "tests": 15,
        "rows": [
          "publication-form",
          "marker-poms",
          "kind-tests",
          "checks-by-kind"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "VersionCatalogModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VersionCatalogModuleComponentTest.kt",
        "tests": 11,
        "rows": [
          "publication-form",
          "kind-tests",
          "checks-by-kind",
          "release-metadata"
        ],
        "stage": "checks",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "CatalogReaderDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CatalogReaderDeterministicTest.kt",
        "tests": 27,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "ReleasableCatalogScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ReleasableCatalogScanComponentTest.kt",
        "tests": 6,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "catalog-rule",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "GradlePluginPublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/GradlePluginPublicationIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "publication-form",
          "marker-poms",
          "checks-by-kind",
          "kind-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "VersionCatalogPublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/VersionCatalogPublicationIntegrationTest.kt",
        "tests": 6,
        "rows": [
          "publication-form",
          "checks-by-kind",
          "kind-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "ReleasableCatalogIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableCatalogIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "GradlePluginReleaseEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/GradlePluginReleaseEndToEndTest.kt",
        "tests": 4,
        "rows": [
          "publication-form",
          "marker-poms",
          "kind-tests"
        ],
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "VersionCatalogReleaseEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/VersionCatalogReleaseEndToEndTest.kt",
        "tests": 6,
        "rows": [
          "publication-form",
          "release-metadata",
          "kind-tests"
        ],
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "KotlinDslModuleEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/KotlinDslModuleEndToEndTest.kt",
        "tests": 3,
        "rows": [
          "kotlin-dsl-module",
          "module-kinds",
          "kind-tests"
        ],
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      }
    ],
    "amended": [
      {
        "class": "UnsupportedModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
        "tests": 16,
        "rows": [
          "module-kinds",
          "kotlin-dsl-module",
          "other-forms",
          "kind-tests"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "RefusalsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
        "tests": 8,
        "rows": [
          "other-forms",
          "kind-tests",
          "module-kinds",
          "release-metadata"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "ChecksRegistrationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
        "tests": 15,
        "rows": [
          "kind-tests",
          "checks-by-kind",
          "release-metadata"
        ],
        "stage": "checks",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "RootScriptsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/RootScriptsEndToEndTest.kt",
        "tests": 13,
        "rows": [
          "module-kinds",
          "kind-tests"
        ],
        "stage": "kind",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "PluginAppliesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
        "tests": 4,
        "rows": [
          "publication-form",
          "kind-tests",
          "checks-by-kind",
          "module-kinds",
          "marker-poms"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "VerifyReleasableMetadataComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyReleasableMetadataComponentTest.kt",
        "tests": 11,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "catalog-rule",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "CheckResultsDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CheckResultsDeterministicTest.kt",
        "tests": 6,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "catalog-rule",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "catalog-rule",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "ChecksSettingsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksSettingsComponentTest.kt",
        "tests": 4,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "catalog-rule",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
        "tests": 8,
        "rows": [
          "publication-form",
          "checks-by-kind",
          "kind-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "SettingsBlocksIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
        "tests": 2,
        "rows": [
          "release-metadata",
          "kind-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt",
        "tests": 4,
        "rows": [
          "documents",
          "kind-tests"
        ],
        "stage": "prose",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-27T20:33:30Z"
        }
      }
    ],
    "relevant": [],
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
        "build-jvm-library": {
          "gating": 4,
          "component": 5,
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
      "name": "The release of `1.1.0`",
      "note": "A step of its own, still to be made. #79 waits for it on Maven Central, and this repository's settings move to it afterwards (consequences.md §7)."
    },
    {
      "issue": 91,
      "title": "`check` leaves out the logging-backend and umbrella-jar checks when their setting comes from an environment variable, a system property or a value source",
      "note": "A check that is switched on is to run on `check`, whatever its switch comes from. The defect is in `1.0.0` and `1.0.1`, and this change left it as it is (consequences.md §7)."
    },
    {
      "issue": 92,
      "title": "The publishing plugin's messages say \"library\" in a Gradle plugin module and in a version catalog",
      "note": "The texts are to fit each kind of module. What they tell the author to do is right already (consequences.md §8)."
    },
    {
      "name": "The first release of either kind by this plugin",
      "note": "The first release of the framework line after #79. It shows whether Maven Central takes both kinds from the plugin (consequences.md §7, §9)."
    },
    {
      "name": "A precompiled script plugin, published",
      "note": "When a library of the organization has to publish one (consequences.md §7)."
    },
    {
      "name": "The JVM library plugin beside `kotlin-dsl`",
      "note": "When a module wants both (consequences.md §7)."
    }
  ],
  "documents": [
    {
      "label": "Research: the questions, their verification and the summary",
      "path": "research/README.md",
      "note": "three questions about the tools the plugin carries; 33 of 34 claims hold, and the one that fails changes nothing"
    },
    {
      "label": "Findings: the name and the description in a plugin marker's POM",
      "path": "research/marker-pom-defaults.md",
      "note": "when Gradle lays its own defaults, and how the settings can fill what a declaration leaves out"
    },
    {
      "label": "Findings: the forms of a version in a published catalog",
      "path": "research/catalog-version-forms.md",
      "note": "every form Gradle writes, two that hide a snapshot, and how other tools name the switch"
    },
    {
      "label": "Findings: how a module with `kotlin-dsl` publishes",
      "path": "research/kotlin-dsl-module.md",
      "note": "plugin classes publish unchanged; a precompiled script makes the API reference fail"
    },
    {
      "label": "The roadmap's verdict on this repository's own build",
      "path": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build",
      "note": "where the unit comes from, and what follows it"
    },
    {
      "label": "The roadmap's units, in order",
      "path": "../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order",
      "note": "this issue is the unit `plugin-and-catalog-modules`, after #57 and before #79"
    },
    {
      "label": "The surface and its stability",
      "path": "../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability",
      "note": "the two kinds are a closed list, Stable Core, as an addition"
    },
    {
      "label": "The alternatives the roadmap weighed",
      "path": "../65-roadmap-after-1-0-0/architecture.md#9-alternatives-considered",
      "note": "a plugin of its own for either kind, both declined; the two kinds after the multiplatform plugin, declined"
    },
    {
      "label": "Findings: publishing a Gradle plugin module and a version catalog",
      "path": "../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md",
      "note": "read and tried for the roadmap at `988ddea`: what the plugin has to add, part by part"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "A plan stage's opening was recorded at 2026-12-27 18:59:50 UTC: The event was sent late; this is the clock reading taken when the check of the plan began. It is recorded at 18:07:10 UTC.",
        "when": "2026-12-27",
        "retime": {
          "event": "plan-stage",
          "from": "2026-12-27T18:59:50Z",
          "to": "2026-12-27T18:07:10Z"
        }
      },
      {
        "what": "A plan stage's opening was recorded at 2026-12-27 18:59:51 UTC: The event was sent late; this is the clock reading taken when the writing of the consequences began. It is recorded at 18:34:19 UTC.",
        "when": "2026-12-27",
        "retime": {
          "event": "plan-stage",
          "from": "2026-12-27T18:59:51Z",
          "to": "2026-12-27T18:34:19Z"
        }
      },
      {
        "what": "The release-metadata check and the other checks belong to the system Published-output checks. Their two Rows were laid under the Publishing plugin, the one system the board named.",
        "when": "plan accepted",
        "ref": "docs/dashboards/systems.json"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "publishing-plugin": "../../dashboards/publishing-plugin/index.html",
      "published-output-checks": "../../dashboards/published-output-checks/index.html"
    }
  },
  "issueBoards": {
    "8": "../1-jvm-build-framework/8-publishing-plugin/dashboard.html",
    "57": "../1-jvm-build-framework/3-repository-build/57-own-release-guard/dashboard.html",
    "65": "../65-roadmap-after-1-0-0/dashboard.html",
    "68": "../68-kotlin-consumer-floor/dashboard.html"
  }
}
);
