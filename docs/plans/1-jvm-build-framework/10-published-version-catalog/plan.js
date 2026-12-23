/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 10,
  "slug": "10-published-version-catalog",
  "folder": "docs/plans/1-jvm-build-framework/10-published-version-catalog",
  "kind": "issue",
  "title": "The published version catalog",
  "issueTitle": "The published version catalog",
  "function": "Adds the module `build-catalog`, the framework's published version catalog: Gradle's `version-catalog` plugin over `gradle/libs.versions.toml`, the one source of every version the conventions use, with the framework's three plugins added at the build's version under the aliases `build-base`, `build-jvm-library` and `build-publishing`, so a library takes the carried tools' versions and the framework's plugins from one pin. It publishes as a catalog, with `toml` packaging and no jars, on the framework line. Tests pin the catalog's plugin entries and its alias set, every alias name being Stable Core; the README and the CHANGELOG get the unit's part, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-21T03:06:19Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-10-published-version-catalog",
  "baseline": {
    "ref": "main",
    "sha": "310b65f9115b9df109676643df5a3ac312a5df5b",
    "date": "2026-12-20"
  },
  "asBuilt": {
    "sha": "3571fa9982ef0487e03462c95b307f92a817abed",
    "merge": "3571fa9982ef0487e03462c95b307f92a817abed",
    "pr": 49,
    "date": "2026-12-21",
    "at": "2026-12-21T15:53:45Z",
    "commits": [
      {
        "sha": "7c5d402",
        "at": "2026-12-21T03:20:32Z",
        "step": "research"
      },
      {
        "sha": "479cf55",
        "at": "2026-12-21T03:33:12Z",
        "step": "research"
      },
      {
        "sha": "9ca5e34",
        "at": "2026-12-21T03:40:37Z",
        "step": "research"
      },
      {
        "sha": "32778fd",
        "at": "2026-12-21T03:41:59Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "310b65f",
        "merge": "3571fa9",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 43,
        "add": 28870,
        "del": 5091,
        "byKind": {
          "tests": {
            "files": 12,
            "add": 1005,
            "del": 35
          },
          "build": {
            "files": 4,
            "add": 101,
            "del": 10
          },
          "documents": {
            "files": 11,
            "add": 2686,
            "del": 8
          },
          "boards": {
            "files": 16,
            "add": 25078,
            "del": 5038
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 24,
          "add": 27688,
          "del": 5040,
          "kinds": {
            "documents": 2612,
            "boards": 30116
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 20,
              "add": 27608,
              "del": 4977,
              "kinds": {
                "documents": 2612,
                "boards": 29973
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 17,
                  "add": 26735,
                  "del": 4827,
                  "kinds": {
                    "documents": 2612,
                    "boards": 28950
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/",
                      "files": 9,
                      "add": 16147,
                      "del": 0,
                      "kinds": {
                        "documents": 2592,
                        "boards": 13555
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/",
                      "files": 3,
                      "add": 4834,
                      "del": 1321,
                      "kinds": {
                        "boards": 6155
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
              "add": 80,
              "del": 63,
              "kinds": {
                "boards": 143
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-catalog/",
          "files": 10,
          "add": 990,
          "del": 0,
          "kinds": {
            "tests": 906,
            "build": 84
          },
          "system": "version-catalog",
          "children": [
            {
              "path": "build-catalog/src/",
              "files": 9,
              "add": 906,
              "del": 0,
              "kinds": {
                "tests": 906
              },
              "system": "version-catalog",
              "children": [
                {
                  "path": "build-catalog/src/test/",
                  "files": 9,
                  "add": 906,
                  "del": 0,
                  "kinds": {
                    "tests": 906
                  },
                  "system": "version-catalog",
                  "children": [
                    {
                      "path": "build-catalog/src/test/kotlin/",
                      "files": 9,
                      "add": 906,
                      "del": 0,
                      "kinds": {
                        "tests": 906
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
          "files": 4,
          "add": 111,
          "del": 42,
          "kinds": {
            "tests": 134,
            "build": 19
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 4,
              "add": 111,
              "del": 42,
              "kinds": {
                "tests": 134,
                "build": 19
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 3,
                  "add": 99,
                  "del": 35,
                  "kinds": {
                    "tests": 134
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 3,
                      "add": 99,
                      "del": 35,
                      "kinds": {
                        "tests": 134
                      },
                      "system": "repository-build"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 1,
                  "add": 12,
                  "del": 7,
                  "kinds": {
                    "build": 19
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 1,
                      "add": 12,
                      "del": 7,
                      "kinds": {
                        "build": 19
                      },
                      "system": "repository-build"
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
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/dashboard.html",
          "add": 8280,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 1912,
          "del": 1168,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 1912,
          "del": 1168,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 1912,
          "del": 1168,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/plan.js",
          "add": 2639,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/plan.json",
          "add": 2636,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/dashboard.html",
          "add": 1612,
          "del": 441,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/plan.js",
          "add": 1611,
          "del": 440,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/plan.json",
          "add": 1611,
          "del": 440,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/plan.md",
          "add": 1115,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/research/catalog-generation.md",
          "add": 432,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/research/catalog-module-tests.md",
          "add": 365,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 291,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 291,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 291,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/deterministic/build/catalog/CatalogTomlDeterministicTest.kt",
          "add": 332,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/research/README.md",
          "add": 291,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/consequences.md",
          "add": 241,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/CatalogToml.kt",
          "add": 175,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/10-published-version-catalog/final-implementation.md",
          "add": 148,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
          "add": 86,
          "del": 28,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/PublishedCatalog.kt",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 52,
          "del": 42,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-catalog/build.gradle.kts",
          "add": 84,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "version-catalog"
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogAliasesGatingTest.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogPublicationGatingTest.kt",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogPluginsGatingTest.kt",
          "add": 51,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "README.md",
          "add": 47,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/TestSetsGatingTest.kt",
          "add": 40,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogContentGatingTest.kt",
          "add": 38,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 24,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 12,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
          "add": 12,
          "del": 7,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 10,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/FrameworkPlugins.kt",
          "add": 15,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "version-catalog"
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
          "path": "docs/plans/1-jvm-build-framework/architecture.md",
          "add": 11,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
          "add": 8,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/consequences.md",
          "add": 7,
          "del": 2,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build.gradle.kts",
          "add": 4,
          "del": 3,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "CHANGELOG.md",
          "add": 5,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "settings.gradle.kts",
          "add": 1,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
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
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 2,
      "top": "Version catalog",
      "status": "built",
      "board": "docs/dashboards/version-catalog/index.html"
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
    "since": "2026-12-21T15:59:16Z",
    "updated": "2026-12-21T15:59:16Z",
    "detail": "Landed in PR #49.",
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
        "id": "convention",
        "name": "Dokka only where a javadoc jar renders",
        "state": "done",
        "rows": [
          "catalog-module"
        ],
        "brief": "The publication convention applies Dokka and its theme only to a module with both `java-gradle-plugin` and the Kotlin JVM plugin, in either order, with its tests.",
        "kind": "work",
        "steps": [
          {
            "id": "convention-baseline",
            "name": "Record the plugin modules' API reference pages",
            "state": "done",
            "finished": "2026-12-21T04:14:36Z"
          },
          {
            "id": "convention-script",
            "name": "Nest the Dokka hook inside the java-gradle-plugin hook and reword its comments and the root script's comments on the aggregate",
            "state": "done",
            "finished": "2026-12-21T04:14:58Z"
          },
          {
            "id": "convention-component",
            "name": "Change and add the publication convention's component tests",
            "state": "done",
            "finished": "2026-12-21T04:16:31Z"
          },
          {
            "id": "convention-gating",
            "name": "Change the conventions-applied gating test",
            "state": "done",
            "finished": "2026-12-21T04:17:00Z"
          }
        ],
        "started": "2026-12-21T04:12:30Z",
        "finished": "2026-12-21T04:17:07Z",
        "report": "The publication convention now applies Dokka and its theme only to a module with both java-gradle-plugin and the Kotlin JVM plugin, in any order; the root script's comments name the published modules that render an API reference. The plugin modules' API pages were recorded first as the baseline (build-jvm-library renders none: Dokka finds nothing public to document there). PublicationConventionComponentTest (25 tests) and ConventionsApplyGatingTest (3 tests) pass."
      },
      {
        "id": "module",
        "name": "The catalog module",
        "state": "done",
        "rows": [
          "catalog-module",
          "plugin-aliases"
        ],
        "brief": "`build-catalog` is a project of the build that publishes the file as a catalog, with the three plugins added at the build's version.",
        "kind": "work",
        "steps": [
          {
            "id": "module-include",
            "name": "Include build-catalog in the settings",
            "state": "done",
            "finished": "2026-12-21T04:17:18Z"
          },
          {
            "id": "module-script",
            "name": "Write build-catalog/build.gradle.kts",
            "state": "done",
            "finished": "2026-12-21T04:17:52Z"
          },
          {
            "id": "module-root-test",
            "name": "Add build-catalog to the root-files gating test and rename its aggregate test",
            "state": "done",
            "finished": "2026-12-21T04:18:11Z"
          },
          {
            "id": "module-generate",
            "name": "Generate the catalog, its POM and its metadata and read them",
            "state": "done",
            "finished": "2026-12-21T04:18:26Z"
          }
        ],
        "started": "2026-12-21T04:17:07Z",
        "finished": "2026-12-21T04:18:29Z",
        "report": "build-catalog is a project of the build: it imports gradle/libs.versions.toml and adds build-base, build-jvm-library and build-publishing at the build's version. The generated catalog is byte for byte the plan's worked example; the POM has toml packaging and no dependencies, and the module metadata has the one variant versionCatalogElements whose one file is build-catalog-1.0.0-SNAPSHOT.toml. RootBuildFilesGatingTest (16 tests) passes with the new include list."
      },
      {
        "id": "reader",
        "name": "The catalog reader",
        "state": "done",
        "rows": [
          "catalog-tests"
        ],
        "brief": "A pure reader of both forms of the catalog file exists in the module's test support, with its deterministic tests.",
        "kind": "work",
        "steps": [
          {
            "id": "reader-class",
            "name": "Write CatalogToml",
            "state": "done",
            "finished": "2026-12-21T04:19:53Z"
          },
          {
            "id": "reader-tests",
            "name": "Write CatalogTomlDeterministicTest",
            "state": "done",
            "finished": "2026-12-21T04:20:32Z"
          },
          {
            "id": "reader-set",
            "name": "Declare the deterministic set",
            "state": "done",
            "finished": "2026-12-21T04:20:57Z"
          }
        ],
        "started": "2026-12-21T04:18:29Z",
        "finished": "2026-12-21T04:21:01Z",
        "report": "CatalogToml, in the module's test support, reads both forms of the catalog file to one shape (normalised aliases, a library's module split into group and name) and refuses any other form with the number of its line. The module declares the deterministic set; CatalogTomlDeterministicTest (17 tests) passes under ./gradlew :build-catalog:check."
      },
      {
        "id": "catalog-tests",
        "name": "The catalog's tests",
        "state": "done",
        "rows": [
          "catalog-tests"
        ],
        "brief": "The plugin entries, the alias set, the content, the publication and the test-set folders of the module are pinned by gating tests.",
        "kind": "work",
        "steps": [
          {
            "id": "tests-script",
            "name": "Declare the gating set, the harness, the API version and the inputs",
            "state": "done",
            "finished": "2026-12-21T04:21:19Z"
          },
          {
            "id": "tests-support",
            "name": "Write PublishedCatalog and FrameworkPlugins",
            "state": "done",
            "finished": "2026-12-21T04:21:45Z"
          },
          {
            "id": "tests-plugins",
            "name": "Write CatalogPluginsGatingTest",
            "state": "done",
            "finished": "2026-12-21T04:22:38Z"
          },
          {
            "id": "tests-aliases",
            "name": "Write CatalogAliasesGatingTest",
            "state": "done",
            "finished": "2026-12-21T04:22:38Z"
          },
          {
            "id": "tests-content",
            "name": "Write CatalogContentGatingTest",
            "state": "done",
            "finished": "2026-12-21T04:22:38Z"
          },
          {
            "id": "tests-publication",
            "name": "Write CatalogPublicationGatingTest",
            "state": "done",
            "finished": "2026-12-21T04:22:38Z"
          },
          {
            "id": "tests-sets",
            "name": "Write TestSetsGatingTest",
            "state": "done",
            "finished": "2026-12-21T04:22:38Z"
          }
        ],
        "started": "2026-12-21T04:21:01Z",
        "finished": "2026-12-21T04:22:53Z",
        "report": "build-catalog declares the gating and deterministic sets, depends on the test harness for its tests, compiles them at Kotlin API version 2.4, and gives gatingTest and test the repository files, the plugin modules' scripts and the three generating tasks as inputs. Five gating classes pin the three plugin entries, the alias set of each table, the content against gradle/libs.versions.toml, the POM and module metadata, and the test-set folders; all 18 gating tests and the 17 deterministic tests pass."
      },
      {
        "id": "prose",
        "name": "The documents",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, the CHANGELOG and CONTRIBUTING say what the catalog module is and how it is held.",
        "kind": "work",
        "steps": [
          {
            "id": "prose-readme",
            "name": "Write the README's catalog section and the Building sentences",
            "state": "done",
            "finished": "2026-12-21T04:23:21Z"
          },
          {
            "id": "prose-changelog",
            "name": "Write the CHANGELOG entry",
            "state": "done",
            "finished": "2026-12-21T04:23:29Z"
          },
          {
            "id": "prose-contributing",
            "name": "Write CONTRIBUTING's part",
            "state": "done",
            "finished": "2026-12-21T04:23:49Z"
          },
          {
            "id": "prose-kdoc",
            "name": "Write the KDoc and the script comments",
            "state": "done",
            "finished": "2026-12-21T04:24:32Z"
          }
        ],
        "started": "2026-12-21T04:22:53Z",
        "finished": "2026-12-21T04:24:36Z",
        "report": "The README has a section on the version catalog (its coordinates, what it holds, the import snippet, a table of the aliases and their accessors, and the stability promise from 1.0.0) and names build-catalog in Building; the CHANGELOG has the module's Added entry under Unreleased; CONTRIBUTING names the catalog module in the conventions table, the catalogs, the commit scopes and the commands, with a paragraph on a catalog module. The KDoc and script comments are written."
      },
      {
        "id": "verification",
        "name": "The repository check",
        "state": "done",
        "rows": [],
        "brief": "The module, build-logic, the plugin modules' gating sets, the API reference, the nested build of a plugin module and the whole build pass, the cache check by hand is done and the outcomes are recorded.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-catalog",
            "name": "Run ./gradlew :build-catalog:check",
            "state": "done",
            "finished": "2026-12-21T04:24:53Z"
          },
          {
            "id": "verify-logic",
            "name": "Run ./gradlew :build-logic:check",
            "state": "done",
            "finished": "2026-12-21T04:25:11Z"
          },
          {
            "id": "verify-plugin-modules",
            "name": "Run the three plugin modules' gating sets",
            "state": "done",
            "finished": "2026-12-21T04:25:31Z"
          },
          {
            "id": "verify-docs",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml and compare the page lists with the baseline",
            "state": "done",
            "finished": "2026-12-21T04:26:07Z"
          },
          {
            "id": "verify-nested",
            "name": "Run PluginModuleConventionsIntegrationTest of test-harness",
            "state": "done",
            "finished": "2026-12-21T04:27:17Z"
          },
          {
            "id": "verify-cache",
            "name": "Run the configuration-cache check by hand",
            "state": "done",
            "finished": "2026-12-21T04:27:38Z"
          },
          {
            "id": "verify-build",
            "name": "Run ./gradlew build",
            "state": "done",
            "finished": "2026-12-21T04:28:05Z"
          },
          {
            "id": "verify-record",
            "name": "Record the outcomes",
            "state": "done",
            "finished": "2026-12-21T04:28:31Z"
          }
        ],
        "started": "2026-12-21T04:24:36Z",
        "finished": "2026-12-21T04:28:35Z",
        "report": "Every check passed. ./gradlew :build-catalog:check (35 tests), ./gradlew :build-logic:check (123 tests), the gating sets of build-base, build-jvm-library and build-publishing (9, 6 and 20 tests), PluginModuleConventionsIntegrationTest of test-harness (7 tests) and ./gradlew build all pass. dokkaGeneratePublicationHtml renders the same page lists for the plugin modules as before the convention changed (79 files for build-base, 96 for build-publishing, none for build-jvm-library), and build-catalog has no Dokka task. With the configuration cache on, the generated catalog is the plan's worked example byte for byte; an edit of gradle/libs.versions.toml invalidates the cache and reruns the generation, and the restored file gives the example again. The outcomes are recorded in final-implementation.md.",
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
          "finished": "2026-12-21T14:53:12Z",
          "report": "Every refusal test of the catalog reader also asserts the reason of the refusal, and the publication convention's Dokka test is named for a Gradle plugin module in Kotlin. The tests of build-catalog (40) and build-logic (123) pass."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-21T15:59:16Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-21T03:06:19Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-21T03:06:19Z",
          "ended": "2026-12-21T03:19:03Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "sized",
            "at": "2026-12-21T03:06:19Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-21T03:06:19Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-21T03:06:19Z"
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
          }
        },
        {
          "since": "2026-12-21T03:41:13Z",
          "ended": "2026-12-21T04:12:16Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-21T04:11:06Z"
          },
          "detail": "The consequences record a framework line that gains a catalog module with no jar while the plugin modules publish what they did, what the markers, the acceptance tests and the first release take from it, and a dated correction of the design's reason for publishing the catalog through the repository's convention.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-21T03:06:19Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-21T03:06:19Z",
                "finished": "2026-12-21T03:43:30Z",
                "report": "The unit's slice holds against the code on main; the one difference is that the catalog module applies the Kotlin JVM plugin for its own tests, so the publication convention applies Dokka only to the modules whose javadoc jar Dokka renders."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-21T03:43:30Z",
                "finished": "2026-12-21T03:58:55Z",
                "report": "The draft plans the module build-catalog with the three plugins added at the framework's version, its gating tests of the generated catalog, POM and module metadata, a deterministic-tested reader of the two catalog files, and Dokka applied only to Gradle plugin modules, in six stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-21T03:58:55Z",
                "finished": "2026-12-21T04:04:35Z",
                "report": "The plan covers the four criteria and holds against the landed units; the check put the API-page baseline ahead of the convention change, ran only the nested build that applies the publication convention, and told the acceptance tests that the catalog publishes no jar.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-21T04:04:35Z",
                "finished": "2026-12-21T04:11:06Z",
                "report": "The consequences record a framework line that gains a catalog module with no jar while the plugin modules publish what they did, what the markers, the acceptance tests and the first release take from it, and a dated correction of the design's reason for publishing the catalog through the repository's convention."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-21T04:11:06Z",
                "finished": "2026-12-21T04:12:16Z",
                "report": "The plan for the version catalog module is written, checked and accepted, with its consequences."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-21T03:19:03Z",
          "ended": "2026-12-21T03:41:13Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-21T03:32:52Z"
          },
          "detail": "Research: verifying 2 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-21T03:19:03Z",
              "research": "2026-12-21T03:21:03Z",
              "verification": "2026-12-21T03:32:52Z",
              "complete": "2026-12-21T03:41:13Z"
            }
          },
          "questions": [
            {
              "question": "catalog-generation",
              "rows": [
                "catalog-module",
                "plugin-aliases",
                "catalog-tests"
              ],
              "findings": "research/catalog-generation.md",
              "state": "complete",
              "started": "2026-12-21T03:21:03Z",
              "returned": "2026-12-21T03:29:27Z"
            },
            {
              "question": "catalog-module-tests",
              "rows": [
                "catalog-module",
                "catalog-tests"
              ],
              "findings": "research/catalog-module-tests.md",
              "state": "complete",
              "started": "2026-12-21T03:21:03Z",
              "returned": "2026-12-21T03:32:27Z"
            }
          ]
        }
      ],
      "branch": [
        {
          "since": "2026-12-21T04:12:16Z",
          "ended": "2026-12-21T04:12:30Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-21T04:12:16Z"
          },
          "detail": "The plan for the version catalog module is written, checked and accepted, with its consequences.",
          "branch": "feat/issue-10-published-version-catalog"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-21T04:12:30Z",
          "ended": "2026-12-21T04:29:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-21T04:28:35Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "Every check passed. ./gradlew :build-catalog:check (35 tests), ./gradlew :build-logic:check (123 tests), the gating sets of build-base, build-jvm-library and build-publishing (9, 6 and 20 tests), PluginModuleConventionsIntegrationTest of test-harness (7 tests) and ./gradlew build all pass. dokkaGeneratePublicationHtml renders the same page lists for the plugin modules as before the convention changed (79 files for build-base, 96 for build-publishing, none for build-jvm-library), and build-catalog has no Dokka task. With the configuration cache on, the generated catalog is the plan's worked example byte for byte; an edit of gradle/libs.versions.toml invalidates the cache and reruns the generation, and the restored file gives the example again. The outcomes are recorded in final-implementation.md.",
          "stages": [
            {
              "id": "convention",
              "name": "Dokka only where a javadoc jar renders",
              "state": "done",
              "rows": [
                "catalog-module"
              ],
              "brief": "The publication convention applies Dokka and its theme only to a module with both `java-gradle-plugin` and the Kotlin JVM plugin, in either order, with its tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "convention-baseline",
                  "name": "Record the plugin modules' API reference pages",
                  "state": "done",
                  "finished": "2026-12-21T04:14:36Z"
                },
                {
                  "id": "convention-script",
                  "name": "Nest the Dokka hook inside the java-gradle-plugin hook and reword its comments and the root script's comments on the aggregate",
                  "state": "done",
                  "finished": "2026-12-21T04:14:58Z"
                },
                {
                  "id": "convention-component",
                  "name": "Change and add the publication convention's component tests",
                  "state": "done",
                  "finished": "2026-12-21T04:16:31Z"
                },
                {
                  "id": "convention-gating",
                  "name": "Change the conventions-applied gating test",
                  "state": "done",
                  "finished": "2026-12-21T04:17:00Z"
                }
              ],
              "started": "2026-12-21T04:12:30Z",
              "finished": "2026-12-21T04:17:07Z",
              "report": "The publication convention now applies Dokka and its theme only to a module with both java-gradle-plugin and the Kotlin JVM plugin, in any order; the root script's comments name the published modules that render an API reference. The plugin modules' API pages were recorded first as the baseline (build-jvm-library renders none: Dokka finds nothing public to document there). PublicationConventionComponentTest (25 tests) and ConventionsApplyGatingTest (3 tests) pass."
            },
            {
              "id": "module",
              "name": "The catalog module",
              "state": "done",
              "rows": [
                "catalog-module",
                "plugin-aliases"
              ],
              "brief": "`build-catalog` is a project of the build that publishes the file as a catalog, with the three plugins added at the build's version.",
              "kind": "work",
              "steps": [
                {
                  "id": "module-include",
                  "name": "Include build-catalog in the settings",
                  "state": "done",
                  "finished": "2026-12-21T04:17:18Z"
                },
                {
                  "id": "module-script",
                  "name": "Write build-catalog/build.gradle.kts",
                  "state": "done",
                  "finished": "2026-12-21T04:17:52Z"
                },
                {
                  "id": "module-root-test",
                  "name": "Add build-catalog to the root-files gating test and rename its aggregate test",
                  "state": "done",
                  "finished": "2026-12-21T04:18:11Z"
                },
                {
                  "id": "module-generate",
                  "name": "Generate the catalog, its POM and its metadata and read them",
                  "state": "done",
                  "finished": "2026-12-21T04:18:26Z"
                }
              ],
              "started": "2026-12-21T04:17:07Z",
              "finished": "2026-12-21T04:18:29Z",
              "report": "build-catalog is a project of the build: it imports gradle/libs.versions.toml and adds build-base, build-jvm-library and build-publishing at the build's version. The generated catalog is byte for byte the plan's worked example; the POM has toml packaging and no dependencies, and the module metadata has the one variant versionCatalogElements whose one file is build-catalog-1.0.0-SNAPSHOT.toml. RootBuildFilesGatingTest (16 tests) passes with the new include list."
            },
            {
              "id": "reader",
              "name": "The catalog reader",
              "state": "done",
              "rows": [
                "catalog-tests"
              ],
              "brief": "A pure reader of both forms of the catalog file exists in the module's test support, with its deterministic tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "reader-class",
                  "name": "Write CatalogToml",
                  "state": "done",
                  "finished": "2026-12-21T04:19:53Z"
                },
                {
                  "id": "reader-tests",
                  "name": "Write CatalogTomlDeterministicTest",
                  "state": "done",
                  "finished": "2026-12-21T04:20:32Z"
                },
                {
                  "id": "reader-set",
                  "name": "Declare the deterministic set",
                  "state": "done",
                  "finished": "2026-12-21T04:20:57Z"
                }
              ],
              "started": "2026-12-21T04:18:29Z",
              "finished": "2026-12-21T04:21:01Z",
              "report": "CatalogToml, in the module's test support, reads both forms of the catalog file to one shape (normalised aliases, a library's module split into group and name) and refuses any other form with the number of its line. The module declares the deterministic set; CatalogTomlDeterministicTest (17 tests) passes under ./gradlew :build-catalog:check."
            },
            {
              "id": "catalog-tests",
              "name": "The catalog's tests",
              "state": "done",
              "rows": [
                "catalog-tests"
              ],
              "brief": "The plugin entries, the alias set, the content, the publication and the test-set folders of the module are pinned by gating tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "tests-script",
                  "name": "Declare the gating set, the harness, the API version and the inputs",
                  "state": "done",
                  "finished": "2026-12-21T04:21:19Z"
                },
                {
                  "id": "tests-support",
                  "name": "Write PublishedCatalog and FrameworkPlugins",
                  "state": "done",
                  "finished": "2026-12-21T04:21:45Z"
                },
                {
                  "id": "tests-plugins",
                  "name": "Write CatalogPluginsGatingTest",
                  "state": "done",
                  "finished": "2026-12-21T04:22:38Z"
                },
                {
                  "id": "tests-aliases",
                  "name": "Write CatalogAliasesGatingTest",
                  "state": "done",
                  "finished": "2026-12-21T04:22:38Z"
                },
                {
                  "id": "tests-content",
                  "name": "Write CatalogContentGatingTest",
                  "state": "done",
                  "finished": "2026-12-21T04:22:38Z"
                },
                {
                  "id": "tests-publication",
                  "name": "Write CatalogPublicationGatingTest",
                  "state": "done",
                  "finished": "2026-12-21T04:22:38Z"
                },
                {
                  "id": "tests-sets",
                  "name": "Write TestSetsGatingTest",
                  "state": "done",
                  "finished": "2026-12-21T04:22:38Z"
                }
              ],
              "started": "2026-12-21T04:21:01Z",
              "finished": "2026-12-21T04:22:53Z",
              "report": "build-catalog declares the gating and deterministic sets, depends on the test harness for its tests, compiles them at Kotlin API version 2.4, and gives gatingTest and test the repository files, the plugin modules' scripts and the three generating tasks as inputs. Five gating classes pin the three plugin entries, the alias set of each table, the content against gradle/libs.versions.toml, the POM and module metadata, and the test-set folders; all 18 gating tests and the 17 deterministic tests pass."
            },
            {
              "id": "prose",
              "name": "The documents",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, the CHANGELOG and CONTRIBUTING say what the catalog module is and how it is held.",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-readme",
                  "name": "Write the README's catalog section and the Building sentences",
                  "state": "done",
                  "finished": "2026-12-21T04:23:21Z"
                },
                {
                  "id": "prose-changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-21T04:23:29Z"
                },
                {
                  "id": "prose-contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-21T04:23:49Z"
                },
                {
                  "id": "prose-kdoc",
                  "name": "Write the KDoc and the script comments",
                  "state": "done",
                  "finished": "2026-12-21T04:24:32Z"
                }
              ],
              "started": "2026-12-21T04:22:53Z",
              "finished": "2026-12-21T04:24:36Z",
              "report": "The README has a section on the version catalog (its coordinates, what it holds, the import snippet, a table of the aliases and their accessors, and the stability promise from 1.0.0) and names build-catalog in Building; the CHANGELOG has the module's Added entry under Unreleased; CONTRIBUTING names the catalog module in the conventions table, the catalogs, the commit scopes and the commands, with a paragraph on a catalog module. The KDoc and script comments are written."
            },
            {
              "id": "verification",
              "name": "The repository check",
              "state": "done",
              "rows": [],
              "brief": "The module, build-logic, the plugin modules' gating sets, the API reference, the nested build of a plugin module and the whole build pass, the cache check by hand is done and the outcomes are recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-catalog",
                  "name": "Run ./gradlew :build-catalog:check",
                  "state": "done",
                  "finished": "2026-12-21T04:24:53Z"
                },
                {
                  "id": "verify-logic",
                  "name": "Run ./gradlew :build-logic:check",
                  "state": "done",
                  "finished": "2026-12-21T04:25:11Z"
                },
                {
                  "id": "verify-plugin-modules",
                  "name": "Run the three plugin modules' gating sets",
                  "state": "done",
                  "finished": "2026-12-21T04:25:31Z"
                },
                {
                  "id": "verify-docs",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml and compare the page lists with the baseline",
                  "state": "done",
                  "finished": "2026-12-21T04:26:07Z"
                },
                {
                  "id": "verify-nested",
                  "name": "Run PluginModuleConventionsIntegrationTest of test-harness",
                  "state": "done",
                  "finished": "2026-12-21T04:27:17Z"
                },
                {
                  "id": "verify-cache",
                  "name": "Run the configuration-cache check by hand",
                  "state": "done",
                  "finished": "2026-12-21T04:27:38Z"
                },
                {
                  "id": "verify-build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-21T04:28:05Z"
                },
                {
                  "id": "verify-record",
                  "name": "Record the outcomes",
                  "state": "done",
                  "finished": "2026-12-21T04:28:31Z"
                }
              ],
              "started": "2026-12-21T04:24:36Z",
              "finished": "2026-12-21T04:28:35Z",
              "report": "Every check passed. ./gradlew :build-catalog:check (35 tests), ./gradlew :build-logic:check (123 tests), the gating sets of build-base, build-jvm-library and build-publishing (9, 6 and 20 tests), PluginModuleConventionsIntegrationTest of test-harness (7 tests) and ./gradlew build all pass. dokkaGeneratePublicationHtml renders the same page lists for the plugin modules as before the convention changed (79 files for build-base, 96 for build-publishing, none for build-jvm-library), and build-catalog has no Dokka task. With the configuration cache on, the generated catalog is the plan's worked example byte for byte; an edit of gradle/libs.versions.toml invalidates the cache and reruns the generation, and the restored file gives the example again. The outcomes are recorded in final-implementation.md.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-21T04:29:30Z",
          "ended": "2026-12-21T04:33:59Z",
          "endedBy": "run-restarted",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-21T04:29:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "running",
              "date": "2026-12-21",
              "at": "2026-12-21T04:29:30Z",
              "findings": {}
            }
          ],
          "outage": "The machine stopped on a Windows blue screen while the first review was running; the review gave no verdict."
        },
        {
          "since": "2026-12-21T14:32:12Z",
          "ended": "2026-12-21T14:42:52Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-21T04:29:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T14:42:52Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "remediation",
              "note": "The code review found nothing, and all 165 tests that ran pass. Two test findings, one minor: three refusals of the catalog reader had no test, and five gating tests of the catalog had names that state no outcome. Both touch the catalog's tests and go to the Correction."
            }
          ]
        },
        {
          "since": "2026-12-21T14:43:46Z",
          "ended": "2026-12-21T14:53:42Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-21T14:43:46Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T14:53:42Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "The code check found nothing, and all 205 tests that ran pass. Two test findings, both minor: two refusal tests of the catalog reader did not pin the check they are named for, and one component test of the publication convention had a name the change made untrue. They touch the catalog's tests and the module's row, and go to the Correction, on the spot."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-21T14:42:52Z",
          "ended": "2026-12-21T14:43:46Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-21T14:43:46Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The deterministic tests cover five more refusals of the catalog reader, five gating tests are named for the outcome they assert, and the version-reference test checks the libraries and the plugins table each on its own. ./gradlew :build-catalog:check passes with 40 tests.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-21T14:43:46Z",
                "report": "The deterministic tests cover five more refusals of the catalog reader, five gating tests are named for the outcome they assert, and the version-reference test checks the libraries and the plugins table each on its own. ./gradlew :build-catalog:check passes with 40 tests."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-21T14:43:46Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T14:42:52Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "remediation",
              "note": "The code review found nothing, and all 165 tests that ran pass. Two test findings, one minor: three refusals of the catalog reader had no test, and five gating tests of the catalog had names that state no outcome. Both touch the catalog's tests and go to the Correction."
            }
          ]
        },
        {
          "since": "2026-12-21T14:53:42Z",
          "ended": "2026-12-21T14:55:34Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-21T14:53:12Z",
            "note": "1 of 1 stage done"
          },
          "detail": "Every refusal test of the catalog reader also asserts the reason of the refusal, and the publication convention's Dokka test is named for a Gradle plugin module in Kotlin. The tests of build-catalog (40) and build-logic (123) pass.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-21T14:53:12Z",
                "report": "Every refusal test of the catalog reader also asserts the reason of the refusal, and the publication convention's Dokka test is named for a Gradle plugin module in Kotlin. The tests of build-catalog (40) and build-logic (123) pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T14:53:42Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 2,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "The code check found nothing, and all 205 tests that ran pass. Two test findings, both minor: two refusal tests of the catalog reader did not pin the check they are named for, and one component test of the publication convention had a name the change made untrue. They touch the catalog's tests and the module's row, and go to the Correction, on the spot."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-21T14:55:34Z",
          "ended": "2026-12-21T15:43:43Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-21T15:41:14Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-21T14:55:34Z",
                "finished": "2026-12-21T15:08:46Z",
                "report": "The review found eleven points: ten of wording and layout, being applied, and one that would change when a module gets its API reference, which the plan settled and which stays."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-21T15:08:46Z",
                "finished": "2026-12-21T15:24:30Z",
                "report": "The comments and KDoc are corrected with the code unchanged; the API reference builds with no warning, and the tests of both changed modules pass."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-21T15:24:30Z",
                "report": "The comments and KDoc are corrected with the code unchanged; the API reference builds with no warning, and the tests of both changed modules pass."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-21T15:24:30Z",
                "finished": "2026-12-21T15:33:53Z",
                "report": "The as-built record, the known gaps and the outcome of each assumption are written, the design has two dated corrections, and the README and CHANGELOG already say what was built."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-21T15:33:53Z",
                "report": "The as-built record, the known gaps and the outcome of each assumption are written, the design has two dated corrections, and the README and CHANGELOG already say what was built."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-21T15:34:38Z",
                "finished": "2026-12-21T15:37:59Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-21T15:37:59Z",
                "finished": "2026-12-21T15:41:14Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-21T15:43:43Z",
          "ended": "2026-12-21T15:44:21Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-21T15:43:43Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-21T15:44:21Z",
          "ended": "2026-12-21T15:59:16Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-21T15:44:21Z",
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
        "date": "2026-12-21",
        "at": "2026-12-21T14:42:52Z",
        "findings": {
          "documentation": 0,
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 1
        },
        "route": "remediation",
        "note": "The code review found nothing, and all 165 tests that ran pass. Two test findings, one minor: three refusals of the catalog reader had no test, and five gating tests of the catalog had names that state no outcome. Both touch the catalog's tests and go to the Correction."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-21",
        "at": "2026-12-21T14:53:42Z",
        "findings": {
          "documentation": 0,
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 2,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "The code check found nothing, and all 205 tests that ran pass. Two test findings, both minor: two refusal tests of the catalog reader did not pin the check they are named for, and one component test of the publication convention had a name the change made untrue. They touch the catalog's tests and the module's row, and go to the Correction, on the spot."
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
    "outages": [
      {
        "step": "qa",
        "since": "2026-12-21T04:33:59Z",
        "ended": "2026-12-21T14:32:12Z",
        "reason": "The machine stopped on a Windows blue screen while the first review was running; the review gave no verdict."
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-21T14:55:34Z",
          "finished": "2026-12-21T15:08:46Z",
          "report": "The review found eleven points: ten of wording and layout, being applied, and one that would change when a module gets its API reference, which the plan settled and which stays."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-21T15:08:46Z",
          "finished": "2026-12-21T15:24:30Z",
          "report": "The comments and KDoc are corrected with the code unchanged; the API reference builds with no warning, and the tests of both changed modules pass."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-21T15:24:30Z",
          "report": "The comments and KDoc are corrected with the code unchanged; the API reference builds with no warning, and the tests of both changed modules pass."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-21T15:24:30Z",
          "finished": "2026-12-21T15:33:53Z",
          "report": "The as-built record, the known gaps and the outcome of each assumption are written, the design has two dated corrections, and the README and CHANGELOG already say what was built."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-21T15:33:53Z",
          "report": "The as-built record, the known gaps and the outcome of each assumption are written, the design has two dated corrections, and the README and CHANGELOG already say what was built."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-21T15:34:38Z",
          "finished": "2026-12-21T15:37:59Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-21T15:37:59Z",
          "finished": "2026-12-21T15:41:14Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-21",
      "ref": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog",
      "note": "The parent's design of the version catalog and its research on publishing one, checked against the code at the baseline: `gradle/libs.versions.toml` holds the conventions' versions and five third-party plugin aliases, no project of the build applies `version-catalog`, and the repository's publication convention already picks the catalog platform for a module that does. The tests that tie each plugin module to the file, and the catalog's import by coordinates, stay with the plugins' units and the acceptance tests."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit eighth in the landing order, after the repository's own build alone, with the module of its section 6.2, the alias names its section 9 makes Stable Core, and the alternatives its section 10 and the research on publishing a catalog weighed."
    },
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-21",
      "ref": "research/README.md#verification-results",
      "note": "The unit's own research on two facts the design left to it, all 36 claims re-checked against their sources and holding. Gradle publishes its own rendering of the imported file with the three plugins at a literal version, and lets a file entry under one of their aliases replace the code's with only a warning, so the module's tests have to stand in for the failure. `java` and the Kotlin JVM plugin beside `version-catalog` change nothing in the catalog's publication, so the tests can live in the module itself, where the publication convention would also apply Dokka."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-21",
      "ref": "plan.md",
      "note": "A plan in six stages: the publication convention's Dokka narrowed to a Gradle plugin module, the module and its publication, the reader of the catalog file, the module's gating tests, the documents and a verification. Its re-pass held the unit's slice against the code with one difference: the catalog module applies the Kotlin plugin for its tests, so the convention gives Dokka only to a module whose javadoc jar Dokka renders. Its check put the record of the API reference pages ahead of the convention change. No version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-21",
      "ref": "PR #49",
      "note": "merged as 3571fa9"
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
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Research started: `catalog-generation`, `catalog-module-tests`"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Research returned: `catalog-generation`",
      "ref": "research/catalog-generation.md"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Research returned: `catalog-module-tests`",
      "ref": "research/catalog-module-tests.md"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Verification started: 2 findings"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's slice holds against the code on main; the one difference is that the catalog module applies the Kotlin JVM plugin for its own tests, so the publication convention applies Dokka only to the modules whose javadoc jar Dokka renders."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft plans the module build-catalog with the three plugins added at the framework's version, its gating tests of the generated catalog, POM and module metadata, a deterministic-tested reader of the two catalog files, and Dokka applied only to Gradle plugin modules, in six stages."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan covers the four criteria and holds against the landed units; the check put the API-page baseline ahead of the convention change, ran only the nested build that applies the publication convention, and told the acceptance tests that the catalog publishes no jar."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record a framework line that gains a catalog module with no jar while the plugin modules publish what they did, what the markers, the acceptance tests and the first release take from it, and a dated correction of the design's reason for publishing the catalog through the repository's convention."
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
      "label": "Branch `feat/issue-10-published-version-catalog` cut; implementation starts at convention"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "convention done; module current: The catalog module"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "module done; reader current: The catalog reader"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "reader done; catalog-tests current: The catalog's tests"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "catalog-tests done; prose current: The documents"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "prose done; verification current: The repository check"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 1: changes requested, 2 findings (1 minor, 1 other; 2 test)"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (2 minor; 2 test)"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Landed in PR #49, merge 3571fa9",
      "ref": "PR #49"
    }
  ],
  "rows": [
    {
      "id": "catalog-module",
      "group": "Code",
      "name": "The module `build-catalog` and its publication",
      "system": "version-catalog",
      "where": "build-catalog/, settings.gradle.kts, build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "No module publishes the catalog. The build has four projects and none applies `version-catalog`, so `gradle/libs.versions.toml` is read only inside this repository, though the publication convention already picks the catalog platform for a module that applies it.",
        "evidence": [
          "`settings.gradle.kts:24-27` — the build's four projects, `build-catalog` not among them",
          "`gradle/libs.versions.toml:1-3` — the file names itself the source of the published catalog",
          "`gradle.properties:4` — the framework line names `build-catalog` among its four modules",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:43-45` — a module that applies `version-catalog` is published on `com.vanniktech.maven.publish`'s `VersionCatalog` platform",
          "#1's `research/version-catalog-publication.md:43-47` — that platform publishes signed `.toml`, `.pom` and `.module` files and no jars, as catalogs already on Central do",
          "`research/catalog-module-tests.md:22-27` — `java` and the Kotlin JVM plugin applied beside `version-catalog` change nothing in what that platform publishes: one `maven` publication, `toml` packaging, one variant",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:50-54` — every module that applies the Kotlin JVM plugin gets Dokka with the organization's theme, so a catalog module that applies it for its tests would get Dokka too",
          "`research/README.md:251-255` — Dokka runs there with `failOnWarning`, what Dokka 2.3.1 does with an empty `main` source set was not observed, and the catalog publishes no javadoc jar for it to fill"
        ],
        "source": "../architecture.md §6.2",
        "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
      },
      "options": [
        {
          "id": "toml-file-import",
          "name": "Gradle's `version-catalog` plugin importing `gradle/libs.versions.toml`",
          "verdict": "accepted",
          "summary": "The module imports the file with `from(files(...))` and publishes it with `toml` packaging and no jars, released on the framework line with the three plugin modules.",
          "why": "The file stays the one source the settings and the plugin modules read, and Gradle documents the import as a way to publish a catalog.",
          "source": "../research/version-catalog-publication.md §2",
          "link": "../research/version-catalog-publication.md#2-bottom-line"
        },
        {
          "id": "generated-catalog",
          "name": "A catalog declared in code with the file generated from it, or versions kept in the plugins with the catalog generated from them",
          "verdict": "declined",
          "summary": "The catalog's entries written in the module's script or read from the plugin modules, and the file produced from them.",
          "why": "The same build cannot import a generated file in its settings, and the catalog module would have to read other projects' state, which isolated projects forbid.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "framework-plugins-publish-catalog",
          "name": "The plugin modules in an included build, so the catalog applies the framework's own publishing plugin",
          "verdict": "declined",
          "summary": "The catalog published by the framework's plugins rather than by the repository's own publication convention.",
          "why": "The publishing plugin rejects a module with no Kotlin plugin, the catalog among them, and the plugin modules would still need conventions of their own: two sets of publishing conventions instead of one.",
          "source": "../architecture.md §5, §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "dokka-on-every-kotlin-module",
          "name": "The convention's Dokka kept on every module with the Kotlin JVM plugin, the catalog module among them",
          "verdict": "declined",
          "summary": "The publication convention as it stands: Dokka and its theme for any module that applies the Kotlin JVM plugin.",
          "why": "The catalog publishes no javadoc jar, so nothing Dokka renders there is published, and what Dokka does with an empty `main` source set under `failOnWarning` was not observed.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-dokka-only-where-a-javadoc-jar-renders"
        },
        {
          "id": "has-plugin-check",
          "name": "A check for `version-catalog` inside the Kotlin plugin's hook",
          "verdict": "declined",
          "summary": "Dokka skipped where `version-catalog` is already applied when the Kotlin JVM plugin arrives.",
          "why": "It depends on the order a module applies its plugins in, which the convention avoids everywhere else; hooks nested one inside the other hold in either order.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-dokka-only-where-a-javadoc-jar-renders"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-catalog` is a project of the build that applies `version-catalog` and the repository's Kotlin JVM, test-set and publication conventions, with no main source.",
            "ref": "plan.md#51-the-module-and-its-publication",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-publication",
              "heading": "5.1 The module and its publication",
              "paragraph": "Placement. The module `build-catalog` at the repository's root, in the framework version line. `settings.gradle.kts` gains `include(\"build-catalog\")`, between `build-base` and `build-jvm-library`, so the includes stay in alphabetical order under the comment that says the unit that adds a module adds its include.",
              "hash": "a7baf33be110"
            }
          },
          {
            "text": "The catalog imports `gradle/libs.versions.toml` as it is.",
            "ref": "plan.md#51-the-module-and-its-publication",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-publication",
              "heading": "5.1 The module and its publication",
              "paragraph": "Placement. The module `build-catalog` at the repository's root, in the framework version line. `settings.gradle.kts` gains `include(\"build-catalog\")`, between `build-base` and `build-jvm-library`, so the includes stay in alphabetical order under the comment that says the unit that adds a module adds its include.",
              "hash": "a7baf33be110"
            }
          },
          {
            "text": "The publication `maven` holds the `.toml`, a POM with `toml` packaging and module metadata with the one variant `versionCatalogElements`, and no jar.",
            "ref": "plan.md#53-what-gradle-publishes",
            "excerpt": {
              "ref": "plan.md#53-what-gradle-publishes",
              "heading": "5.3 What Gradle publishes",
              "paragraph": "For the file as it stands and the three plugins at `1.0.0-SNAPSHOT`, `generateCatalogAsToml` writes (`build-catalog/build/version-catalog/libs.versions.toml`):",
              "hash": "1fbf301b62a6"
            }
          },
          {
            "text": "The publication convention applies Dokka only to a module with both `java-gradle-plugin` and the Kotlin JVM plugin, in either order.",
            "ref": "plan.md#55-dokka-only-where-a-javadoc-jar-renders",
            "excerpt": {
              "ref": "plan.md#55-dokka-only-where-a-javadoc-jar-renders",
              "heading": "5.5 Dokka only where a javadoc jar renders",
              "paragraph": "The change. `buildframework.publication` applies Dokka, its theme and the log line only to a module that applies both `java-gradle-plugin` and the Kotlin JVM plugin, in either order. The condition is a hook nested inside a hook, so it holds whichever plugin comes first and fires once, when the second arrives:",
              "hash": "1efacf8aa5ef"
            }
          },
          {
            "text": "Both version lines stay at `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#610-what-does-not-change",
            "excerpt": {
              "ref": "plan.md#610-what-does-not-change",
              "heading": "6.10 What does not change",
              "paragraph": "`gradle/libs.versions.toml` and `gradle.properties` (both version lines stay at `1.0.0-SNAPSHOT`); the root `build.gradle.kts` but for its comments (the aggregate keeps its three members, since the catalog has no API reference); `.github/workflows/ci.yml` (its commands name no module); `RepositoryBuild.kt` and `themeDokka()`; the three plugin modules and `test-harness` (nothing is added to the harness); `build-logic/src/test/…/CatalogsGatingTest.kt`; `docs/dashboards/` (brought to the build with the as-built record, 8).",
              "hash": "060f3ae4c806"
            }
          }
        ],
        "defense": "One new module and one narrowed hook. The module publishes the file through Gradle's own catalog plugin and the repository's publication convention, since the framework's publishing plugin refuses a catalog. It applies the Kotlin plugin for its tests alone, so the convention gives Dokka only to a Gradle plugin module: the three plugin modules keep their API reference and the catalog gets none.",
        "steps": [
          {
            "id": "convention-hook",
            "what": "Nest the Dokka hook inside the `java-gradle-plugin` hook, so Dokka and its theme go only to a module with both plugins in either order, and reword the script's and the root script's comments on the aggregate.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
              "build.gradle.kts"
            ],
            "check": "`PublicationConventionComponentTest` and `ConventionsApplyGatingTest` pass, and the plugin modules' API reference pages match the list recorded before the change",
            "link": "plan.md#63-build-logicsrcmainkotlinbuildframeworkpublicationgradlekts-changed"
          },
          {
            "id": "module-include",
            "what": "Include `build-catalog` in the settings, between `build-base` and `build-jvm-library`, and add it to the root-files gating test's include list.",
            "files": [
              "settings.gradle.kts",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "`RootBuildFilesGatingTest` passes",
            "link": "plan.md#61-settingsgradlekts-changed"
          },
          {
            "id": "module-script",
            "what": "Write the module's script: `version-catalog` and the three conventions, the `catalog` block that imports `gradle/libs.versions.toml`, and the POM's name and description.",
            "files": [
              "build-catalog/build.gradle.kts"
            ],
            "check": "the module generates its catalog, its POM and its module metadata, and `CatalogPublicationGatingTest` passes",
            "link": "plan.md#62-build-catalogbuildgradlekts-new"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`, changed: a catalog module that also applies the Kotlin plugin has no Dokka and the one publication `maven` in each of six orders, a plugin module has Dokka and its theme in each of six orders, and `java-gradle-plugin` alone has none",
          "gating — `ConventionsApplyGatingTest`, changed: the catalog module's four conventions apply together and evaluate, with the test-set tasks and no Dokka task",
          "gating — `RootBuildFilesGatingTest`, changed: the settings include `build-catalog` in file order, and the root aggregate keeps the three plugin modules alone",
          "gating — `CatalogPublicationGatingTest`, new: the POM's coordinates and `toml` packaging, and one variant whose one file is the `.toml`"
        ],
        "risks": [
          "`java` and the Kotlin plugin beside `version-catalog` are read from source, not run, to leave the publication as the catalog's alone; the publication tests are the check, and the Kotlin plugin leaves the module if it cannot be kept clean.",
          "A later publication for a Kotlin/JVM module that is not a Gradle plugin (#39) would reach this module through the Kotlin plugin; it must leave out a module that applies `version-catalog`, or the publication is configured twice and the build fails.",
          "`assemble` builds an empty jar that no publication includes and no signing task covers."
        ],
        "source": "plan.md §5.1, §5.3, §5.5, §6.1 to §6.4",
        "link": "plan.md#51-the-module-and-its-publication"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "build-catalog/build.gradle.kts",
          "settings.gradle.kts",
          "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
          "build.gradle.kts"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "`build-catalog` was included in the settings between `build-base` and `build-jvm-library`; its script applies `version-catalog` and the repository's Kotlin JVM, test-set and publication conventions, and the module holds no main source."
          },
          {
            "state": "as-planned",
            "text": "The `catalog` block imports `gradle/libs.versions.toml` as it is, with `from(files(...))`; the generated catalog carries the file's versions, libraries and plugins unchanged."
          },
          {
            "state": "as-planned",
            "text": "The publication `maven` was generated with the `.toml`, a POM with `toml` packaging and no dependencies, and module metadata whose one variant, `versionCatalogElements`, holds the one `.toml` file; no jar is in it."
          },
          {
            "state": "amended",
            "text": "The publication convention's Dokka hook was nested inside the `java-gradle-plugin` hook, so Dokka and its theme reach only a module with both plugins, in either order; the plugin modules render the same API pages as before. Two cases of `PublicationConventionComponentTest` were renamed: the one on a plugin module's javadoc and sources jars, which now checks the convention before and after the kind plugin, and the one on Dokka's publication tasks, whose name now says its module is a Gradle plugin module in Kotlin.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Twelve gating tests have fuller names than the plan's list. Section 9.2 heads the tests of `CatalogAliasesGatingTest`, `CatalogPublicationGatingTest` and `TestSetsGatingTest` with short phrases, six of which name only what is looked at, such as \"the versions\" and \"the POM's coordinates\". In the code each test is named by the outcome it asserts, so a failing one says what no longer holds. Those six are `the tables are metadata, versions, libraries and plugins, in that order`, `the versions table has exactly the listed aliases` and the same for the libraries and the plugins tables, `the …",
              "hash": "af774b088a3d"
            }
          },
          {
            "state": "as-planned",
            "text": "`gradle.properties` was left unchanged: both version lines are still `1.0.0-SNAPSHOT`."
          }
        ],
        "changes": [
          {
            "what": "The case of `PublicationConventionComponentTest` that checks a plugin module's javadoc and sources jars is renamed: it checks the convention applied before or after the kind plugin, and its name says so.",
            "why": "The plan had the case gain the convention-first order under its old name; the name now states both orders it checks. What it asserts for the kind-plugin-first order is unchanged.",
            "when": "Reported at stage verification",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The Dokka case of `PublicationConventionComponentTest` that checks the publication task and Maven Central's is renamed for the module it tests, a Gradle plugin module in Kotlin, and so are the class's two helpers that make such a module.",
            "why": "Its module applies `java-gradle-plugin` beside the Kotlin JVM plugin, and a Kotlin module alone now gets no Dokka, so the old name was no longer true. Its assertions are unchanged.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "plugin-aliases",
      "group": "Code",
      "name": "The framework's three plugins in the catalog",
      "system": "version-catalog",
      "where": "build-catalog/",
      "gap": {
        "kind": "missing",
        "summary": "The catalog file names none of the framework's own plugins. It holds five third-party plugin aliases, and it cannot hold the three the framework publishes, whose version is the build's own.",
        "evidence": [
          "`gradle/libs.versions.toml:14-19` — the five plugin aliases, every one a third party's",
          "`build-base/build.gradle.kts:21`, `build-jvm-library/build.gradle.kts:20`, `build-publishing/build.gradle.kts:20` — the three plugin ids",
          "#1's `research/version-catalog-publication.md:197-199` — the three aliases must not appear in the file, whose plugin versions would have to equal the build's version",
          "#1's `research/version-catalog-publication.md:304-306` — the file's import followed by plugins added in code was read in Gradle's documentation and source, not yet run",
          "`research/catalog-generation.md:24-29` — Gradle writes a plugin added in code with a literal version; a `versionRef` form would add a `[versions]` entry the file does not have to the published catalog",
          "`research/catalog-generation.md:30-34` — Gradle does not fail on a duplicate alias: the file is imported after the code's entries, and its entry replaces the code's with a warning in the log"
        ],
        "source": "../architecture.md §6.2",
        "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
      },
      "options": [
        {
          "id": "added-in-code",
          "name": "The three plugins added in code after the file's import, at the module's version",
          "verdict": "accepted",
          "summary": "Under the aliases `build-base`, `build-jvm-library` and `build-publishing`, at the version the three plugin modules are released at.",
          "why": "Gradle documents a file's import followed by declarations in code as a supported mix, and the plugins' version is the build's own, which the file cannot carry.",
          "source": "../architecture.md §6.2",
          "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
        },
        {
          "id": "ids-read-from-plugin-modules",
          "name": "The plugin ids read from the plugin modules' own declarations",
          "verdict": "declined",
          "summary": "The catalog module derives the three entries from each plugin module's `gradlePlugin` block, so the ids are written once.",
          "why": "Reading another project is what isolated projects forbid; the ids are written in both places and compared in a test of the published catalog instead.",
          "source": "../research/version-catalog-publication.md §5",
          "link": "../research/version-catalog-publication.md#5-pitfalls-and-regrets"
        },
        {
          "id": "aliases-in-the-file",
          "name": "The three plugins written in `gradle/libs.versions.toml`",
          "verdict": "declined",
          "summary": "The three entries kept in the source file beside the carried tools' plugins.",
          "why": "Their version is the build's own, which the file cannot carry, and an entry the file writes would replace the one added in code with only a warning.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-three-plugins-in-the-catalog"
        },
        {
          "id": "framework-version-alias",
          "name": "A version alias for the framework, the three plugins through `versionRef`",
          "verdict": "declined",
          "summary": "One `[versions]` entry for the framework's version, named by each of the three plugins.",
          "why": "It would add an entry to the published `[versions]` that the file does not have, and every alias name is Stable Core from `1.0.0`.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The aliases `build-base`, `build-jvm-library` and `build-publishing` name the framework's three plugin ids.",
            "ref": "plan.md#52-the-three-plugins-in-the-catalog",
            "excerpt": {
              "ref": "plan.md#52-the-three-plugins-in-the-catalog",
              "heading": "5.2 The three plugins in the catalog",
              "paragraph": "The three entries are written in the catalog block, at the plugin ids the three plugin modules declare in their `gradlePlugin` blocks:",
              "hash": "5392caf98dee"
            }
          },
          {
            "text": "The three plugins are added in the module's `catalog` block at the framework's version, written in each entry with no entry in `[versions]`.",
            "ref": "plan.md#52-the-three-plugins-in-the-catalog",
            "excerpt": {
              "ref": "plan.md#52-the-three-plugins-in-the-catalog",
              "heading": "5.2 The three plugins in the catalog",
              "paragraph": "The three entries are written in the catalog block, at the plugin ids the three plugin modules declare in their `gradlePlugin` blocks:",
              "hash": "5392caf98dee"
            }
          },
          {
            "text": "The alias names and the catalog's coordinates are Stable Core from `1.0.0`.",
            "ref": "plan.md#57-stability-tiers",
            "excerpt": {
              "ref": "plan.md#57-stability-tiers",
              "heading": "5.7 Stability tiers",
              "paragraph": "The module adds no Experimental seam. A move of the wrapper's Gradle may change the rendering; the tests compare parsed entries, so only the alias set, the entries and the three plugins are held.",
              "hash": "e07e730ea2e6"
            }
          },
          {
            "text": "The versions the catalog's entries hold are not promised.",
            "ref": "plan.md#57-stability-tiers",
            "excerpt": {
              "ref": "plan.md#57-stability-tiers",
              "heading": "5.7 Stability tiers",
              "paragraph": "The module adds no Experimental seam. A move of the wrapper's Gradle may change the rendering; the tests compare parsed entries, so only the alias set, the entries and the three plugins are held.",
              "hash": "e07e730ea2e6"
            }
          }
        ],
        "defense": "The three plugins are written in code because their version is the build's own, which the file cannot carry, and each entry carries it literally so the published `[versions]` stays the file's. Gradle lets a file entry replace one added in code with only a warning, so the module's tests are what fails a clash, and they also hold the alias names, which are Stable Core from `1.0.0`.",
        "steps": [
          {
            "id": "plugins-in-catalog",
            "what": "Add the three plugins in the module's `catalog` block, at the ids the plugin modules declare and at `project.version`, with no version alias.",
            "files": [
              "build-catalog/build.gradle.kts"
            ],
            "check": "`CatalogPluginsGatingTest` passes: each entry is exactly its id and the build's version",
            "link": "plan.md#52-the-three-plugins-in-the-catalog"
          }
        ],
        "tests": [
          "gating — `CatalogPluginsGatingTest`, new: the three entries at the build's version, none of their aliases in the source file in any spelling, and their ids equal to the ids the plugin modules declare",
          "gating — `CatalogAliasesGatingTest`, new: the plugins' aliases, the three among them, as a literal list"
        ],
        "risks": [
          "An entry under one of the three aliases added to the file by habit would replace the code's entry, with a warning in the log as the only trace; the module's test of a clash is the guard, and CONTRIBUTING says so.",
          "From `1.0.0` a removed or renamed alias breaks a library's script compile and is a major release."
        ],
        "source": "plan.md §5.2, §5.7",
        "link": "plan.md#52-the-three-plugins-in-the-catalog"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "build-catalog/build.gradle.kts"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "The aliases `build-base`, `build-jvm-library` and `build-publishing` were added at the plugin ids the three plugin modules declare in their `gradlePlugin` blocks."
          },
          {
            "state": "as-planned",
            "text": "The three entries were added in the module's `catalog` block after the file's import, each at `project.version` written on the entry; the published `[versions]` table holds the file's seven entries and no framework version."
          },
          {
            "state": "as-planned",
            "text": "The alias names and the coordinates `io.github.spartanlaboratories:build-catalog` were published as the plan names them; the module adds no Experimental seam."
          },
          {
            "state": "as-planned",
            "text": "Nothing in the module pins the entries' versions: they are the file's, as it stands, and the three plugins' are the build's."
          }
        ]
      }
    },
    {
      "id": "catalog-tests",
      "group": "Tests",
      "name": "The catalog's tests",
      "system": "version-catalog",
      "where": "build-catalog/src/test/",
      "gap": {
        "kind": "missing",
        "summary": "No test covers the published catalog. The gating test of the catalog files pins the file's own aliases only, while every alias name a library's scripts will name is Stable Core from `1.0.0`.",
        "evidence": [
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt:36-60` — the file's five plugin and three library aliases, pinned",
          "#1's `architecture.md:872` — a removed or renamed alias fails a library's script compile, and none can be put behind an opt-in",
          "#1's `research/version-catalog-publication.md:200-202` — the plugin ids, written in the catalog module and in each plugin module, compared in a test of the published catalog",
          "#1's `research/version-catalog-publication.md:205-206` — snapshots are not on Central, so a test that resolves the catalog uses a local repository",
          "`research/catalog-generation.md:298-303` — the published file is Gradle's own rendering of the source, so a test compares parsed entries, and only the module's own checks stop a file entry that replaces one of the three plugins",
          "`research/catalog-module-tests.md:47-50` — under isolated projects another module cannot read the catalog module's POM or `.module` file, nor reach its tasks",
          "`research/catalog-module-tests.md:144-146` — the publication convention's one catalog test applies `version-catalog` alone, so nothing pins the publication of a catalog module that also applies the Kotlin JVM plugin"
        ],
        "source": "../architecture.md §9",
        "link": "../architecture.md#9-extension-and-stability"
      },
      "options": [
        {
          "id": "pin-entries-and-aliases",
          "name": "Tests of the module that pin its plugin entries and its alias set",
          "verdict": "accepted",
          "summary": "The catalog's plugin entries are exactly the three ids at the build's version, and its whole alias set is pinned.",
          "why": "Every alias name is Stable Core from `1.0.0`, so a removed or renamed alias has to fail a test here before it can fail a library.",
          "source": "../architecture.md §6.2",
          "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
        },
        {
          "id": "compare-texts",
          "name": "Tests that compare the published file's text with the source",
          "verdict": "declined",
          "summary": "The generated `.toml` held to the source file line by line.",
          "why": "The published file is Gradle's own rendering of the catalog, with its header, order and spelling, so the texts differ where the meaning does not; the tests compare parsed entries.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-what-gradle-publishes"
        },
        {
          "id": "toml-library",
          "name": "A TOML library in the module's tests",
          "verdict": "declined",
          "summary": "The two forms of the file read by a TOML parser added as a test dependency.",
          "why": "Both forms hold one entry per line, so a small line reader that refuses any other form reads them with no new dependency.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-modules-tests"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Gating tests pin each of the three plugin entries to its id and the build's version.",
            "ref": "plan.md#54-the-modules-tests",
            "excerpt": {
              "ref": "plan.md#54-the-modules-tests",
              "heading": "5.4 The module's tests",
              "paragraph": "Sets. The module declares the gating set and the deterministic set: `testSets { declare(TestSet.GATING, TestSet.DETERMINISTIC) }`. The gating tests are the module's pre-commit checks of what it publishes (R-12: they cover the new module before it is committed, and read the files its own build generates, as `build-base`'s read its POM). The reader they stand on is a pure function of text, whose behaviour on both forms of the file is worth knowing before a real file is read: its tests are the deterministic set's, which R-12 reserves for pure input-to-output mappings, and they read no file and …",
              "hash": "1adcd8c1db4e"
            }
          },
          {
            "text": "Gating tests pin the three ids to the ids the plugin modules declare.",
            "ref": "plan.md#54-the-modules-tests",
            "excerpt": {
              "ref": "plan.md#54-the-modules-tests",
              "heading": "5.4 The module's tests",
              "paragraph": "Sets. The module declares the gating set and the deterministic set: `testSets { declare(TestSet.GATING, TestSet.DETERMINISTIC) }`. The gating tests are the module's pre-commit checks of what it publishes (R-12: they cover the new module before it is committed, and read the files its own build generates, as `build-base`'s read its POM). The reader they stand on is a pure function of text, whose behaviour on both forms of the file is worth knowing before a real file is read: its tests are the deterministic set's, which R-12 reserves for pure input-to-output mappings, and they read no file and …",
              "hash": "1adcd8c1db4e"
            }
          },
          {
            "text": "Gating tests pin the aliases of each table of the published catalog.",
            "ref": "plan.md#54-the-modules-tests",
            "excerpt": {
              "ref": "plan.md#54-the-modules-tests",
              "heading": "5.4 The module's tests",
              "paragraph": "Sets. The module declares the gating set and the deterministic set: `testSets { declare(TestSet.GATING, TestSet.DETERMINISTIC) }`. The gating tests are the module's pre-commit checks of what it publishes (R-12: they cover the new module before it is committed, and read the files its own build generates, as `build-base`'s read its POM). The reader they stand on is a pure function of text, whose behaviour on both forms of the file is worth knowing before a real file is read: its tests are the deterministic set's, which R-12 reserves for pure input-to-output mappings, and they read no file and …",
              "hash": "1adcd8c1db4e"
            }
          },
          {
            "text": "A gating test fails the build when one of the three aliases is also an alias of the source file.",
            "ref": "plan.md#54-the-modules-tests",
            "excerpt": {
              "ref": "plan.md#54-the-modules-tests",
              "heading": "5.4 The module's tests",
              "paragraph": "Sets. The module declares the gating set and the deterministic set: `testSets { declare(TestSet.GATING, TestSet.DETERMINISTIC) }`. The gating tests are the module's pre-commit checks of what it publishes (R-12: they cover the new module before it is committed, and read the files its own build generates, as `build-base`'s read its POM). The reader they stand on is a pure function of text, whose behaviour on both forms of the file is worth knowing before a real file is read: its tests are the deterministic set's, which R-12 reserves for pure input-to-output mappings, and they read no file and …",
              "hash": "1adcd8c1db4e"
            }
          },
          {
            "text": "Gating tests pin that the published catalog holds the source file's entries and the three plugins and nothing else.",
            "ref": "plan.md#54-the-modules-tests",
            "excerpt": {
              "ref": "plan.md#54-the-modules-tests",
              "heading": "5.4 The module's tests",
              "paragraph": "Sets. The module declares the gating set and the deterministic set: `testSets { declare(TestSet.GATING, TestSet.DETERMINISTIC) }`. The gating tests are the module's pre-commit checks of what it publishes (R-12: they cover the new module before it is committed, and read the files its own build generates, as `build-base`'s read its POM). The reader they stand on is a pure function of text, whose behaviour on both forms of the file is worth knowing before a real file is read: its tests are the deterministic set's, which R-12 reserves for pure input-to-output mappings, and they read no file and …",
              "hash": "1adcd8c1db4e"
            }
          },
          {
            "text": "Gating tests pin the POM and the module metadata of the publication.",
            "ref": "plan.md#92-gating-set-gatingbuildcatalog",
            "excerpt": {
              "ref": "plan.md#92-gating-set-gatingbuildcatalog",
              "heading": "9.2 Gating set (`gating/build/catalog/`)",
              "paragraph": "",
              "hash": "0d4aa97b999d"
            }
          },
          {
            "text": "Deterministic tests cover the reader of the catalog file's two forms.",
            "ref": "plan.md#91-deterministic-set-deterministicbuildcatalog",
            "excerpt": {
              "ref": "plan.md#91-deterministic-set-deterministicbuildcatalog",
              "heading": "9.1 Deterministic set (`deterministic/build/catalog/`)",
              "paragraph": "The reader is tested on literal text, in both forms, with no file and no property.",
              "hash": "aff6f91335d9"
            }
          }
        ],
        "defense": "The tests live in the module, since under isolated projects no other module may reach its tasks or its build folder. They read the files its own build generates and compare parsed entries, and start no nested build. The reader they stand on is a pure function of text, so its tests are deterministic and read no file.",
        "steps": [
          {
            "id": "reader",
            "what": "Write `CatalogToml`, a line reader of the catalog file's two forms that refuses any other form with its line, with its deterministic tests, and declare the deterministic set.",
            "files": [
              "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/CatalogToml.kt",
              "build-catalog/src/test/kotlin/com/spartanlabs/testing/deterministic/build/catalog/CatalogTomlDeterministicTest.kt",
              "build-catalog/build.gradle.kts"
            ],
            "check": "`CatalogTomlDeterministicTest` passes",
            "link": "plan.md#65-tsupportcatalogcatalogtomlkt-new"
          },
          {
            "id": "gating-wiring",
            "what": "Declare the gating set, the harness and API version 2.4, and give `gatingTest` and `test` the repository's folder and the files they read as inputs.",
            "files": [
              "build-catalog/build.gradle.kts"
            ],
            "check": "`./gradlew :build-catalog:check` runs both sets after the generating tasks",
            "link": "plan.md#54-the-modules-tests"
          },
          {
            "id": "loaders",
            "what": "Write `PublishedCatalog` and `FrameworkPlugins`, the loaders of the repository's and the module's generated files and the expected ids.",
            "files": [
              "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/PublishedCatalog.kt",
              "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/FrameworkPlugins.kt"
            ],
            "check": "the gating tests load the files they read",
            "link": "plan.md#66-tsupportcatalogpublishedcatalogkt-tsupportcatalogframeworkpluginskt-new"
          },
          {
            "id": "gating-classes",
            "what": "Write the five gating classes: the plugin entries, the alias sets, the content, the publication and the test-set folders.",
            "files": [
              "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/"
            ],
            "check": "`./gradlew :build-catalog:check` passes",
            "link": "plan.md#68-tgatingbuildcatalog-new"
          }
        ],
        "tests": [
          "deterministic — `CatalogTomlDeterministicTest`, new: both forms of the file read to one shape, aliases normalised, both line ends read alike, and each refused form failing with its line",
          "gating — `CatalogPluginsGatingTest`, new: the three entries, the clash with the source file and the ids the plugin modules declare",
          "gating — `CatalogAliasesGatingTest`, new: the tables in order, no bundles, each table's aliases as a literal list and every reference resolved",
          "gating — `CatalogContentGatingTest`, new: the versions, libraries and plugins of the source file, and the three beside them",
          "gating — `CatalogPublicationGatingTest`, new: the POM's name, description, coordinates and `toml` packaging, and one variant with one `.toml` file",
          "gating — `TestSetsGatingTest`, new: the test-set folders equal the declared sets"
        ],
        "risks": [
          "The generated form is derived from Gradle's writer, not produced by a build; a spelling the reader does not know fails the parse with its line, so the first run shows it.",
          "A move of the wrapper's Gradle that changes the writer or the file-wins order fails the tests at the move.",
          "Two tests pin the file's alias set: an alias added, renamed or removed fails `CatalogsGatingTest` and `CatalogAliasesGatingTest` until both lists change."
        ],
        "source": "plan.md §5.4, §9",
        "link": "plan.md#54-the-modules-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "build-catalog/build.gradle.kts",
          "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/CatalogToml.kt",
          "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/PublishedCatalog.kt",
          "build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/FrameworkPlugins.kt",
          "build-catalog/src/test/kotlin/com/spartanlabs/testing/deterministic/build/catalog/CatalogTomlDeterministicTest.kt",
          "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "`CatalogPluginsGatingTest` was written to read each of `build-base`, `build-jvm-library` and `build-publishing` in the generated catalog as exactly its id and the build's version, with no version reference."
          },
          {
            "state": "as-planned",
            "text": "A test of `CatalogPluginsGatingTest` compares each of the three ids with the id its plugin module's script declares and with the generated entry's id."
          },
          {
            "state": "amended",
            "text": "`CatalogAliasesGatingTest` was written to pin the tables `metadata`, `versions`, `libraries` and `plugins` in that order, no bundles, each table's aliases as a literal list, and every version reference resolved, the libraries' and the plugins' each on its own. Its three alias tests are named for the outcome they assert, not by the plan's names.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Twelve gating tests have fuller names than the plan's list. Section 9.2 heads the tests of `CatalogAliasesGatingTest`, `CatalogPublicationGatingTest` and `TestSetsGatingTest` with short phrases, six of which name only what is looked at, such as \"the versions\" and \"the POM's coordinates\". In the code each test is named by the outcome it asserts, so a failing one says what no longer holds. Those six are `the tables are metadata, versions, libraries and plugins, in that order`, `the versions table has exactly the listed aliases` and the same for the libraries and the plugins tables, `the …",
              "hash": "af774b088a3d"
            }
          },
          {
            "state": "as-planned",
            "text": "A test of `CatalogPluginsGatingTest` fails when one of the three aliases, normalised, is an alias of any table of `gradle/libs.versions.toml`, where Gradle itself only warns."
          },
          {
            "state": "as-planned",
            "text": "`CatalogContentGatingTest` was written: the generated versions and libraries equal the file's, and the generated plugins less the three equal the file's."
          },
          {
            "state": "amended",
            "text": "`CatalogPublicationGatingTest` was written to pin the POM's name, description, coordinates, `toml` packaging and empty dependencies, and the module metadata's one variant, `versionCatalogElements`, with one `.toml` file and no dependency or constraint. Its two tests of the POM's name, description and coordinates are named for the outcome they assert, not by the plan's names.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Twelve gating tests have fuller names than the plan's list. Section 9.2 heads the tests of `CatalogAliasesGatingTest`, `CatalogPublicationGatingTest` and `TestSetsGatingTest` with short phrases, six of which name only what is looked at, such as \"the versions\" and \"the POM's coordinates\". In the code each test is named by the outcome it asserts, so a failing one says what no longer holds. Those six are `the tables are metadata, versions, libraries and plugins, in that order`, `the versions table has exactly the listed aliases` and the same for the libraries and the plugins tables, `the …",
              "hash": "af774b088a3d"
            }
          },
          {
            "state": "amended",
            "text": "`CatalogToml`, the reader of both forms of the file in the module's test support, was written with `CatalogTomlDeterministicTest`, 22 tests in the deterministic set. It refuses each form the plan lists, with its line, but takes an entry's quoted key, its quotes kept in the alias, and does not check the values of `[metadata]`; the tests cover five refusals more than the plan lists, each refusal checked by its line and its reason.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Twelve gating tests have fuller names than the plan's list. Section 9.2 heads the tests of `CatalogAliasesGatingTest`, `CatalogPublicationGatingTest` and `TestSetsGatingTest` with short phrases, six of which name only what is looked at, such as \"the versions\" and \"the POM's coordinates\". In the code each test is named by the outcome it asserts, so a failing one says what no longer holds. Those six are `the tables are metadata, versions, libraries and plugins, in that order`, `the versions table has exactly the listed aliases` and the same for the libraries and the plugins tables, `the …",
              "hash": "af774b088a3d"
            }
          }
        ],
        "changes": [
          {
            "what": "`CatalogTomlDeterministicTest` has five refusal cases more than the plan lists: a library and a plugin that are not inline tables, a field of an inline table with no `=`, a `module` with an empty part and a `module` with a second colon.",
            "why": "The reader refuses these forms too, and no test covered those refusals.",
            "when": "Correction of Quality Review 1",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Every refusal case of `CatalogTomlDeterministicTest` also asserts the reason in the message, beside the line the plan asks for.",
            "why": "By its line alone, a case could pass when another check refused its text.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Twelve gating tests, those of `CatalogAliasesGatingTest`, `CatalogPublicationGatingTest` and `TestSetsGatingTest`, have fuller names than the plan's list: each is named for the outcome it asserts.",
            "why": "The plan heads them with short phrases, six of which name only what is looked at; a failing test now says what no longer holds. They assert what the plan lists. Five of them took these names in the Correction of Quality Review 1.",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`CatalogToml` takes an entry's quoted key, its quotes kept in the alias, and does not check the values of `[metadata]`.",
            "why": "The plan has a form the reader does not know fail the parse, and its list does not name a quoted key. Neither catalog file has one, the one value of `[metadata]` is Gradle's own `format.version`, and the reader's KDoc says what it does not check.",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`PublishedCatalog.pom` throws an `org.xml.sax.SAXException` for a POM that is not well-formed XML or declares a DOCTYPE, where the plan has an `IllegalArgumentException`.",
            "why": "It is the exception of the harness's own reader, `PomFile.parse`, which the design has the harness own; the test fails with the reader's message either way.",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The comments go further than the plan lists: the reader and its test have regions by topic, the TOML texts and the regular expressions carry the editor's language hints, and line comments give the reasons behind the reader's splits and the six orders of the plugins.",
            "why": "The code they stand beside is the plan's; the plan's list of comments names none of them.",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "The README, the CHANGELOG and CONTRIBUTING",
      "system": "version-catalog",
      "where": "README.md, CHANGELOG.md, CONTRIBUTING.md",
      "gap": {
        "kind": "missing",
        "summary": "The README has no part for the catalog. It names a version catalog in its first sentence and has a section for each plugin, and the framework line's CHANGELOG has no entry for the catalog under its unreleased section.",
        "evidence": [
          "`README.md:3` — the framework's build logic includes a version catalog",
          "`README.md:11`, `README.md:53`, `README.md:138` — the sections of the three plugins, none for the catalog",
          "`CHANGELOG.md:9` — the `Unreleased` section",
          "#1's `architecture.md:955-957` — each unit adds its part to the README and its entry under `## [Unreleased]`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-prose",
          "name": "The unit's part in the README and its entry in the CHANGELOG",
          "verdict": "accepted",
          "summary": "What the catalog holds and its aliases, and an entry under `## [Unreleased]` in the root CHANGELOG.",
          "why": "What lands on the default branch is described where a reader looks first.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gains a section on the version catalog with its coordinates, its aliases and their accessors, and an import snippet.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched. Level 2 (the Dokka API reference) is unchanged: the three plugin modules render the same pages, and the catalog has none. Level 4 (the boards) follows from the documents.",
              "hash": "3d0cde20ba70"
            }
          },
          {
            "text": "The CHANGELOG gains one entry under `## [Unreleased]`, `### Added`.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched. Level 2 (the Dokka API reference) is unchanged: the three plugin modules render the same pages, and the catalog has none. Level 4 (the boards) follows from the documents.",
              "hash": "3d0cde20ba70"
            }
          },
          {
            "text": "CONTRIBUTING gains a paragraph on a catalog module.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched. Level 2 (the Dokka API reference) is unchanged: the three plugin modules render the same pages, and the catalog has none. Level 4 (the boards) follows from the documents.",
              "hash": "3d0cde20ba70"
            }
          },
          {
            "text": "CONTRIBUTING's conventions table says the publication convention gives Dokka to a Gradle plugin module.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched. Level 2 (the Dokka API reference) is unchanged: the three plugin modules render the same pages, and the catalog has none. Level 4 (the boards) follows from the documents.",
              "hash": "3d0cde20ba70"
            }
          }
        ],
        "defense": "Documents only. The README gains the catalog's own section and the CHANGELOG its entry, and CONTRIBUTING says how a catalog module is held. The narrowing of Dokka gets no CHANGELOG entry: it changes only the repository's unpublished build logic and no module's output.",
        "steps": [
          {
            "id": "prose-readme",
            "what": "Write the README's section on the version catalog, between the publishing plugin and Building, and name `build-catalog` in Building.",
            "files": [
              "README.md"
            ],
            "check": "the section holds the coordinates, the aliases with their accessors, the stability sentence and the import snippet",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "prose-changelog",
            "what": "Add one bullet under `## [Unreleased]`, `### Added`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the bullet sits beside the other modules' bullets",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "prose-contributing",
            "what": "Write CONTRIBUTING's paragraph on a catalog module, and its rows of the conventions table, the catalogs, the commit scopes and the commands.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the conventions table says the publication convention gives Dokka to a Gradle plugin module",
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
        "files": [
          "README.md",
          "CHANGELOG.md",
          "CONTRIBUTING.md"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "The README's section \"The version catalog\" was written between the publishing plugin and Building: the coordinates, what the catalog holds, the import snippet, a table of every alias with its accessor, and the promise that the coordinates and alias names are API from `1.0.0`; Building names `build-catalog`."
          },
          {
            "state": "as-planned",
            "text": "One `build-catalog` entry was added under `## [Unreleased]`, `### Added`, beside the other modules' entries."
          },
          {
            "state": "as-planned",
            "text": "CONTRIBUTING's section \"A catalog module\" was written, with the module's `catalog` block, its plugin ids and its tests; the catalogs, the commit scopes and the commands name the module too."
          },
          {
            "state": "as-planned",
            "text": "CONTRIBUTING's conventions table now says the publication convention gives Dokka with the organization's theme to a Gradle plugin module, and that the catalog module applies the Kotlin JVM convention for its tests alone."
          }
        ]
      }
    },
    {
      "id": "plugin-module-ties",
      "group": "Left for later",
      "name": "The tests that tie a plugin module to the file",
      "system": "version-catalog",
      "where": "build-base/, build-jvm-library/, build-publishing/",
      "gap": {
        "kind": "missing",
        "summary": "The tests that hold a plugin module to the catalog file are outside this unit. Each plugin module carries its plugins at the file's versions, and the test that guards it belongs to that plugin's own unit.",
        "evidence": [
          "#1's `architecture.md:655-656` — the plugin modules share the file at build time, guarded by tests of each plugin module's runtime classpath and of the generated constants",
          "#1's `architecture.md:968` — unit 8's scope; the tests that tie a plugin module to the file belong to each plugin's unit",
          "#1's `consequences.md:174-176` — unit 8 publishes the file; those tests are each plugin's unit's"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "each-plugin-unit",
          "name": "Left to each plugin's own unit",
          "verdict": "accepted",
          "summary": "The base, JVM library and publishing plugins' units hold their modules to the file.",
          "why": "The tie is a fact of each plugin module, and those modules are their own units'.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The tests that tie a plugin module to the file stay with each plugin's own unit.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The tests that tie a plugin module to the file. That each plugin module's runtime classpath holds the file's version of every plugin it carries and that its generated constants equal the file belong to each plugin's own unit; `build-base` and its siblings already carry them (`PublishedPluginGatingTest`, `BuildVersionsGatingTest`). This module reads the three plugin modules' scripts for one fact only: their plugin ids. · The catalog as a library imports it, and Maven Central. Importing the catalog by its coordinates, resolving its accessors in a library's `plugins {}` block and a publication …",
              "hash": "149bb6aa0520"
            }
          }
        ],
        "defense": "The tie of a plugin module to the file is a fact of that module, and each plugin's unit already carries its tests. The catalog module reads the plugin modules' scripts for one fact only, their plugin ids.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No test tying a plugin module to the file was added: `build-base`, `build-jvm-library` and `build-publishing` keep their own `PublishedPluginGatingTest` and `BuildVersionsGatingTest` unchanged, and the catalog module reads their scripts for their plugin ids alone.",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "Each follow-up of `plan.md` section 13 is a row above, but for four:",
              "hash": "81f956105a08"
            }
          }
        ]
      }
    },
    {
      "id": "catalog-as-consumed",
      "group": "Left for later",
      "name": "The catalog as a library imports it, and Maven Central",
      "system": "version-catalog",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "risk",
        "summary": "Nothing in this unit imports the catalog as a library does. Its import by coordinates is the acceptance tests', and Maven Central meets the catalog first at the first release.",
        "evidence": [
          "#1's `architecture.md:571` — the acceptance tests import the catalog by coordinates, with Maven Central as the only other repository",
          "#1's `architecture.md:575-576` — they also assert that the catalog's plugins are exactly the three ids at the build's version",
          "#1's `architecture.md:207` — assumption A11: Central accepts the catalog under the namespace",
          "#1's `consequences.md:44` — Maven Central meets the catalog first at the first release"
        ],
        "source": "../architecture.md §6.9",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "acceptance-and-release",
          "name": "Left to the acceptance tests and the first release",
          "verdict": "accepted",
          "summary": "The acceptance tests import the catalog from the file repository every module of the framework line publishes to; the first release publishes it to Central with the plugin modules.",
          "why": "A library's import needs the whole framework line published, which the acceptance tests' module is built on, and Central takes no snapshot.",
          "source": "../architecture.md §6.9",
          "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "A library's import of the catalog by its coordinates is under test in the acceptance tests.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The tests that tie a plugin module to the file. That each plugin module's runtime classpath holds the file's version of every plugin it carries and that its generated constants equal the file belong to each plugin's own unit; `build-base` and its siblings already carry them (`PublishedPluginGatingTest`, `BuildVersionsGatingTest`). This module reads the three plugin modules' scripts for one fact only: their plugin ids. · The catalog as a library imports it, and Maven Central. Importing the catalog by its coordinates, resolving its accessors in a library's `plugins {}` block and a publication …",
              "hash": "149bb6aa0520"
            }
          },
          {
            "text": "The catalog reaches Maven Central at the first release.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The tests that tie a plugin module to the file. That each plugin module's runtime classpath holds the file's version of every plugin it carries and that its generated constants equal the file belong to each plugin's own unit; `build-base` and its siblings already carry them (`PublishedPluginGatingTest`, `BuildVersionsGatingTest`). This module reads the three plugin modules' scripts for one fact only: their plugin ids. · The catalog as a library imports it, and Maven Central. Importing the catalog by its coordinates, resolving its accessors in a library's `plugins {}` block and a publication …",
              "hash": "149bb6aa0520"
            }
          }
        ],
        "defense": "A library's import needs the whole framework line published, which the acceptance tests set up, and Maven Central takes no snapshot, so nothing here uploads. Nothing in this repository resolves the published catalog.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No test imports the catalog by its coordinates: that import, with Maven Central as the only other repository, and the check of the framework's own files with the catalog's `.toml`, POM and module metadata, are left to #12, which is open.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7] `jvm-library-plugin`, [#8][i8] `publishing-plugin` and [#9][i9] `publication-checks` have landed, and this unit's seams with them are pinned to their code as built in `plan.md` section 12. What each later unit takes from this one:",
              "hash": "022e6ef86ec4"
            }
          },
          {
            "state": "as-planned",
            "text": "Nothing was uploaded: both version lines stay at `1.0.0-SNAPSHOT`, and the catalog reaches Maven Central at the first release, #14, which is open.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7] `jvm-library-plugin`, [#8][i8] `publishing-plugin` and [#9][i9] `publication-checks` have landed, and this unit's seams with them are pinned to their code as built in `plan.md` section 12. What each later unit takes from this one:",
              "hash": "022e6ef86ec4"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published: the framework line gains `build-catalog`, a version catalog with no jar, holding the file's versions, libraries and plugins and the framework's three plugins at the framework's version, and both version lines stay at `1.0.0-SNAPSHOT` until the first release. The catalog's coordinates and alias names are Stable Core from `1.0.0`. The plugin modules publish what they did: the publication convention now gives Dokka only to a Gradle plugin module.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; the catalog's first release is #14's"
    },
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:build-catalog`",
        "kind": "artifact",
        "system": "version-catalog",
        "effect": "additive",
        "summary": "A new module of the framework line, unreleased: its publication holds the `.toml`, a POM with `toml` packaging and module metadata with one variant, `versionCatalogElements`, and no jar of any kind.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "`build-base`, `build-jvm-library` and `build-publishing`",
        "kind": "artifact",
        "system": null,
        "effect": "none",
        "summary": "They render the same API pages, the list of pages each renders equal to the one recorded before the change, and publish the same javadoc jars, POMs and module metadata: as Gradle plugin modules they keep Dokka from the convention.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that imports the catalog",
        "kind": "consumer",
        "system": "version-catalog",
        "effect": "additive",
        "summary": "From the first release it takes the carried tools' versions and the framework's three plugins from one pin, applying the plugins as `<catalog>.plugins.build.base`, `.build.jvm.library` and `.build.publishing`; nothing imports it before then.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "Anyone running the build",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "`./gradlew build` also generates the catalog, its POM and its module metadata and runs the module's gating and deterministic sets, all in the first CI job; the API docs and plugin-test jobs are unchanged.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#11 to #14, the later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The markers configure their own Dokka; the acceptance tests import the catalog by its coordinates, find its `.toml`, POM and module metadata and no jar, and may move its reader to the harness, with what the reader does not check; the project site has no API pages for it; the first release publishes it at `1.0.0` and freezes its names.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A library, at its move after the first release",
        "system": "version-catalog",
        "need": "optional",
        "summary": "Imports the catalog by its coordinates in its settings, applies the framework's plugins by alias, and keeps its own catalog for its own dependencies.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A publication for a Kotlin/JVM module that is not a Gradle plugin (#39)",
        "system": null,
        "need": "required",
        "summary": "Its branch of the publication convention leaves out a module that applies `version-catalog`, in either order, or the publication is configured twice and the build fails.",
        "link": "consequences.md#5-neighbouring-issues"
      }
    ],
    "api": [
      {
        "surface": "The coordinates `io.github.spartanlaboratories:build-catalog` and the `toml` packaging",
        "system": "version-catalog",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "A new artifact of the framework line, Stable Core from `1.0.0`.",
        "link": "plan.md#57-stability-tiers"
      },
      {
        "surface": "The catalog's alias names: the file's and `build-base`, `build-jvm-library`, `build-publishing`",
        "system": "version-catalog",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "They grow only by new aliases: a removed or renamed alias breaks a library's script compile and is a major release, a new one a feature release. The versions the entries hold carry no promise.",
        "link": "plan.md#57-stability-tiers"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.4",
        "system": "version-catalog",
        "what": "The reader the acceptance tests may move to the harness takes an entry's quoted key for another alias and does not check the values of `[metadata]`, so what it does not check moves with it.",
        "why": "The plan had every form the reader does not know fail the parse. Neither catalog file has a quoted key, and the reader's KDoc says what it does not check.",
        "when": "At the landing, from the reconciled documents",
        "link": "consequences.md#8-known-gaps"
      }
    ],
    "dump": {
      "computed": {
        "base": "310b65f",
        "merge": "3571fa9",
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
        }
      ]
    }
  },
  "tests": {
    "updated": "2026-12-21T14:53:42Z",
    "added": [
      {
        "class": "CatalogTomlDeterministicTest",
        "module": "build-catalog",
        "testSet": "deterministic",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/deterministic/build/catalog/CatalogTomlDeterministicTest.kt",
        "tests": 22,
        "rows": [
          "catalog-tests"
        ],
        "stage": "reader",
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        }
      },
      {
        "class": "CatalogPluginsGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogPluginsGatingTest.kt",
        "tests": 3,
        "rows": [
          "plugin-aliases",
          "catalog-tests"
        ],
        "stage": "catalog-tests",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        }
      },
      {
        "class": "CatalogAliasesGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogAliasesGatingTest.kt",
        "tests": 6,
        "rows": [
          "catalog-tests"
        ],
        "stage": "catalog-tests",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        }
      },
      {
        "class": "CatalogContentGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogContentGatingTest.kt",
        "tests": 3,
        "rows": [
          "catalog-tests"
        ],
        "stage": "catalog-tests",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        }
      },
      {
        "class": "CatalogPublicationGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/CatalogPublicationGatingTest.kt",
        "tests": 5,
        "rows": [
          "catalog-module",
          "catalog-tests"
        ],
        "stage": "catalog-tests",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-catalog",
        "testSet": "gating",
        "path": "build-catalog/src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "catalog-tests"
        ],
        "stage": "catalog-tests",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        }
      }
    ],
    "amended": [
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "rows": [
          "catalog-module"
        ],
        "stage": "convention",
        "result": {
          "state": "passed",
          "passed": 25,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        },
        "tests": 25
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "rows": [
          "catalog-module"
        ],
        "stage": "convention",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        },
        "tests": 3
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "rows": [
          "catalog-module"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        },
        "tests": 16
      }
    ],
    "relevant": [
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-21T14:53:42Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-base": {
          "component": 6,
          "integration": 7,
          "deterministic": 1
        },
        "build-jvm-library": {
          "component": 4,
          "integration": 5,
          "deterministic": 2
        },
        "build-publishing": {
          "component": 16,
          "integration": 16,
          "deterministic": 11
        }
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
        "what": "A substage's completion was recorded at 2026-12-21 04:21:13 UTC: The time sent was mistyped; the clock read 04:20:32 when the step completed. It is recorded at 04:20:32 UTC.",
        "when": "2026-12-21",
        "retime": {
          "event": "step-complete",
          "from": "2026-12-21T04:21:13Z",
          "to": "2026-12-21T04:20:32Z"
        }
      },
      {
        "what": "The catalog tests' change on test names read five gating tests, three in `CatalogAliasesGatingTest` and two in `CatalogPublicationGatingTest`; it reads twelve, in those two classes and `TestSetsGatingTest`, as the as-built record at the merge lists them and the code at `3571fa9` has them.",
        "when": "2026-12-21"
      }
    ]
  },
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html",
    "5": "../5-ci/dashboard.html",
    "6": "../6-base-plugin/dashboard.html",
    "7": "../7-jvm-library-plugin/dashboard.html",
    "8": "../8-publishing-plugin/dashboard.html",
    "9": "../9-published-output-checks/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "version-catalog": "../../../dashboards/version-catalog/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html"
    }
  }
}
);
