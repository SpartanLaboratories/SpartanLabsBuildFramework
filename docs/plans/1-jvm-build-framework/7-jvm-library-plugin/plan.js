/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 7,
  "slug": "7-jvm-library-plugin",
  "folder": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin",
  "kind": "issue",
  "title": "The JVM library plugin",
  "issueTitle": "The JVM library plugin",
  "function": "Adds the module `build-jvm-library` and its plugin `io.github.spartanlaboratories.build.jvm-library`, which makes a module a Kotlin/JVM library of the organization on the base plugin: it applies the base plugin and Kotlin/JVM; sets the Kotlin language and API version, and the Java floor's compiler options and Java compatibility, from the settings on `spartanBuild`; turns on explicit API mode; applies the binary-compatibility check with the library's opt-in marker (`apiDump`, `apiCheck`, dumps in `api/`); hands the `test` source set to the base plugin's target seam; and fails with a clear message on a `build-base` of another framework version. Its tests settle whether the binary-compatibility validator 0.18.2 works on the Kotlin Gradle plugin 2.5.0. Nothing is published, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-13T23:18:46Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-7-jvm-library-plugin",
  "baseline": {
    "ref": "main",
    "sha": "46303221491ab93b8e743a926ad48eae0091726d",
    "date": "2026-12-13"
  },
  "asBuilt": {
    "sha": "7e64a26901f97d883800f1724575483b3c1603d1",
    "merge": "7e64a26901f97d883800f1724575483b3c1603d1",
    "pr": 31,
    "date": "2026-12-14",
    "at": "2026-12-14T06:37:14Z",
    "footprint": {
      "computed": {
        "base": "4630322",
        "merge": "7e64a26",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 59,
        "add": 42441,
        "del": 5160,
        "byKind": {
          "code": {
            "files": 6,
            "add": 229,
            "del": 11
          },
          "tests": {
            "files": 20,
            "add": 1699,
            "del": 30
          },
          "dump": {
            "files": 1,
            "add": 0,
            "del": 0
          },
          "build": {
            "files": 3,
            "add": 85,
            "del": 1
          },
          "documents": {
            "files": 13,
            "add": 11414,
            "del": 16
          },
          "boards": {
            "files": 16,
            "add": 29014,
            "del": 5102
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 26,
          "add": 40318,
          "del": 5106,
          "kinds": {
            "documents": 11308,
            "boards": 34116
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 22,
              "add": 40184,
              "del": 5018,
              "kinds": {
                "documents": 11308,
                "boards": 33894
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 19,
                  "add": 39143,
                  "del": 4820,
                  "kinds": {
                    "documents": 11308,
                    "boards": 32655
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 8,
                      "add": 28697,
                      "del": 0,
                      "kinds": {
                        "documents": 11278,
                        "boards": 17419
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/6-base-plugin/",
                      "files": 5,
                      "add": 4343,
                      "del": 1369,
                      "kinds": {
                        "documents": 7,
                        "boards": 5705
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
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 134,
              "del": 88,
              "kinds": {
                "boards": 222
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-jvm-library/",
          "files": 23,
          "add": 1945,
          "del": 0,
          "kinds": {
            "code": 206,
            "tests": 1659,
            "dump": 0,
            "build": 80
          },
          "system": "jvm-library-plugin",
          "children": [
            {
              "path": "build-jvm-library/src/",
              "files": 21,
              "add": 1865,
              "del": 0,
              "kinds": {
                "code": 206,
                "tests": 1659
              },
              "system": "jvm-library-plugin",
              "children": [
                {
                  "path": "build-jvm-library/src/test/",
                  "files": 18,
                  "add": 1659,
                  "del": 0,
                  "kinds": {
                    "tests": 1659
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/test/kotlin/",
                      "files": 18,
                      "add": 1659,
                      "del": 0,
                      "kinds": {
                        "tests": 1659
                      },
                      "system": "jvm-library-plugin"
                    }
                  ]
                },
                {
                  "path": "build-jvm-library/src/main/",
                  "files": 3,
                  "add": 206,
                  "del": 0,
                  "kinds": {
                    "code": 206
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/main/kotlin/",
                      "files": 3,
                      "add": 206,
                      "del": 0,
                      "kinds": {
                        "code": 206
                      },
                      "system": "jvm-library-plugin"
                    }
                  ]
                }
              ]
            },
            {
              "path": "build-jvm-library/api/",
              "files": 1,
              "add": 0,
              "del": 0,
              "kinds": {
                "dump": 0
              },
              "system": "jvm-library-plugin"
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 1,
          "add": 34,
          "del": 25,
          "kinds": {
            "tests": 59
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 1,
              "add": 34,
              "del": 25,
              "kinds": {
                "tests": 59
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 1,
                  "add": 34,
                  "del": 25,
                  "kinds": {
                    "tests": 59
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 1,
                      "add": 34,
                      "del": 25,
                      "kinds": {
                        "tests": 59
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
          "path": "build-base/",
          "files": 4,
          "add": 29,
          "del": 16,
          "kinds": {
            "code": 34,
            "tests": 11
          },
          "system": "base-plugin",
          "children": [
            {
              "path": "build-base/src/",
              "files": 4,
              "add": 29,
              "del": 16,
              "kinds": {
                "code": 34,
                "tests": 11
              },
              "system": "base-plugin",
              "children": [
                {
                  "path": "build-base/src/main/",
                  "files": 3,
                  "add": 23,
                  "del": 11,
                  "kinds": {
                    "code": 34
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/main/kotlin/",
                      "files": 3,
                      "add": 23,
                      "del": 11,
                      "kinds": {
                        "code": 34
                      },
                      "system": "base-plugin"
                    }
                  ]
                },
                {
                  "path": "build-base/src/test/",
                  "files": 1,
                  "add": 6,
                  "del": 5,
                  "kinds": {
                    "tests": 11
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/test/kotlin/",
                      "files": 1,
                      "add": 6,
                      "del": 5,
                      "kinds": {
                        "tests": 11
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
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/dashboard.html",
          "add": 9558,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.js",
          "add": 3932,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.json",
          "add": 3929,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.md",
          "add": 3876,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/superseded/plan-2026-12-13-2.md",
          "add": 3614,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/superseded/plan-2026-12-13.md",
          "add": 3360,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 2028,
          "del": 1149,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 2028,
          "del": 1149,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 2028,
          "del": 1149,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/dashboard.html",
          "add": 1446,
          "del": 457,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/plan.js",
          "add": 1445,
          "del": 456,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/6-base-plugin/plan.json",
          "add": 1445,
          "del": 456,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 347,
          "del": 66,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 347,
          "del": 66,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 347,
          "del": 66,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
          "add": 312,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/consequences.md",
          "add": 272,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt",
          "add": 255,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/ApiValidationIntegrationTest.kt",
          "add": 197,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 105,
          "del": 64,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/final-implementation.md",
          "add": 156,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt",
          "add": 116,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt",
          "add": 99,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt",
          "add": 99,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "README.md",
          "add": 92,
          "del": 6,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/build.gradle.kts",
          "add": 80,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
          "add": 77,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt",
          "add": 77,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt",
          "add": 66,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "add": 34,
          "del": 25,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/LibrarySamples.kt",
          "add": 52,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/FrameworkVersionDeterministicTest.kt",
          "add": 42,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt",
          "add": 40,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/InMemoryProjects.kt",
          "add": 39,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/RepositoryFiles.kt",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt",
          "add": 29,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt",
          "add": 18,
          "del": 8,
          "bin": false,
          "kind": "code",
          "system": "base-plugin"
        },
        {
          "path": "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/FrameworkVersion.kt",
          "add": 24,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 12,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 11,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 12,
          "del": 6,
          "bin": false,
          "kind": "documents",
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
          "path": "docs/plans/1-jvm-build-framework/consequences.md",
          "add": 8,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
          "add": 6,
          "del": 5,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/PluginIds.kt",
          "add": 10,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "jvm-library-plugin"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/research/README.md",
          "add": 7,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 9,
        "add": 27,
        "del": 4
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
    },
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
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-14T06:45:22Z",
    "updated": "2026-12-14T06:45:22Z",
    "detail": "Landed in PR #31.",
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
      "pass": 2,
      "since": "2026-12-14T02:54:24Z"
    },
    "stages": [
      {
        "id": "module",
        "name": "module",
        "state": "done",
        "rows": [
          "kotlin-jvm",
          "version-check",
          "module-wiring"
        ],
        "brief": "build-jvm-library is in the build, applies the base plugin, Kotlin/JVM and the API validator, and refuses a build-base of another framework version.",
        "kind": "work",
        "steps": [
          {
            "id": "include",
            "name": "Add the module to the settings and the API reference",
            "state": "done",
            "finished": "2026-12-14T01:35:54Z"
          },
          {
            "id": "script",
            "name": "Write the module's build script",
            "state": "done",
            "finished": "2026-12-14T01:36:00Z"
          },
          {
            "id": "version",
            "name": "Write the version check",
            "state": "done",
            "finished": "2026-12-14T01:36:06Z"
          },
          {
            "id": "plugin",
            "name": "Write the plugin class with the applied plugins",
            "state": "done",
            "finished": "2026-12-14T01:36:16Z"
          },
          {
            "id": "dump",
            "name": "Write the empty API dump",
            "state": "done",
            "finished": "2026-12-14T01:36:44Z"
          },
          {
            "id": "tests",
            "name": "Write the support, gating, component, deterministic and integration tests",
            "state": "done",
            "finished": "2026-12-14T01:37:29Z"
          }
        ],
        "ref": "plan.md#stage-module",
        "started": "2026-12-14T01:34:54Z",
        "finished": "2026-12-14T01:37:45Z",
        "report": "build-jvm-library is in the root settings and the root API reference. Its plugin applies the base plugin, java-library, Kotlin/JVM and the API validator, and fails on a build-base of another framework version. apiDump wrote the empty dump; then check passed with 15 tests in the module and 119 in build-logic, and the one integration test passed."
      },
      {
        "id": "compilers",
        "name": "compilers",
        "state": "done",
        "rows": [
          "language-version",
          "floor-options",
          "explicit-api"
        ],
        "brief": "The language and API version, the Java floor and explicit API mode reach the Kotlin and Java compilers from spartanBuild, and a value that is not valid fails with its setting's name.",
        "kind": "work",
        "steps": [
          {
            "id": "values",
            "name": "Write the checks of the floor and the versions",
            "state": "done",
            "finished": "2026-12-14T01:38:11Z"
          },
          {
            "id": "compilers",
            "name": "Configure the Kotlin and Java compilers and explicit API mode",
            "state": "done",
            "finished": "2026-12-14T01:38:17Z"
          },
          {
            "id": "tests",
            "name": "Write the deterministic, component and integration tests",
            "state": "done",
            "finished": "2026-12-14T01:39:02Z"
          }
        ],
        "ref": "plan.md#stage-compilers",
        "started": "2026-12-14T01:37:45Z",
        "finished": "2026-12-14T01:39:08Z",
        "report": "The Kotlin language and API version, the Java floor and explicit API mode reach both compilers from spartanBuild, and a value that is not valid fails under its setting's name. check passed with 38 tests in the module (gating 6, component 10, deterministic 22), and the 6 integration tests passed."
      },
      {
        "id": "api-and-tests",
        "name": "api-and-tests",
        "state": "done",
        "rows": [
          "abi-check",
          "target-seam-call"
        ],
        "brief": "The API check leaves out what carries the library's marker, and the test source set has the named test sets and the test dependencies.",
        "kind": "work",
        "steps": [
          {
            "id": "marker",
            "name": "Check the marker's name",
            "state": "done",
            "finished": "2026-12-14T01:39:19Z"
          },
          {
            "id": "api",
            "name": "Leave the marker's members out of the dump",
            "state": "done",
            "finished": "2026-12-14T01:39:31Z"
          },
          {
            "id": "sets",
            "name": "Call the target seam with the test source set",
            "state": "done",
            "finished": "2026-12-14T01:39:40Z"
          },
          {
            "id": "tests",
            "name": "Write the component and integration tests",
            "state": "done",
            "finished": "2026-12-14T01:40:46Z"
          }
        ],
        "ref": "plan.md#stage-api-and-tests",
        "started": "2026-12-14T01:39:08Z",
        "finished": "2026-12-14T01:40:53Z",
        "report": "The API check leaves out what carries the library's marker or a marker of the validator's own extension, and the test source set has the named test sets and the test dependencies. check passed with 56 tests in the module (gating 6, component 17, deterministic 33), and the 18 integration tests passed with their 14 nested builds in 50 seconds."
      },
      {
        "id": "prose",
        "name": "prose",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, CONTRIBUTING, the CHANGELOG and the KDoc of four settings say what the unit adds.",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "Write the README's part",
            "state": "done",
            "finished": "2026-12-14T01:41:07Z"
          },
          {
            "id": "contributing",
            "name": "Write CONTRIBUTING's part",
            "state": "done",
            "finished": "2026-12-14T01:41:13Z"
          },
          {
            "id": "changelog",
            "name": "Write the CHANGELOG entry",
            "state": "done",
            "finished": "2026-12-14T01:41:18Z"
          },
          {
            "id": "kdoc",
            "name": "Say in the KDoc of four settings which plugin reads them",
            "state": "done",
            "finished": "2026-12-14T01:41:29Z"
          }
        ],
        "ref": "plan.md#stage-prose",
        "started": "2026-12-14T01:40:53Z",
        "finished": "2026-12-14T01:41:35Z",
        "report": "The README has the section on the JVM library plugin, CONTRIBUTING and the CHANGELOG say what the module adds, and the KDoc of four settings says which plugin reads them and what values they take. The links of the prose resolve, build-base compiles and its public API is unchanged."
      },
      {
        "id": "verification",
        "name": "verification",
        "state": "done",
        "rows": [],
        "brief": "The whole build, the nested-build sets and the API reference have run and their outcomes are recorded.",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "Run ./gradlew build",
            "state": "done",
            "finished": "2026-12-14T01:42:16Z"
          },
          {
            "id": "nested-builds",
            "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
            "state": "done",
            "finished": "2026-12-14T01:46:46Z"
          },
          {
            "id": "api-reference",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages",
            "state": "done",
            "finished": "2026-12-14T01:47:12Z"
          },
          {
            "id": "record",
            "name": "Record the outcomes",
            "state": "done",
            "finished": "2026-12-14T01:47:26Z"
          }
        ],
        "ref": "plan.md#stage-verification",
        "started": "2026-12-14T01:41:35Z",
        "finished": "2026-12-14T01:47:35Z",
        "report": "The whole build passes with every task run: 119 tests in build-logic, 52 in build-base, 56 in build-jvm-library and 234 in test-harness. The nested-build sets pass from an empty TestKit home in 4 minutes 4 seconds, with 97 tests and 1.24 GB in the home, so the README and CONTRIBUTING keep about four minutes. The API reference renders with no warning and has pages for build-base alone. No test failed or was skipped.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "Add the small test cases and make one README sentence clear",
          "state": "done",
          "finished": "2026-12-14T05:10:46Z",
          "report": "The small test additions are in, and no production code changed for them. build-jvm-library has 68 tests on check and 22 integration tests; all 473 tests on the build pass, freshly run."
        }
      ]
    },
    "open": [
      {
        "text": "Whether the parent design gets a dated note that Gradle 9.7.1 has no public `append` on a collection property, the call its research names for adding to a convention.",
        "raised": "plan-stage",
        "ref": "plan.md#14-considerations",
        "shownOpen": "2026-12-14T01:12:59Z",
        "resolved": "2026-12-14T01:22:51Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-14T06:45:22Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-13T23:18:46Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-13T23:18:46Z",
          "ended": "2026-12-13T23:37:25Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-13T23:18:46Z"
          },
          "detail": "Sized; the interview starts.",
          "held": true
        },
        {
          "since": "2026-12-13T23:41:31Z",
          "ended": "2026-12-13T23:57:30Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-13T23:41:31Z"
          },
          "detail": "The maintainer said to go on: the remaining trial builds come next, then the plan."
        }
      ],
      "plan": [
        {
          "since": "2026-12-13T23:57:30Z",
          "ended": "2026-12-14T01:20:54Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-14T01:18:01Z"
          },
          "detail": "consequences.md records two published artifacts with no public API, what each later unit meets at this one's seams, six follow-ups with where each lands, seven known gaps, and that assumption A1 of the design holds.",
          "open": [
            {
              "text": "Whether the parent design gets a dated note that Gradle 9.7.1 has no public `append` on a collection property, the call its research names for adding to a convention.",
              "raised": "plan-stage",
              "ref": "plan.md#14-considerations",
              "shownOpen": "2026-12-14T01:12:59Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-13T23:57:30Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-13T23:57:30Z",
                "finished": "2026-12-14T00:27:25Z",
                "report": "Nothing in the code as built changes this unit's scope, its seams or its tiers, and assumption A1 holds: in trial builds the validator 0.18.2 checks the public API of libraries compiled with Kotlin 2.5.0."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-14T00:27:25Z",
                "finished": "2026-12-14T00:48:14Z",
                "report": "The draft holds the whole module with its tests, the two root lines, the KDoc of four settings and the prose, in five stages; every file it quotes has compiled and passed its tests in trial builds."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-14T00:48:14Z",
                "finished": "2026-12-14T01:12:59Z",
                "report": "The plan is accepted: each of its three code stages, built alone, ends green with the test counts it gives, its files and diffs rebuild the tested module from a clean copy, and what it said of a root script that names an older Kotlin plugin is corrected.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-14T01:12:59Z",
                "finished": "2026-12-14T01:18:01Z",
                "report": "consequences.md records two published artifacts with no public API, what each later unit meets at this one's seams, six follow-ups with where each lands, seven known gaps, and that assumption A1 of the design holds."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-14T01:18:01Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Does the parent design get a dated note that `append` is not public on Gradle 9.7.1?",
              "options": [
                "A dated callout in the parent architecture and in its research",
                "No note: the fact stays in this unit's documents alone"
              ],
              "answer": "A dated callout in the parent architecture and in its research, written with the as-built record",
              "asked": "2026-12-14T01:20:54Z",
              "answered": "2026-12-14T01:22:51Z"
            }
          ]
        },
        {
          "since": "2026-12-14T01:22:51Z",
          "ended": "2026-12-14T01:29:39Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-14T01:22:51Z"
          },
          "detail": "Answered: the parent architecture and its research each get a dated callout that `append` is not public on Gradle 9.7.1, written with the as-built record.",
          "open": [
            {
              "text": "Whether the parent design gets a dated note that Gradle 9.7.1 has no public `append` on a collection property, the call its research names for adding to a convention.",
              "raised": "plan-stage",
              "ref": "plan.md#14-considerations",
              "shownOpen": "2026-12-14T01:12:59Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-13T23:57:30Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-13T23:57:30Z",
                "finished": "2026-12-14T00:27:25Z",
                "report": "Nothing in the code as built changes this unit's scope, its seams or its tiers, and assumption A1 holds: in trial builds the validator 0.18.2 checks the public API of libraries compiled with Kotlin 2.5.0."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-14T00:27:25Z",
                "finished": "2026-12-14T00:48:14Z",
                "report": "The draft holds the whole module with its tests, the two root lines, the KDoc of four settings and the prose, in five stages; every file it quotes has compiled and passed its tests in trial builds."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-14T00:48:14Z",
                "finished": "2026-12-14T01:12:59Z",
                "report": "The plan is accepted: each of its three code stages, built alone, ends green with the test counts it gives, its files and diffs rebuild the tested module from a clean copy, and what it said of a root script that names an older Kotlin plugin is corrected.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-14T01:12:59Z",
                "finished": "2026-12-14T01:18:01Z",
                "report": "consequences.md records two published artifacts with no public API, what each later unit meets at this one's seams, six follow-ups with where each lands, seven known gaps, and that assumption A1 of the design holds."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-14T01:18:01Z"
              }
            ]
          },
          "held": true
        },
        {
          "since": "2026-12-14T01:33:31Z",
          "ended": "2026-12-14T01:33:31Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-14T01:33:31Z"
          },
          "detail": "The maintainer said to go on: the plan is accepted next, then the module is built.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-13T23:57:30Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-13T23:57:30Z",
                "finished": "2026-12-14T00:27:25Z",
                "report": "Nothing in the code as built changes this unit's scope, its seams or its tiers, and assumption A1 holds: in trial builds the validator 0.18.2 checks the public API of libraries compiled with Kotlin 2.5.0."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-14T00:27:25Z",
                "finished": "2026-12-14T00:48:14Z",
                "report": "The draft holds the whole module with its tests, the two root lines, the KDoc of four settings and the prose, in five stages; every file it quotes has compiled and passed its tests in trial builds."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-14T00:48:14Z",
                "finished": "2026-12-14T01:12:59Z",
                "report": "The plan is accepted: each of its three code stages, built alone, ends green with the test counts it gives, its files and diffs rebuild the tested module from a clean copy, and what it said of a root script that names an older Kotlin plugin is corrected.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-14T01:12:59Z",
                "finished": "2026-12-14T01:18:01Z",
                "report": "consequences.md records two published artifacts with no public API, what each later unit meets at this one's seams, six follow-ups with where each lands, seven known gaps, and that assumption A1 of the design holds."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-14T01:18:01Z",
                "finished": "2026-12-14T01:33:31Z",
                "report": "The plan is complete in five stages with no question open, and the parent design gets two dated callouts on Gradle's `append` with the as-built record."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-14T01:33:31Z",
          "ended": "2026-12-14T01:34:54Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-14T01:33:31Z"
          },
          "detail": "The plan is complete in five stages with no question open, and the parent design gets two dated callouts on Gradle's `append` with the as-built record."
        }
      ],
      "implementation": [
        {
          "since": "2026-12-14T01:34:54Z",
          "ended": "2026-12-14T01:48:11Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-14T01:47:35Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The whole build passes with every task run: 119 tests in build-logic, 52 in build-base, 56 in build-jvm-library and 234 in test-harness. The nested-build sets pass from an empty TestKit home in 4 minutes 4 seconds, with 97 tests and 1.24 GB in the home, so the README and CONTRIBUTING keep about four minutes. The API reference renders with no warning and has pages for build-base alone. No test failed or was skipped.",
          "stages": [
            {
              "id": "module",
              "name": "Module and version check",
              "state": "done",
              "rows": [
                "kotlin-jvm",
                "version-check",
                "module-wiring"
              ],
              "brief": "build-jvm-library is in the build, applies the base plugin, Kotlin/JVM and the API validator, and refuses a build-base of another framework version.",
              "kind": "work",
              "steps": [
                {
                  "id": "include",
                  "name": "Add the module to the settings and the API reference",
                  "state": "done",
                  "finished": "2026-12-14T01:35:54Z"
                },
                {
                  "id": "script",
                  "name": "Write the module's build script",
                  "state": "done",
                  "finished": "2026-12-14T01:36:00Z"
                },
                {
                  "id": "version",
                  "name": "Write the version check",
                  "state": "done",
                  "finished": "2026-12-14T01:36:06Z"
                },
                {
                  "id": "plugin",
                  "name": "Write the plugin class with the applied plugins",
                  "state": "done",
                  "finished": "2026-12-14T01:36:16Z"
                },
                {
                  "id": "dump",
                  "name": "Write the empty API dump",
                  "state": "done",
                  "finished": "2026-12-14T01:36:44Z"
                },
                {
                  "id": "tests",
                  "name": "Write the support, gating, component, deterministic and integration tests",
                  "state": "done",
                  "finished": "2026-12-14T01:37:29Z"
                }
              ],
              "ref": "plan.md#stage-module",
              "started": "2026-12-14T01:34:54Z",
              "finished": "2026-12-14T01:37:45Z",
              "report": "build-jvm-library is in the root settings and the root API reference. Its plugin applies the base plugin, java-library, Kotlin/JVM and the API validator, and fails on a build-base of another framework version. apiDump wrote the empty dump; then check passed with 15 tests in the module and 119 in build-logic, and the one integration test passed."
            },
            {
              "id": "compilers",
              "name": "Compiler settings",
              "state": "done",
              "rows": [
                "language-version",
                "floor-options",
                "explicit-api"
              ],
              "brief": "The language and API version, the Java floor and explicit API mode reach the Kotlin and Java compilers from spartanBuild, and a value that is not valid fails with its setting's name.",
              "kind": "work",
              "steps": [
                {
                  "id": "values",
                  "name": "Write the checks of the floor and the versions",
                  "state": "done",
                  "finished": "2026-12-14T01:38:11Z"
                },
                {
                  "id": "compilers",
                  "name": "Configure the Kotlin and Java compilers and explicit API mode",
                  "state": "done",
                  "finished": "2026-12-14T01:38:17Z"
                },
                {
                  "id": "tests",
                  "name": "Write the deterministic, component and integration tests",
                  "state": "done",
                  "finished": "2026-12-14T01:39:02Z"
                }
              ],
              "ref": "plan.md#stage-compilers",
              "started": "2026-12-14T01:37:45Z",
              "finished": "2026-12-14T01:39:08Z",
              "report": "The Kotlin language and API version, the Java floor and explicit API mode reach both compilers from spartanBuild, and a value that is not valid fails under its setting's name. check passed with 38 tests in the module (gating 6, component 10, deterministic 22), and the 6 integration tests passed."
            },
            {
              "id": "api-and-tests",
              "name": "API check and test sets",
              "state": "done",
              "rows": [
                "abi-check",
                "target-seam-call"
              ],
              "brief": "The API check leaves out what carries the library's marker, and the test source set has the named test sets and the test dependencies.",
              "kind": "work",
              "steps": [
                {
                  "id": "marker",
                  "name": "Check the marker's name",
                  "state": "done",
                  "finished": "2026-12-14T01:39:19Z"
                },
                {
                  "id": "api",
                  "name": "Leave the marker's members out of the dump",
                  "state": "done",
                  "finished": "2026-12-14T01:39:31Z"
                },
                {
                  "id": "sets",
                  "name": "Call the target seam with the test source set",
                  "state": "done",
                  "finished": "2026-12-14T01:39:40Z"
                },
                {
                  "id": "tests",
                  "name": "Write the component and integration tests",
                  "state": "done",
                  "finished": "2026-12-14T01:40:46Z"
                }
              ],
              "ref": "plan.md#stage-api-and-tests",
              "started": "2026-12-14T01:39:08Z",
              "finished": "2026-12-14T01:40:53Z",
              "report": "The API check leaves out what carries the library's marker or a marker of the validator's own extension, and the test source set has the named test sets and the test dependencies. check passed with 56 tests in the module (gating 6, component 17, deterministic 33), and the 18 integration tests passed with their 14 nested builds in 50 seconds."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, CONTRIBUTING, the CHANGELOG and the KDoc of four settings say what the unit adds.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-14T01:41:07Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-14T01:41:13Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-14T01:41:18Z"
                },
                {
                  "id": "kdoc",
                  "name": "Say in the KDoc of four settings which plugin reads them",
                  "state": "done",
                  "finished": "2026-12-14T01:41:29Z"
                }
              ],
              "ref": "plan.md#stage-prose",
              "started": "2026-12-14T01:40:53Z",
              "finished": "2026-12-14T01:41:35Z",
              "report": "The README has the section on the JVM library plugin, CONTRIBUTING and the CHANGELOG say what the module adds, and the KDoc of four settings says which plugin reads them and what values they take. The links of the prose resolve, build-base compiles and its public API is unchanged."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [],
              "brief": "The whole build, the nested-build sets and the API reference have run and their outcomes are recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-14T01:42:16Z"
                },
                {
                  "id": "nested-builds",
                  "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
                  "state": "done",
                  "finished": "2026-12-14T01:46:46Z"
                },
                {
                  "id": "api-reference",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages",
                  "state": "done",
                  "finished": "2026-12-14T01:47:12Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes",
                  "state": "done",
                  "finished": "2026-12-14T01:47:26Z"
                }
              ],
              "ref": "plan.md#stage-verification",
              "started": "2026-12-14T01:41:35Z",
              "finished": "2026-12-14T01:47:35Z",
              "report": "The whole build passes with every task run: 119 tests in build-logic, 52 in build-base, 56 in build-jvm-library and 234 in test-harness. The nested-build sets pass from an empty TestKit home in 4 minutes 4 seconds, with 97 tests and 1.24 GB in the home, so the README and CONTRIBUTING keep about four minutes. The API reference renders with no warning and has pages for build-base alone. No test failed or was skipped.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-14T01:48:11Z",
          "ended": "2026-12-14T01:56:03Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-14T01:48:11Z",
            "note": "Quality Review 1: running"
          },
          "detail": "The module is built and every test passes; the change is checked against its plan and the test sets.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T01:56:03Z",
              "findings": {
                "test": 4,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/ca070e8d/tests/index.html",
              "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, 2 of them minor. They touch six Rows: the Kotlin language and API version, the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the failure on another framework version, the module's tests by set, and the README and CHANGELOG. In the code, a script that lowers only the language version in Kotlin's own block is left with an API version above it, and its build fails; and the name of a marker nested in a class is not documented. On the tests, four promises have no test: the version check coming first, an added compiler argument, Java's compatibility settings having no effect, and a marker's name with a segment that starts with a digit. The test check ran the change's 21 test classes, and all 121 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-14T02:44:10Z",
          "ended": "2026-12-14T02:54:24Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-14T02:44:10Z",
            "note": "Quality Review 2: running"
          },
          "detail": "The fixes are in and every test passes; the whole change is checked again.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T02:54:24Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 5
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/949b5d33/tests/index.html",
              "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, none of them minor; the six findings of Quality Review 1 are fixed. They touch four Rows: the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the module's tests by set, and the README and CHANGELOG. In the code, a Java target set on Kotlin's target, and not on its extension, does not reach the Java release or the limit on the Java API, and the build fails. On the tests, four cases have no test: a marker set after its task is made, a Java target of 1.8, the Java release of a further source set, and the published Java version of a library with no Java source. The test check ran 32 test classes, and all 168 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 3."
            }
          ]
        },
        {
          "since": "2026-12-14T04:22:46Z",
          "ended": "2026-12-14T05:02:09Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-14T04:22:46Z",
            "note": "verification reported done"
          },
          "detail": "The fixes are in and every test passes; the whole change is checked a last time.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T05:02:09Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/dda89436/tests/index.html",
              "note": "Changes requested on 3 findings, all on the tests and all minor; none in the code. They touch two Rows: the floor's compiler options and Java compatibility, and the module's tests by set. Every case of the plan's table on where a script can set a value came out as written in trial builds. Three cases get a test: a Java release set before the plugin is applied, the Kotlin side of a source set added later, and one more setting in the test that applying the plugin reads none. The test check ran 32 test classes, and all 176 tests passed. The three are made on the spot, with no further Quality Review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-14T01:56:03Z",
          "ended": "2026-12-14T02:44:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-14T02:44:10Z",
            "note": "verification"
          },
          "detail": "All six findings are fixed. The API version setting has no default any more, so the compiler takes the language version a library compiles at, also one its script sets in Kotlin's own block; the plan's section 5.5 and the base plugin follow. All 466 tests on the build and all 98 nested-build and nonfunctional tests pass, freshly run.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Correct the plan for the API version",
                "state": "done",
                "finished": "2026-12-14T02:44:10Z",
                "report": "All six findings are fixed. The API version setting has no default any more, so the compiler takes the language version a library compiles at, also one its script sets in Kotlin's own block; the plan's section 5.5 and the base plugin follow. All 466 tests on the build and all 98 nested-build and nonfunctional tests pass, freshly run."
              },
              {
                "name": "Add the four missing tests and the note on a nested marker's name",
                "state": "done",
                "finished": "2026-12-14T02:44:10Z",
                "report": "All six findings are fixed. The API version setting has no default any more, so the compiler takes the language version a library compiles at, also one its script sets in Kotlin's own block; the plan's section 5.5 and the base plugin follow. All 466 tests on the build and all 98 nested-build and nonfunctional tests pass, freshly run."
              },
              {
                "name": "Build the corrected API version",
                "state": "done",
                "finished": "2026-12-14T02:44:10Z",
                "report": "All six findings are fixed. The API version setting has no default any more, so the compiler takes the language version a library compiles at, also one its script sets in Kotlin's own block; the plan's section 5.5 and the base plugin follow. All 466 tests on the build and all 98 nested-build and nonfunctional tests pass, freshly run."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T01:56:03Z",
              "findings": {
                "test": 4,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/ca070e8d/tests/index.html",
              "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, 2 of them minor. They touch six Rows: the Kotlin language and API version, the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the failure on another framework version, the module's tests by set, and the README and CHANGELOG. In the code, a script that lowers only the language version in Kotlin's own block is left with an API version above it, and its build fails; and the name of a marker nested in a class is not documented. On the tests, four promises have no test: the version check coming first, an added compiler argument, Java's compatibility settings having no effect, and a marker's name with a segment that starts with a digit. The test check ran the change's 21 test classes, and all 121 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-14T02:54:24Z",
          "ended": "2026-12-14T03:45:10Z",
          "endedBy": "run-restarted",
          "to": "remediation",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation"
          },
          "outage": "The session's process ended while the plan was being corrected, and the run was taken up again in the same session."
        },
        {
          "since": "2026-12-14T03:50:33Z",
          "ended": "2026-12-14T04:22:46Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-14T02:54:24Z",
            "note": "Quality Review 2: changes-requested"
          },
          "detail": "The six earlier findings are fixed. Changes requested on five more: a Java target set on Kotlin's target, and not on its extension, does not reach the Java release or the limit on the Java API, and the build fails; and four cases have no test: a marker set after its task is made, a Java target of 1.8, the Java release of a further source set, and the published Java version of a library with no Java source. The run of the change's tests is green.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T02:54:24Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 5
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/949b5d33/tests/index.html",
              "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, none of them minor; the six findings of Quality Review 1 are fixed. They touch four Rows: the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the module's tests by set, and the README and CHANGELOG. In the code, a Java target set on Kotlin's target, and not on its extension, does not reach the Java release or the limit on the Java API, and the build fails. On the tests, four cases have no test: a marker set after its task is made, a Java target of 1.8, the Java release of a further source set, and the published Java version of a library with no Java source. The test check ran 32 test classes, and all 168 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 3."
            }
          ]
        },
        {
          "since": "2026-12-14T05:02:09Z",
          "ended": "2026-12-14T05:14:30Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-14T05:10:46Z",
            "note": "verification"
          },
          "detail": "The small test additions are in, and no production code changed for them. build-jvm-library has 68 tests on check and 22 integration tests; all 473 tests on the build pass, freshly run.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Add the small test cases and make one README sentence clear",
                "state": "done",
                "finished": "2026-12-14T05:10:46Z",
                "report": "The small test additions are in, and no production code changed for them. build-jvm-library has 68 tests on check and 22 integration tests; all 473 tests on the build pass, freshly run."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T05:02:09Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/dda89436/tests/index.html",
              "note": "Changes requested on 3 findings, all on the tests and all minor; none in the code. They touch two Rows: the floor's compiler options and Java compatibility, and the module's tests by set. Every case of the plan's table on where a script can set a value came out as written in trial builds. Three cases get a test: a Java release set before the plugin is applied, the Kotlin side of a source set added later, and one more setting in the test that applying the plugin reads none. The test check ran 32 test classes, and all 176 tests passed. The three are made on the spot, with no further Quality Review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-14T05:14:30Z",
          "ended": "2026-12-14T06:30:39Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-14T06:28:06Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-14T05:14:30Z",
                "finished": "2026-12-14T05:29:56Z",
                "report": "The review of the code's documentation has 20 findings, all on comments and KDoc and none on the API reference; they are being applied."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-14T05:29:56Z",
                "finished": "2026-12-14T05:54:14Z",
                "report": "The comments and KDoc are corrected and reviewed a second time, and the API reference is generated without a warning; the plan documents are brought level with the build next."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-14T05:54:14Z",
                "report": "The comments and KDoc are corrected and reviewed a second time, and the API reference is generated without a warning; the plan documents are brought level with the build next."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-14T05:54:14Z",
                "finished": "2026-12-14T06:17:36Z",
                "report": "The plan documents match the build with no open point left, and the README, CONTRIBUTING and CHANGELOG are final; the state boards are next."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-14T06:17:36Z",
                "report": "The plan documents match the build with no open point left, and the README, CONTRIBUTING and CHANGELOG are final; the state boards are next."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-14T06:17:36Z",
                "finished": "2026-12-14T06:22:10Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-14T06:22:10Z",
                "finished": "2026-12-14T06:28:06Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-14T06:30:39Z",
          "ended": "2026-12-14T06:31:17Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-14T06:30:39Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-14T06:31:17Z",
          "ended": "2026-12-14T06:45:22Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-14T06:37:58Z"
          },
          "detail": "Landed in PR #31."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-14",
        "at": "2026-12-14T01:56:03Z",
        "findings": {
          "test": 4,
          "code": 2
        },
        "severity": {
          "minor": 2,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/ca070e8d/tests/index.html",
        "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, 2 of them minor. They touch six Rows: the Kotlin language and API version, the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the failure on another framework version, the module's tests by set, and the README and CHANGELOG. In the code, a script that lowers only the language version in Kotlin's own block is left with an API version above it, and its build fails; and the name of a marker nested in a class is not documented. On the tests, four promises have no test: the version check coming first, an added compiler argument, Java's compatibility settings having no effect, and a marker's name with a segment that starts with a digit. The test check ran the change's 21 test classes, and all 121 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-14",
        "at": "2026-12-14T02:54:24Z",
        "findings": {
          "test": 4,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 5
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/949b5d33/tests/index.html",
        "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, none of them minor; the six findings of Quality Review 1 are fixed. They touch four Rows: the floor's compiler options and Java compatibility, the binary-compatibility check with the opt-in marker, the module's tests by set, and the README and CHANGELOG. In the code, a Java target set on Kotlin's target, and not on its extension, does not reach the Java release or the limit on the Java API, and the build fails. On the tests, four cases have no test: a marker set after its task is made, a Java target of 1.8, the Java release of a further source set, and the published Java version of a library with no Java source. The test check ran 32 test classes, and all 168 tests passed. The plan is re-passed first, then the fixes are made, then Quality Review 3."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-14",
        "at": "2026-12-14T05:02:09Z",
        "findings": {
          "test": 3,
          "code": 0
        },
        "severity": {
          "minor": 3,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/7-jvm-library-plugin/dda89436/tests/index.html",
        "note": "Changes requested on 3 findings, all on the tests and all minor; none in the code. They touch two Rows: the floor's compiler options and Java compatibility, and the module's tests by set. Every case of the plan's table on where a script can set a value came out as written in trial builds. Three cases get a test: a Java release set before the plugin is applied, the Kotlin side of a source set added later, and one more setting in the test that applying the plugin reads none. The test check ran 32 test classes, and all 176 tests passed. The three are made on the spot, with no further Quality Review."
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
        "since": "2026-12-13T23:37:25Z",
        "ended": "2026-12-13T23:41:31Z",
        "by": "halted"
      },
      {
        "step": "plan",
        "since": "2026-12-14T01:20:54Z",
        "ended": "2026-12-14T01:22:51Z",
        "by": "halted"
      },
      {
        "step": "plan",
        "since": "2026-12-14T01:29:39Z",
        "ended": "2026-12-14T01:33:31Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "plan",
        "text": "Does the parent design get a dated note that `append` is not public on Gradle 9.7.1?",
        "options": [
          "A dated callout in the parent architecture and in its research",
          "No note: the fact stays in this unit's documents alone"
        ],
        "answer": "A dated callout in the parent architecture and in its research, written with the as-built record",
        "asked": "2026-12-14T01:20:54Z",
        "answered": "2026-12-14T01:22:51Z"
      }
    ],
    "outages": [
      {
        "step": "remediation",
        "since": "2026-12-14T03:45:10Z",
        "ended": "2026-12-14T03:50:33Z",
        "reason": "The session's process ended while the plan was being corrected, and the run was taken up again in the same session."
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-14T05:14:30Z",
          "finished": "2026-12-14T05:29:56Z",
          "report": "The review of the code's documentation has 20 findings, all on comments and KDoc and none on the API reference; they are being applied."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-14T05:29:56Z",
          "finished": "2026-12-14T05:54:14Z",
          "report": "The comments and KDoc are corrected and reviewed a second time, and the API reference is generated without a warning; the plan documents are brought level with the build next."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-14T05:54:14Z",
          "report": "The comments and KDoc are corrected and reviewed a second time, and the API reference is generated without a warning; the plan documents are brought level with the build next."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-14T05:54:14Z",
          "finished": "2026-12-14T06:17:36Z",
          "report": "The plan documents match the build with no open point left, and the README, CONTRIBUTING and CHANGELOG are final; the state boards are next."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-14T06:17:36Z",
          "report": "The plan documents match the build with no open point left, and the README, CONTRIBUTING and CHANGELOG are final; the state boards are next."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-14T06:17:36Z",
          "finished": "2026-12-14T06:22:10Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-14T06:22:10Z",
          "finished": "2026-12-14T06:28:06Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-13",
      "ref": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library",
      "note": "The parent's design of the JVM library plugin and its verified research on the binary-compatibility check, checked against the code at the baseline: the base plugin holds the floor, the two Kotlin versions and the marker with no reader, its target seam and the framework's version wait for a plugin that brings a Kotlin target, and the build includes `build-base` and `test-harness` alone. The landed base plugin hands this unit seven rules every later plugin module keeps."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit fifth in the landing order, after the base plugin, with the JVM library plugin of its section 6.4, the one-version rule of its section 7.1, the alternatives its section 10 weighed, and the assumption it settles, A1."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-14",
      "ref": "plan.md",
      "note": "A plan in five stages, the module with its version check, the compiler settings, the API check and the test sets, the prose and a verification, with no question open. Trial builds on Gradle 9.7.1 showed assumption A1 of the design holding, so the validator stays, and moved the design in two places: the limit on the Java API and the Java release follow Kotlin's `jvmTarget`, and the library's marker joins the validator's through a provider, as `append` is not public. The pull request's first run settles whether the tests pass on Linux and how long the plugin-test job takes."
    },
    {
      "column": "considered",
      "label": "The plan's own options",
      "date": "2026-12-14",
      "ref": "plan.md#5-design",
      "note": "The plan adds to the parent's options what its trial builds and design ruled out: the Kotlin plugin compile-only, a check of the root script, an API version read on its own, the compiler's own refusals checked again, the limit and the Java release from the setting, Java's compatibility settings, `append` and a provider reading the task's own markers, the generated constants in `build-base`'s package, and a class path captured at apply time."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-14",
      "ref": "PR #31",
      "note": "merged as 7e64a26"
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
      "label": "Halted at the interview: waiting on you (The maintainer's word to go on: the work is paused at their request, before the plan is drafted.)"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — Nothing in the code as built changes this unit's scope, its seams or its tiers, and assumption A1 holds: in trial builds the validator 0.18.2 checks the public API of libraries compiled with Kotlin 2.5.0."
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft holds the whole module with its tests, the two root lines, the KDoc of four settings and the prose, in five stages; every file it quotes has compiled and passed its tests in trial builds."
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: each of its three code stages, built alone, ends green with the test counts it gives, its files and diffs rebuild the tested module from a clean copy, and what it said of a root script that names an older Kotlin plugin is corrected."
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records two published artifacts with no public API, what each later unit meets at this one's seams, six follow-ups with where each lands, seven known gaps, and that assumption A1 of the design holds."
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (One answer on the plan: whether the parent design gets a dated note that Gradle's `append` is not public.)"
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (The maintainer's word to go on: the work is paused at their request, before the build starts.)"
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Open point resolved: Whether the parent design gets a dated note that Gradle 9.7.1 has no public `append` on a collection property, the call its research names for adding to a convention.",
      "ref": "plan.md#14-considerations"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Branch `feat/issue-7-jvm-library-plugin` cut; implementation starts at module"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "module done; compilers current: Compiler settings"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "compilers done; api-and-tests current: API check and test sets"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "api-and-tests done; prose current: Prose"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "prose done; verification current: Verification"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Implementation done (5 stages); Quality Review next"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 1: changes requested, 6 findings (2 minor, 4 other; 4 test, 2 code)"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Resolution: verification"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 2: changes requested, 5 findings (5 other; 4 test, 1 code)"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Implementation done (5 stages)"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 3: changes requested, 3 findings (3 minor; 3 test)"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Correction of Quality Review 3: verification"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Landed in PR #31, merge 7e64a26",
      "ref": "PR #31"
    }
  ],
  "rows": [
    {
      "id": "kotlin-jvm",
      "group": "Code",
      "name": "Kotlin/JVM on the base plugin",
      "where": "build-jvm-library/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "missing",
        "summary": "No plugin of the framework applies a Kotlin target. The base plugin applies no Kotlin plugin and only compiles against the Kotlin Gradle plugin, so a library still writes Kotlin/JVM into its own script, as KotlinBottools' build logic does.",
        "evidence": [
          "#1's `architecture.md:94-95` — KotlinBottools' `bottools.kotlin-library` applies Kotlin/JVM, `java-library`, the validator and detekt (`:11-16`)",
          "#1's `architecture.md:414-415` — the base plugin does not own applying a Kotlin plugin, compiler options or the binary-compatibility check",
          "`build-base/build.gradle.kts:39-40` — the Kotlin Gradle plugin is `compileOnly`: the plugin that brings the Kotlin target brings it",
          "#6's `consequences.md:110-112` — this unit carries the Kotlin plugin, and detekt comes with that"
        ],
        "source": "../architecture.md §6.4",
        "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
      },
      "options": [
        {
          "id": "jvm-plugin-on-base",
          "name": "The JVM library plugin applies the base plugin and Kotlin/JVM",
          "summary": "It applies the base plugin by its id and carries the Kotlin Gradle plugin 2.5.0, so a library's module applies one plugin.",
          "verdict": "accepted",
          "why": "What depends on the Kotlin target stays out of the base plugin, so the later multiplatform library plugin builds on the same base.",
          "source": "../architecture.md §6.4",
          "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        },
        {
          "id": "per-target-publishing",
          "name": "A platform call made by each library plugin",
          "summary": "The JVM library plugin configures the publication's platform itself.",
          "verdict": "declined",
          "why": "It couples two published modules and leaves a module with no library plugin unconfigured; the JVM library plugin knows nothing of the publishing plugin.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "kotlin-compile-only",
          "name": "The Kotlin plugin compile-only, as in `build-base`",
          "summary": "The module compiles against the Kotlin Gradle plugin, and a library brings its own.",
          "verdict": "declined",
          "why": "This plugin applies the Kotlin plugin, so it carries it; carried in one place, it is also on the base plugin's class path, whose detekt wiring needs its types.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-module-and-its-build-script"
        },
        {
          "id": "root-script-check",
          "name": "A check of the root script for a line of the Kotlin or the base plugin",
          "summary": "The plugin names the rule when a root script holds one of those plugins without this one.",
          "verdict": "declined",
          "why": "Both cases fail before a class is compiled, a root script with no line for any of the plugins works, and the base plugin makes no such check for its own; the README states the rule.",
          "source": "plan.md §10",
          "link": "plan.md#10-risks-and-edge-cases"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The plugin applies the base plugin, `java-library`, the Kotlin JVM plugin and the validator by id, in that order.",
            "ref": "plan.md#53-the-plugins-it-applies",
            "excerpt": {
              "ref": "plan.md#53-the-plugins-it-applies",
              "heading": "5.3 The plugins it applies",
              "paragraph": "`apply` applies four plugins by id, in this order, from one list `APPLIED_PLUGINS`:",
              "hash": "1710b4f85f6c"
            }
          },
          {
            "text": "It carries the Kotlin JVM plugin and the validator, so a library's root script needs no line for either.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-jvm-library/build.gradle.kts` is the whole script, built like `build-base`'s. Its parts:",
              "hash": "28e8c455c5d2"
            }
          },
          {
            "text": "It reads no setting while it is applied.",
            "ref": "plan.md#54-no-setting-is-read-while-the-plugin-is-applied",
            "excerpt": {
              "ref": "plan.md#54-no-setting-is-read-while-the-plugin-is-applied",
              "heading": "5.4 No setting is read while the plugin is applied",
              "paragraph": "No setting is read while `apply` runs. Each of the four values is mapped to the tool's own, and the mapping runs when the tool's property is queried. Two consequences follow:",
              "hash": "c8288b23b420"
            }
          },
          {
            "text": "A root script that names the Kotlin plugin or the base plugin names this plugin beside it, with `apply false`.",
            "ref": "plan.md#10-risks-and-edge-cases",
            "excerpt": {
              "ref": "plan.md#10-risks-and-edge-cases",
              "heading": "10. Risks and edge cases",
              "paragraph": "Library projects below one another do not work. A library project below another one that has the plugin (`:core` and `:core:extra`) fails while the build is configured, with the validator's \"Cannot add a configuration with name 'bcv-rt-jvm-cp'\", and with isolated projects with \"cannot access 'Project.configurations' functionality on subprojects via 'allprojects'\". The validator configures the project it is applied in and every project below it. Modules side by side work, and so does a library in the root project with a plain project below it, which the validator's own `ignoredProjects` …",
              "hash": "4b8855722090"
            }
          },
          {
            "text": "The plugin does not check a root script for that line.",
            "ref": "plan.md#10-risks-and-edge-cases",
            "excerpt": {
              "ref": "plan.md#10-risks-and-edge-cases",
              "heading": "10. Risks and edge cases",
              "paragraph": "Library projects below one another do not work. A library project below another one that has the plugin (`:core` and `:core:extra`) fails while the build is configured, with the validator's \"Cannot add a configuration with name 'bcv-rt-jvm-cp'\", and with isolated projects with \"cannot access 'Project.configurations' functionality on subprojects via 'allprojects'\". The validator configures the project it is applied in and every project below it. Modules side by side work, and so does a library in the root project with a plain project below it, which the validator's own `ignoredProjects` …",
              "hash": "4b8855722090"
            }
          }
        ],
        "defense": "One plugin a library's module applies: it brings the base plugin, `java-library`, the Kotlin JVM plugin and the validator, so what depends on the Kotlin target stays out of the base plugin and the later multiplatform library plugin builds on the same base. Applying a plugin that is already applied changes nothing, so a script that names the Kotlin plugin itself gets the same result in either order, and detekt comes with the base plugin's reaction to the Kotlin plugin. No setting is read while the plugin is applied, so a script may set its values after the plugin line.",
        "steps": [
          {
            "id": "plugin",
            "what": "Write the plugin class, which applies the four plugins by id from one list, after the version check alone.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`: `AppliedPluginsComponentTest` passes",
            "link": "plan.md#62-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmbuildjvmlibrarypluginkt"
          },
          {
            "id": "carried",
            "what": "Carry the Kotlin JVM plugin and the validator as `implementation` in the module's build script, by `marker()` from the catalog.",
            "files": [
              "build-jvm-library/build.gradle.kts"
            ],
            "check": "`PublishedPluginGatingTest` passes",
            "link": "plan.md#61-build-jvm-librarybuildgradlekts"
          }
        ],
        "tests": [
          "component — `AppliedPluginsComponentTest`, new: the base plugin, `java-library`, the Kotlin plugin, the validator and detekt applied, the same with the script's own Kotlin plugin line before or after this plugin, and no setting read while the plugin is applied",
          "gating — `PublishedPluginGatingTest`, new: the POM's three dependencies, and the carried plugins on the plugin's class path at the catalog's versions with no logging library"
        ],
        "risks": [
          "A root script that names the Kotlin plugin or the base plugin, and not this plugin, makes the modules run what it has on its class path: an older Kotlin plugin fails with the name of a method and no reason, the base plugin with detekt's message. The README states the rule, and the plugin checks for neither case.",
          "After the next move of the carried Kotlin plugin, a library whose root script names 2.5.0 alone could run on it with no failure; the change that moves it looks at the case again."
        ],
        "source": "plan.md §5.1, §5.3, §5.4, §6.2, §10",
        "link": "plan.md#53-the-plugins-it-applies"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`BuildJvmLibraryPlugin` applied the base plugin, `java-library`, the Kotlin JVM plugin and the validator by id from one list, in that order, right after the version check.",
            "state": "as-planned"
          },
          {
            "text": "The module's script carried the Kotlin JVM plugin and the validator as `implementation`, by `marker()` from the catalog, and `PublishedPluginGatingTest` found both on the plugin's class path at the catalog's versions.",
            "state": "as-planned"
          },
          {
            "text": "Every setting reached its tool as a provider, and `AppliedPluginsComponentTest` applied the plugin with settings that fail when read.",
            "state": "as-planned"
          },
          {
            "text": "The README's section on the plugin stated the rule: a root script that names the Kotlin plugin or the base plugin names this plugin beside it, with `apply false`.",
            "state": "as-planned"
          },
          {
            "text": "The plugin made no check of the root script.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "language-version",
      "group": "Code",
      "name": "The Kotlin language and API version",
      "where": "build-jvm-library/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The Kotlin language and API version are settings with no reader. `spartanBuild` holds both, `\"2.5\"` by default, with no check of their values, and nothing passes them to a compiler.",
        "evidence": [
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:51` and `:58` — `kotlinLanguageVersion` and `kotlinApiVersion`",
          "`build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt:31-32` — the language version's default, and the API version following it",
          "`README.md:50` — the Java floor, the Kotlin versions and the marker are for the plugin that compiles the library",
          "#6's `consequences.md:110-111` — the values are on `spartanBuild` with no check: this unit reads and validates them"
        ],
        "source": "../architecture.md §6.4",
        "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
      },
      "options": [
        {
          "id": "read-spartanbuild",
          "name": "Read from `spartanBuild`, with no settings block of its own",
          "summary": "The plugin sets the compiler's language and API version from the two `\"major.minor\"` settings, lazily.",
          "verdict": "accepted",
          "why": "The settings describe the library, not the target, so the later multiplatform library plugin reads the same ones.",
          "source": "../architecture.md §6.4",
          "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        },
        {
          "id": "own-settings-block",
          "name": "A settings block of the JVM library plugin's own",
          "summary": "The plugin registers its own settings for the compiler.",
          "verdict": "declined",
          "why": "Its settings describe the library and belong on `spartanBuild`; a block of its own would leave the multiplatform library plugin to repeat them.",
          "source": "../architecture.md §6.4",
          "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        },
        {
          "id": "gradle-properties",
          "name": "Gradle properties as the settings",
          "summary": "A library sets its values as Gradle properties the plugin reads.",
          "verdict": "declined",
          "why": "They are untyped, and every name would become a Stable Core string.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "api-version-alone",
          "name": "The API version's provider read on its own",
          "summary": "`apiVersion` mapped from `kotlinApiVersion` without reading the language version first.",
          "verdict": "declined",
          "why": "Where the API version follows the language version, a language version that is not valid would fail under `kotlinApiVersion`, a setting the script did not write.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-kotlin-versions"
        },
        {
          "id": "check-compiler-refusals",
          "name": "The plugin's own check of what the compiler refuses",
          "summary": "An API version above the language version, or a language version the compiler no longer supports, failed by the plugin.",
          "verdict": "declined",
          "why": "The compiler refuses both itself, in its own words.",
          "source": "plan.md §5.10",
          "link": "plan.md#510-checking-the-values"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Kotlin's `languageVersion` and `apiVersion` come from `kotlinLanguageVersion` and `kotlinApiVersion`.",
            "ref": "plan.md#55-the-kotlin-versions",
            "excerpt": {
              "ref": "plan.md#55-the-kotlin-versions",
              "heading": "5.5 The Kotlin versions",
              "paragraph": "`configureCompilers` gives two conventions in `kotlin.compilerOptions`, which holds for every compilation of the module:",
              "hash": "073ae4c4a8ea"
            }
          },
          {
            "text": "The language version is read first, so that a value of it that is not valid fails under its own setting's name.",
            "ref": "plan.md#55-the-kotlin-versions",
            "excerpt": {
              "ref": "plan.md#55-the-kotlin-versions",
              "heading": "5.5 The Kotlin versions",
              "paragraph": "`configureCompilers` gives two conventions in `kotlin.compilerOptions`, which holds for every compilation of the module:",
              "hash": "073ae4c4a8ea"
            }
          },
          {
            "text": "A version the Kotlin plugin does not know fails a build that needs it, with a message that names the setting.",
            "ref": "plan.md#510-checking-the-values",
            "excerpt": {
              "ref": "plan.md#510-checking-the-values",
              "heading": "5.10 Checking the values",
              "paragraph": "Three `internal` functions in `SettingValues.kt` take one setting's value and return the tool's own, or a failure whose message names the setting, which the tools' messages do not. Each returns `Result`; the providers unwrap with `getOrThrow()`, which is Gradle's boundary: the exception reaches the task that queries the value, and Gradle wraps it (\"Failed to query the value of task …\").",
              "hash": "b4071f454faf"
            }
          }
        ],
        "defense": "The two settings describe the library, so the plugin maps them onto the Kotlin extension's `compilerOptions`, which hold for every compilation of the module, when a task needs them. The API version's provider reads the language version first, so a language version that is not valid fails under its own name even where the API version follows it. What the compiler refuses in its own words is left to it.",
        "steps": [
          {
            "id": "values",
            "what": "Write `kotlinVersion`, which maps a `\"major.minor\"` setting to the Kotlin plugin's version, or fails naming the setting.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt"
            ],
            "check": "`SettingValuesDeterministicTest` passes",
            "link": "plan.md#64-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmsettingvalueskt"
          },
          {
            "id": "compilers",
            "what": "Set `languageVersion` and `apiVersion` in `configureCompilers`, the API version's provider built on the language version's.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`: `CompilerSettingsComponentTest` passes",
            "link": "plan.md#55-the-kotlin-versions"
          }
        ],
        "tests": [
          "deterministic — `SettingValuesDeterministicTest`, new: a Kotlin version maps to the plugin's of that name, and one it does not know fails, naming the setting it is in",
          "component — `CompilerSettingsComponentTest`, new: the defaults and the values set after the plugin reach every compilation, a script's own values win, and a language version that is not valid fails under its own name where the API version follows it",
          "integration — `CompilationIntegrationTest`, new: a compiled class's Kotlin metadata is of the language version",
          "integration — `InvalidSettingIntegrationTest`, new: a build that needs a value that is not valid fails, and its output names the setting"
        ],
        "risks": [
          "An API version above the language version, and a language version the compiler no longer supports, fail in the compiler's words and not in a message that names the setting."
        ],
        "source": "plan.md §5.5, §5.10",
        "link": "plan.md#55-the-kotlin-versions"
      },
      "asBuilt": {
        "state": "deviated",
        "statements": [
          {
            "text": "`configureCompilers` gave `languageVersion` the convention of `kotlinLanguageVersion`, and `apiVersion` that of `kotlinApiVersion` only once a library sets it: the setting lost its default in `build-base`, so until then the compiler takes the language version the library compiles at, and a version a build sets in Kotlin's own block wins, also one set before the plugin is applied, as `CompilerSettingsComponentTest` and `CompilationIntegrationTest` showed.",
            "state": "deviated",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The code of the module, of `build-base` and of the root build files is the plan's (section 6). What differs is in the module's tests, in comments and in the prose, and is listed under Deviations.",
              "hash": "f2d03c605303"
            }
          },
          {
            "text": "The API version no longer followed the language version's provider: while `kotlinApiVersion` is absent, a language version that is not valid was the only failure, under its own name, and `CompilerSettingsComponentTest` showed the API version staying unset.",
            "state": "deviated",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The code of the module, of `build-base` and of the root build files is the plan's (section 6). What differs is in the module's tests, in comments and in the prose, and is listed under Deviations.",
              "hash": "f2d03c605303"
            }
          },
          {
            "text": "`kotlinVersion` failed a version the Kotlin plugin does not know with a message that names the setting, and `InvalidSettingIntegrationTest` found that message in the output of a build that needed the value.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`kotlinApiVersion` has no default any more, and the API version is passed to the compiler only once a library sets it; the verdict took it from the setting, whose default was the language version, read first.",
            "why": "Quality Review 1 found that a script lowering only the language version in Kotlin's own block was left with an API version above it, and its build failed. The plan's section 5.5 was corrected, and the base plugin follows it: the compiler takes the language version the library compiles at, wherever it is set.",
            "when": "Resolution after Quality Review 1",
            "link": "plan.md#55-the-kotlin-versions"
          },
          {
            "what": "The two Kotlin versions are conventions, so a version a build sets in Kotlin's own block keeps its place over the settings, also when it is set before the plugin is applied.",
            "why": "The plan was corrected after Quality Review 2 for every place a script can set a value: each value the plugin hands to a tool is a default that a value set earlier keeps its place over, where `set` replaced it.",
            "when": "Resolution after Quality Review 2",
            "link": "plan.md#54-no-setting-is-read-while-the-plugin-is-applied"
          }
        ]
      }
    },
    {
      "id": "floor-options",
      "group": "Code",
      "name": "The floor's compiler options and Java compatibility",
      "where": "build-jvm-library/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "missing",
        "summary": "Nothing compiles a library to its Java floor from a setting. `spartanBuild.javaFloor` is 11 by default and read by no plugin, and the shape that sets `jvmTarget`, `-Xjdk-release` and the Java compatibility from one floor exists only in this repository's unpublished convention for its plugin modules.",
        "evidence": [
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:36` — `javaFloor`; `BuildBasePlugin.kt:29` sets its default",
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:35-45` — `jvmTarget`, `-Xjdk-release` and the Java compatibility from one constant, which writes `org.gradle.jvm.version` on the published variants",
          "#1's `architecture.md:95-96` — KotlinBottools sets the language version and the floor in its script (`:21-37`)",
          "#1's `research/README.md:923` — the JVM library plugin sets `jvmTarget`, `-Xjdk-release` and the Java compatibility from the floor"
        ],
        "source": "../architecture.md §6.4",
        "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
      },
      "options": [
        {
          "id": "from-floor",
          "name": "`jvmTarget`, `-Xjdk-release` and the Java compatibility from the one floor setting",
          "summary": "The floor, an integer, feeds all three, and the Java compatibility writes `org.gradle.jvm.version` on the published variants.",
          "verdict": "accepted",
          "why": "One value has several readers, the floor check of the publishing plugin among them, so the framework owns it as a setting.",
          "source": "../architecture.md §6.4",
          "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        },
        {
          "id": "limit-from-setting",
          "name": "The limit on the Java API and the Java release from `javaFloor` itself",
          "summary": "Each of the three values mapped from the setting.",
          "verdict": "declined",
          "why": "A script that set `jvmTarget` alone then failed the build, with the Kotlin plugin's inconsistent JVM targets or the compiler's conflicting `-Xjdk-release`.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-java-floor"
        },
        {
          "id": "java-target-compatibility",
          "name": "Java's `targetCompatibility` in the `java` extension",
          "summary": "The Java release set through Java's own compatibility settings.",
          "verdict": "declined",
          "why": "It takes a plain value and no provider, so the plugin would read the setting while it is applied, before the script has set it.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-java-floor"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`javaFloor` sets Kotlin's `jvmTarget`.",
            "ref": "plan.md#56-the-java-floor",
            "excerpt": {
              "ref": "plan.md#56-the-java-floor",
              "heading": "5.6 The Java floor",
              "paragraph": "`javaFloor` is the convention of `jvmTarget` in the `compilerOptions` of Kotlin's extension, mapped with `jvmTarget(floor)`. Kotlin's target takes it from the extension, and each Kotlin compile task from the target, until a script sets another on one of them. Two more values follow a `jvmTarget`, and not the setting:",
              "hash": "abfe6bcafdcc"
            }
          },
          {
            "text": "The limit on the Java API, `-Xjdk-release`, follows `jvmTarget` and not the setting.",
            "ref": "plan.md#56-the-java-floor",
            "excerpt": {
              "ref": "plan.md#56-the-java-floor",
              "heading": "5.6 The Java floor",
              "paragraph": "`javaFloor` is the convention of `jvmTarget` in the `compilerOptions` of Kotlin's extension, mapped with `jvmTarget(floor)`. Kotlin's target takes it from the extension, and each Kotlin compile task from the target, until a script sets another on one of them. Two more values follow a `jvmTarget`, and not the setting:",
              "hash": "abfe6bcafdcc"
            }
          },
          {
            "text": "The `release` option of every Java compile task follows `jvmTarget` too, and Gradle publishes it as `org.gradle.jvm.version`.",
            "ref": "plan.md#56-the-java-floor",
            "excerpt": {
              "ref": "plan.md#56-the-java-floor",
              "heading": "5.6 The Java floor",
              "paragraph": "`javaFloor` is the convention of `jvmTarget` in the `compilerOptions` of Kotlin's extension, mapped with `jvmTarget(floor)`. Kotlin's target takes it from the extension, and each Kotlin compile task from the target, until a script sets another on one of them. Two more values follow a `jvmTarget`, and not the setting:",
              "hash": "abfe6bcafdcc"
            }
          },
          {
            "text": "A floor below 11, or one the Kotlin plugin does not know, fails a build that needs it, with a message that names the setting.",
            "ref": "plan.md#510-checking-the-values",
            "excerpt": {
              "ref": "plan.md#510-checking-the-values",
              "heading": "5.10 Checking the values",
              "paragraph": "Three `internal` functions in `SettingValues.kt` take one setting's value and return the tool's own, or a failure whose message names the setting, which the tools' messages do not. Each returns `Result`; the providers unwrap with `getOrThrow()`, which is Gradle's boundary: the exception reaches the task that queries the value, and Gradle wraps it (\"Failed to query the value of task …\").",
              "hash": "b4071f454faf"
            }
          }
        ],
        "defense": "`javaFloor` sets Kotlin's `jvmTarget`, and the limit on the Java API and every Java compile task's `release` follow `jvmTarget` rather than the setting, so a script that sets `jvmTarget` in Kotlin's own block moves them together instead of failing the build. The task's `release` option is used because Java's compatibility settings take no provider. Gradle publishes the same release as `org.gradle.jvm.version`, also in a library with no Java source.",
        "steps": [
          {
            "id": "values",
            "what": "Write `jvmTarget`, which maps a floor from 11 up to the newest target the Kotlin plugin knows, or fails naming the setting.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt"
            ],
            "check": "`SettingValuesDeterministicTest` passes",
            "link": "plan.md#64-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmsettingvalueskt"
          },
          {
            "id": "compilers",
            "what": "Set `jvmTarget` from the floor, add `-Xjdk-release` from `jvmTarget`, and give every Java compile task's `release` a convention from it.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`: `CompilerSettingsComponentTest` passes",
            "link": "plan.md#56-the-java-floor"
          }
        ],
        "tests": [
          "deterministic — `SettingValuesDeterministicTest`, new: a floor from 11 up maps to its Kotlin target, and one below 11 or unknown to the Kotlin plugin fails",
          "component — `CompilerSettingsComponentTest`, new: `jvmTarget`, `-Xjdk-release` and both Java tasks' release from the floor, a script's `jvmTarget` moving the limit and the release, a task's own release winning, and a floor of 8 failing with the setting's name",
          "integration — `CompilationIntegrationTest`, new: Kotlin and Java class files for the floor, the variants' `org.gradle.jvm.version`, and a Java API newer than the floor refused in Kotlin and in Java",
          "integration — `InvalidSettingIntegrationTest`, new: a floor that is not valid fails a build that needs it, and its output names the setting"
        ],
        "risks": [
          "A script that sets `jvmTarget` publishes another release than `javaFloor` says, and one that replaces `freeCompilerArgs` drops the limit on the Java API without a word; the Java-floor check of #9 finds the first, and the README tells an author to add arguments, not replace them.",
          "Java's own `sourceCompatibility` and `targetCompatibility` have no effect, and the `java` extension shows the toolchain's release whatever the floor is.",
          "`JavaVersion.toVersion` is bounded by Gradle's own list of releases; a Kotlin plugin that knew a release above Gradle's would map it wrongly, so a move of either tool rereads the mapping."
        ],
        "source": "plan.md §5.6, §5.10, §5.13, §10",
        "link": "plan.md#56-the-java-floor"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`javaFloor` was the convention of `jvmTarget` in the `compilerOptions` of Kotlin's extension, through `jvmTarget(floor)`, so a `jvmTarget` a build sets in Kotlin's own block wins, also one set before the plugin is applied.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The code of the module, of `build-base` and of the root build files is the plan's (section 6). What differs is in the module's tests, in comments and in the prose, and is listed under Deviations.",
              "hash": "f2d03c605303"
            }
          },
          {
            "text": "Each Kotlin compile task added `-Xjdk-release` from its own `jvmTarget`, not from the setting; `CompilerSettingsComponentTest` kept compiler arguments a script adds or sets in Kotlin's own block, or adds on the compile tasks, beside it, and `CompilationIntegrationTest` refused a Java API newer than the floor, in Kotlin and in Java.",
            "state": "amended",
            "ref": "final-implementation.md#where-the-build-differs-from-the-designs-wording",
            "excerpt": {
              "ref": "final-implementation.md#where-the-build-differs-from-the-designs-wording",
              "heading": "Where the build differs from the design's wording",
              "paragraph": "The design's section 6.4 has `jvmTarget`, `-Xjdk-release` and the Java compatibility come from the floor. Two things are built as section 5.6 plans them:",
              "hash": "a21c09817bc7"
            }
          },
          {
            "text": "Every Java compile task's `release` took the convention of the `jvmTarget` of Kotlin's target, so a `jvmTarget` set on the target alone moved both compilers and the published `org.gradle.jvm.version`, and a release set on both compile tasks of a source set held for that source set alone; `CompilationIntegrationTest` read 11 and 17 on the published variants, and 11 for a library with no Java source, and `CompilerSettingsComponentTest` showed Java's own compatibility settings leaving the releases at the floor, a target of Java 8 giving the release 8, a source set added later compiling for the floor in Kotlin and in Java, and a release set on both compile tasks, or a `jvmTarget` set on Kotlin's target, before the plugin is applied holding.",
            "state": "amended",
            "ref": "final-implementation.md#where-the-build-differs-from-the-designs-wording",
            "excerpt": {
              "ref": "final-implementation.md#where-the-build-differs-from-the-designs-wording",
              "heading": "Where the build differs from the design's wording",
              "paragraph": "The design's section 6.4 has `jvmTarget`, `-Xjdk-release` and the Java compatibility come from the floor. Two things are built as section 5.6 plans them:",
              "hash": "a21c09817bc7"
            }
          },
          {
            "text": "`jvmTarget` failed a floor below 11, or one the Kotlin plugin does not know, with a message that names the setting, which a build that needed the value showed.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Two tests were added to `CompilerSettingsComponentTest`: a compiler argument a script adds is kept beside the limit on the Java API, and Java's own compatibility settings leave the Java releases at the floor.",
            "why": "Quality Review 1 found these two promises of the plan without a test.",
            "when": "Resolution after Quality Review 1",
            "link": "plan.md#56-the-java-floor"
          },
          {
            "what": "`-Xjdk-release` follows the `jvmTarget` of each Kotlin compile task, and the `release` of every Java compile task the `jvmTarget` of Kotlin's target, so a `jvmTarget` set on the target moves them all, and one source set can have a release of its own, set on both of its compile tasks.",
            "why": "Quality Review 2 found that a Java target set on Kotlin's target, and not on its extension, reached neither the Java release nor the limit on the Java API, and the build failed. The plan's section 5.6 was corrected first.",
            "when": "Resolution after Quality Review 2",
            "link": "plan.md#56-the-java-floor"
          },
          {
            "what": "Tests were added for a Java target of 1.8, the Java release of a source set added later, and the published Java version of a library with no Java source.",
            "why": "Quality Review 2 found these three cases without a test.",
            "when": "Resolution after Quality Review 2",
            "link": "plan.md#9-test-plan"
          },
          {
            "what": "Two tests were added to `CompilerSettingsComponentTest`: a release set on both compile tasks before the plugin is applied holds, and so does a `jvmTarget` set on Kotlin's target before. The test of a source set added later also covers its Kotlin compile task, and the test of compiler arguments one added on the compile tasks, the way the README recommends: the class has 17 tests, where the plan lists 15.",
            "why": "Quality Review 3 found a Java release set before the plugin is applied, and the Kotlin side of a source set added later, without a test; the plan covers values set before the plugin is applied in Kotlin's own block alone.",
            "when": "Resolution after Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "explicit-api",
      "group": "Code",
      "name": "Explicit API mode",
      "where": "build-jvm-library/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "missing",
        "summary": "Explicit API mode is each library's own line of build logic. KotlinBottools turns it on in its script, and some libraries have none and meet it for the first time when they move.",
        "evidence": [
          "#1's `architecture.md:95-96` — KotlinBottools' `bottools.kotlin-library` sets explicit API mode (`:21-37`)",
          "#1's `architecture.md:759-760` — MyGameTools meets explicit API mode across a code base with no `public` modifiers",
          "#1's `architecture.md:414-415` — the base plugin does not own compiler options"
        ],
        "source": "../architecture.md §6.4",
        "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
      },
      "options": [
        {
          "id": "jvm-plugin-explicit-api",
          "name": "The JVM library plugin turns explicit API mode on",
          "summary": "As a convention a library's script can still override through the Kotlin DSL.",
          "verdict": "accepted",
          "why": "A library that applies the framework gets the conventions KotlinBottools' build logic applies today, explicit API mode among them, and a compiler option belongs to the plugin that brings the Kotlin target, not to the base plugin.",
          "source": "../architecture.md §6.4",
          "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Strict explicit API mode is on for every library and has no setting.",
            "ref": "plan.md#57-explicit-api-mode",
            "excerpt": {
              "ref": "plan.md#57-explicit-api-mode",
              "heading": "5.7 Explicit API mode",
              "paragraph": "`kotlin.explicitApi()` turns strict explicit API mode on for every library, unless the build has chosen a mode already: Kotlin's `explicitApi` is `null` until one is chosen (5.4). It has no setting: the design's list of settings (section 6.3) has none, and every library of the organization is built with it. A script can turn it off in Kotlin's own block, which wins. The Kotlin plugin checks the main source alone: a test, or a source set the script adds, needs no modifier. `CompilationIntegrationTest` shows that a declaration of the main source without a visibility modifier fails the …",
              "hash": "d2962c52dd51"
            }
          }
        ],
        "defense": "Every library of the organization is built in strict explicit API mode, and the design's settings have none for it, so the plugin turns it on with no setting. A script can still turn it off in Kotlin's own block, which wins.",
        "steps": [
          {
            "id": "compilers",
            "what": "Turn strict explicit API mode on with `kotlin.explicitApi()` in `configureCompilers`.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`: `CompilerSettingsComponentTest` passes",
            "link": "plan.md#57-explicit-api-mode"
          }
        ],
        "tests": [
          "component — `CompilerSettingsComponentTest`, new: explicit API mode strict when the library sets nothing, and a script's own `explicitApi` winning",
          "integration — `CompilationIntegrationTest`, new: a declaration without a visibility modifier is refused"
        ],
        "risks": [],
        "source": "plan.md §5.7",
        "link": "plan.md#57-explicit-api-mode"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`kotlin.explicitApi()` turned strict explicit API mode on with no setting, unless the build had chosen a mode before the plugin was applied, and a script could turn it off in Kotlin's own block; `CompilationIntegrationTest` saw a declaration of the main source without a visibility modifier refused.",
            "state": "amended",
            "ref": "final-implementation.md#as-built",
            "excerpt": {
              "ref": "final-implementation.md#as-built",
              "heading": "As built",
              "paragraph": "The code of the module, of `build-base` and of the root build files is the plan's (section 6). What differs is in the module's tests, in comments and in the prose, and is listed under Deviations.",
              "hash": "f2d03c605303"
            }
          }
        ],
        "changes": [
          {
            "what": "Strict explicit API mode is turned on only where the build has chosen no mode, so a mode chosen before the plugin is applied keeps its place, and one chosen in Kotlin's own block afterwards wins.",
            "why": "The plan was corrected after Quality Review 2 for every place a script can set a value: explicit API mode, like the versions and the floor, is a default that a value set earlier keeps its place over.",
            "when": "Resolution after Quality Review 2",
            "link": "plan.md#57-explicit-api-mode"
          }
        ]
      }
    },
    {
      "id": "abi-check",
      "group": "Code",
      "name": "The binary-compatibility check with the opt-in marker",
      "where": "build-jvm-library/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "risk",
        "summary": "No plugin applies a binary-compatibility check to a library, and the tool for it is unproven on Kotlin 2.5.0. The validator 0.18.2 is in maintenance mode while the Kotlin plugin's own ABI validation is experimental, no public build applies the validator on Kotlin 2.5.0, and its marker setting is an eager set that a lazy `add` would empty.",
        "evidence": [
          "#1's `architecture.md:166-168` — the validator is in maintenance mode; the Kotlin plugin's validation is experimental at 2.5.0 and changed its task names and DSL in 2.3.20 and 2.4.0",
          "#1's `architecture.md:193` — A1, that the validator 0.18.2 works on the Kotlin Gradle plugin 2.5.0, is this unit's to prove",
          "#1's `research/README.md:732-736` — the validator is safe only per module; its extension holds `nonPublicMarkers` as a plain set, so the marker is resolved before it is added; unproven on 2.5.0",
          "#1's `research/README.md:452-456` — `add` on the task's marker set would drop every marker the library set on the extension",
          "`gradle/libs.versions.toml:9` and `:18` — the validator at 0.18.2 in the catalog",
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:66` — `experimentalMarker`, the library's opt-in marker, with no reader"
        ],
        "source": "#1's research/README.md, the binary-compatibility check",
        "link": "../research/README.md#the-binary-compatibility-check"
      },
      "options": [
        {
          "id": "validator-per-module",
          "name": "The validator 0.18.2, applied per module",
          "summary": "`apiDump` and `apiCheck`, the check on `check`, dumps in `api/`, with the library's marker added so that markers a library sets on the validator's own extension are kept.",
          "verdict": "accepted",
          "why": "Its task names and dump location are what libraries use today and become Stable Core; applied per module it stays safe with isolated projects.",
          "source": "../architecture.md §6.4",
          "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        },
        {
          "id": "kotlin-abi-validation-now",
          "name": "The Kotlin Gradle plugin's own ABI validation now",
          "summary": "The Kotlin plugin's validation in place of the validator from the start.",
          "verdict": "declined",
          "why": "Its opt-in \"may be changed or removed in any future release\", and its names have changed twice; it becomes the tool once it is stable.",
          "wins": "It is the fallback if assumption A1 fails: `apiDump` and `apiCheck` registered over it, with the opt-in inside the plugin.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "validator-at-root",
          "name": "The validator applied once at the root",
          "summary": "One application for every module of a library.",
          "verdict": "declined",
          "why": "Applied at the root it walks parent projects, which isolated projects forbid.",
          "source": "#1's research/README.md, the binary-compatibility check",
          "link": "../research/README.md#the-binary-compatibility-check"
        },
        {
          "id": "marker-add-on-task",
          "name": "The marker added to the check task's set with `add`",
          "summary": "A provider of the marker added lazily on the task.",
          "verdict": "declined",
          "why": "The task's set holds only a convention from the extension, and `add` would discard it, dropping every marker the library set there.",
          "source": "#1's research/README.md, verification results",
          "link": "../research/README.md#does-not-hold"
        },
        {
          "id": "append-on-task",
          "name": "`append` on the task's `nonPublicMarkers`",
          "summary": "The call the design's research names for adding to a convention.",
          "verdict": "declined",
          "why": "It is not public on Gradle 9.7.1: plugin code that calls it does not compile.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-binary-compatibility-check"
        },
        {
          "id": "provider-of-own-property",
          "name": "A provider that reads the task's own `nonPublicMarkers`",
          "summary": "The library's marker added to what the task's property already holds.",
          "verdict": "declined",
          "why": "A provider that reads the property it sets fails, so the provider reads the validator's extension instead.",
          "source": "plan.md §5.8",
          "link": "plan.md#58-the-binary-compatibility-check"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The validator 0.18.2 checks the public API; it works on the Kotlin plugin 2.5.0.",
            "ref": "plan.md#3-assumptions",
            "excerpt": {
              "ref": "plan.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "The labels below are this plan's own. Each says how the assumption is settled and what is done if it is false.",
              "hash": "76a01c08eed2"
            }
          },
          {
            "text": "It is applied to each module and not at the root.",
            "ref": "plan.md#58-the-binary-compatibility-check",
            "excerpt": {
              "ref": "plan.md#58-the-binary-compatibility-check",
              "heading": "5.8 The binary-compatibility check",
              "paragraph": "The validator is applied by the plugin, per module, and not at the root. Applied at the root, it configures every project below it, and each of those reads its parents' extensions, which isolated projects forbid; applied per module, it finds the module's own extension first and reads no parent (`abi-validation-tool.md`). It gives the tasks `apiBuild`, `apiDump` and `apiCheck`, puts `apiCheck` on `check`, and writes the dump to `api/<project>.api`. Assumption A1 holds (3), so the Kotlin plugin's own validation is not used: it is experimental at 2.5.0 and changed its task names and its DSL in …",
              "hash": "531f3a159040"
            }
          },
          {
            "text": "The library's marker joins the markers a script sets on the validator's own extension.",
            "ref": "plan.md#58-the-binary-compatibility-check",
            "excerpt": {
              "ref": "plan.md#58-the-binary-compatibility-check",
              "heading": "5.8 The binary-compatibility check",
              "paragraph": "The validator is applied by the plugin, per module, and not at the root. Applied at the root, it configures every project below it, and each of those reads its parents' extensions, which isolated projects forbid; applied per module, it finds the module's own extension first and reads no parent (`abi-validation-tool.md`). It gives the tasks `apiBuild`, `apiDump` and `apiCheck`, puts `apiCheck` on `check`, and writes the dump to `api/<project>.api`. Assumption A1 holds (3), so the Kotlin plugin's own validation is not used: it is experimental at 2.5.0 and changed its task names and its DSL in …",
              "hash": "531f3a159040"
            }
          },
          {
            "text": "A marker without its package fails a build that needs it, with a message that names the setting.",
            "ref": "plan.md#510-checking-the-values",
            "excerpt": {
              "ref": "plan.md#510-checking-the-values",
              "heading": "5.10 Checking the values",
              "paragraph": "Three `internal` functions in `SettingValues.kt` take one setting's value and return the tool's own, or a failure whose message names the setting, which the tools' messages do not. Each returns `Result`; the providers unwrap with `getOrThrow()`, which is Gradle's boundary: the exception reaches the task that queries the value, and Gradle wraps it (\"Failed to query the value of task …\").",
              "hash": "b4071f454faf"
            }
          }
        ],
        "defense": "Assumption A1 of the design holds in trial builds, so the validator stays and the Kotlin plugin's experimental validation is not used; `apiDump`, `apiCheck` and the dump location are the names libraries use today. Applied per module, the validator reads no parent, which isolated projects require. The library's marker joins the validator's own markers through a provider set on each task, which reads the extension when the value is needed: `add` would drop the extension's markers, and `append` is not public on Gradle 9.7.1.",
        "steps": [
          {
            "id": "marker",
            "what": "Write `annotationName`, which takes a qualified name of two segments or more, or fails naming the setting.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt"
            ],
            "check": "`SettingValuesDeterministicTest` passes",
            "link": "plan.md#64-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmsettingvalueskt"
          },
          {
            "id": "api",
            "what": "In `excludeMarkedApi`, set each `KotlinApiBuildTask`'s `nonPublicMarkers` to a provider of the extension's markers and the library's.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`, then `./gradlew :build-jvm-library:integrationTest`: `ApiValidationComponentTest` and `ApiValidationIntegrationTest` pass",
            "link": "plan.md#58-the-binary-compatibility-check"
          }
        ],
        "tests": [
          "deterministic — `SettingValuesDeterministicTest`, new: a marker with its package is taken as it is, and one that is no qualified name fails",
          "component — `ApiValidationComponentTest`, new: `check` runs `apiCheck`, no marker leaves nothing out, the library's marker joins and survives a script's added or replaced markers, and a marker without its package fails with the setting's name",
          "integration — `ApiValidationIntegrationTest`, new: a dump's whole life on the carried versions, from `apiCheck` failing before a dump, through a dump that leaves out what carries either marker and an empty module's empty dump, to a changed API failing `apiCheck`",
          "integration — `BuildFeaturesIntegrationTest`, new: a library of two modules with a marker works with isolated projects, and the configuration cache is reused"
        ],
        "risks": [
          "Library projects below one another fail while the build is configured, with the validator's message; modules side by side work. The README states the limit, and #19 ends it.",
          "A floor above 22 compiles and fails at `apiBuild`, because the validator reads class files with an ASM that knows Java up to 22; a newer ASM in the library's script fixes it, as the README shows.",
          "The validator is in maintenance mode, and a move of the Kotlin plugin or of Gradle can break it; `ApiValidationIntegrationTest` notices, and the design's fallback keeps the same task names.",
          "A well-formed marker that no annotation has leaves nothing out, and nothing says so.",
          "The README's line for a floor above 22 names the validator's own configuration `bcv-rt-jvm-cp`, which a move of the validator could rename."
        ],
        "source": "plan.md §3, §5.8, §5.10, §10",
        "link": "plan.md#58-the-binary-compatibility-check"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The validator 0.18.2 checked the public API on the Kotlin plugin 2.5.0: `ApiValidationIntegrationTest` ran a dump's whole life on the carried versions, with a marker nested in a class, named with `$` on the validator's own extension, leaving the class that carries it out of the dump, so A1 held.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The README and `CONTRIBUTING.md` give a range for the time of the first nested-build run (section 8, the README's Testing and the nested-build row of `CONTRIBUTING.md`'s command table), up to seven minutes, and not \"about five minutes\". The plan's number is from its trial builds, and the plan has it corrected when the run measures another (section 6, stage `verification`): from an empty TestKit home the command took between 4 minutes 10 seconds and 7 minutes 15 seconds (Verification). That every nested build shares one home, which the first run fills, is the design's (`../architecture.md`, …",
              "hash": "1dc7901be55c"
            }
          },
          {
            "text": "The plugin applied the validator in the module it is applied to, and nothing at the root.",
            "state": "as-planned"
          },
          {
            "text": "`excludeMarkedApi` set each `KotlinApiBuildTask`'s markers to a provider of the validator extension's markers and the library's, and `ApiValidationComponentTest` kept a script's added and replaced markers beside it, and markers set after the task exists.",
            "state": "as-planned"
          },
          {
            "text": "`annotationName` failed a marker without its package, or with a part that starts with a digit, with a message that names the setting, which a build that needed the value showed; the KDoc of `experimentalMarker` and the README said that a marker nested in a class is written with `$` before its own name.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "`SettingValuesDeterministicTest` refuses a marker with a part that starts with a digit, and the KDoc of `experimentalMarker` and the README say how a marker nested in a class is named.",
            "why": "Quality Review 1 found the digit case without a test, and a nested marker's name undocumented: with a dot it is accepted and leaves nothing out of the dump.",
            "when": "Resolution after Quality Review 1",
            "link": "plan.md#58-the-binary-compatibility-check"
          },
          {
            "what": "`ApiValidationComponentTest` holds markers set after the task `apiBuild` exists, the library's and one added to the validator's extension.",
            "why": "Quality Review 2 found that case without a test.",
            "when": "Resolution after Quality Review 2",
            "link": "plan.md#58-the-binary-compatibility-check"
          },
          {
            "what": "The sample of `ApiValidationIntegrationTest` has a marker nested in a class, named with `$` on the validator's own extension, and a class that carries it, which is left out of the dump.",
            "why": "Made with the fixes after Quality Review 3; the plan's section 9 has the nested name in the check of the values alone.",
            "when": "Resolution after Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "target-seam-call",
      "group": "Code",
      "name": "The call to the target seam",
      "where": "build-jvm-library/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "missing",
        "summary": "A library's module gets no test-set tasks and no test dependencies yet. The base plugin registers them only when a plugin that brings a Kotlin target calls its seam, behind the framework's opt-in marker, and no such plugin exists.",
        "evidence": [
          "`build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt:32-33` — `registerTestSetTasks`, behind `ExperimentalSpartanBuildApi`",
          "`build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt:66-67` — `addTestDependencies`, behind the same marker",
          "#6's `consequences.md:99-100` — a later plugin opts in to the marker for what it calls of the base plugin",
          "#1's `architecture.md:844` — the seam is Experimental until a second target plugin is built on it"
        ],
        "source": "../architecture.md §6.4",
        "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
      },
      "options": [
        {
          "id": "seam-with-test-source-set",
          "name": "One call to the seam with the `test` source set",
          "summary": "The `test` source set's classes and runtime classpath, and its test configurations, handed to the base plugin.",
          "verdict": "accepted",
          "why": "Only the target plugin knows where its test classes are; the sets, their names and their dependencies stay in the base plugin.",
          "source": "../architecture.md §6.4",
          "link": "../architecture.md#64-the-jvm-library-plugin-build-jvm-library"
        },
        {
          "id": "classpath-at-apply",
          "name": "The class path captured when the plugin is applied",
          "summary": "The source set's runtime class path handed to the seam as it stands at that moment.",
          "verdict": "declined",
          "why": "A script that adds to it replaces the collection, so a captured value would miss the addition.",
          "source": "plan.md §5.9",
          "link": "plan.md#59-the-call-to-the-target-seam"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The plugin calls the base plugin's target seam once, with the `test` source set.",
            "ref": "plan.md#59-the-call-to-the-target-seam",
            "excerpt": {
              "ref": "plan.md#59-the-call-to-the-target-seam",
              "heading": "5.9 The call to the target seam",
              "paragraph": "`addTestSets` calls the seam once, with the library's `test` source set, which `java-library` provides and the Kotlin plugin compiles into:",
              "hash": "506488a4d64a"
            }
          },
          {
            "text": "The source set's class path is read when a task needs it, so that a path a script adds later reaches every set's task.",
            "ref": "plan.md#59-the-call-to-the-target-seam",
            "excerpt": {
              "ref": "plan.md#59-the-call-to-the-target-seam",
              "heading": "5.9 The call to the target seam",
              "paragraph": "`addTestSets` calls the seam once, with the library's `test` source set, which `java-library` provides and the Kotlin plugin compiles into:",
              "hash": "506488a4d64a"
            }
          }
        ],
        "defense": "Only the target plugin knows where its test classes are, so it hands the `test` source set's classes and class path to the base plugin's seam once, and the sets, their names and their dependencies stay in the base plugin. The class path is read through a callable whenever a task needs it, so a path a script puts there later reaches every set's task. The class opts in to the seam's marker and offers nothing to other plugins.",
        "steps": [
          {
            "id": "sets",
            "what": "In `addTestSets`, call `registerTestSetTasks` and `addTestDependencies` once, the class path through a callable.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`: `TestSourceSetComponentTest` passes",
            "link": "plan.md#59-the-call-to-the-target-seam"
          }
        ],
        "tests": [
          "component — `TestSourceSetComponentTest`, new: each set's task runs the source set's classes on the class path a script put there later, and the test configurations hold the organization's test dependencies",
          "integration — `ApiValidationIntegrationTest`, new: a test set runs the library's test class in its package"
        ],
        "risks": [
          "A second call of the seam fails on the first task's name, with Gradle's message; a library that applies this plugin and another plugin that calls the seam learns it at its first build."
        ],
        "source": "plan.md §5.9",
        "link": "plan.md#59-the-call-to-the-target-seam"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`addTestSets` called `registerTestSetTasks` and `addTestDependencies` once, with the `test` source set.",
            "state": "as-planned"
          },
          {
            "text": "The class path reached the seam through a callable, and `TestSourceSetComponentTest` found a class path a script set later on every set's task.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "version-check",
      "group": "Code",
      "name": "The failure on another framework version",
      "where": "build-jvm-library/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "risk",
        "summary": "A build that mixes framework versions would run with a seam two versions do not share. The base plugin exposes its framework version at run time for exactly this check, and no plugin makes it yet.",
        "evidence": [
          "#1's `architecture.md:631-634` — a build that mixes versions fails with a clear message instead of running: the target seam is Experimental",
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildFramework.kt:7-15` — `SpartanBuildFramework.version`, read at run time and never compiled into a caller",
          "#6's `consequences.md:95-98` — each later plugin compares it with its own `BuildVersions.FRAMEWORK` first, its constants in a package of its own"
        ],
        "source": "../architecture.md §7.1",
        "link": "../architecture.md#71-in-this-repository"
      },
      "options": [
        {
          "id": "compare-first",
          "name": "Compare the framework versions before anything else",
          "summary": "The plugin compares `build-base`'s version with the one it was built as, and fails with a clear message on a difference.",
          "verdict": "accepted",
          "why": "The three plugins are released together and depend on one another at that version; the catalog keeps the case from arising for a library that follows the README, and the check names it where it does arise.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-in-this-repository"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Before it does anything else, the plugin compares the version of the `build-base` on the class path with its own, snapshots included.",
            "ref": "plan.md#52-the-version-check",
            "excerpt": {
              "ref": "plan.md#52-the-version-check",
              "heading": "5.2 The version check",
              "paragraph": "`checkFrameworkVersion(buildBase, own)` compares the version of the `build-base` on the class path, `SpartanBuildFramework.version`, with this module's `BuildVersions.FRAMEWORK`, as strings. A snapshot is a version like any other, so `1.0.0-SNAPSHOT` passes against itself and fails against `1.0.1-SNAPSHOT` or `1.0.0`.",
              "hash": "5c8379d312b0"
            }
          },
          {
            "text": "A difference fails the build with a message that names both versions.",
            "ref": "plan.md#52-the-version-check",
            "excerpt": {
              "ref": "plan.md#52-the-version-check",
              "heading": "5.2 The version check",
              "paragraph": "`checkFrameworkVersion(buildBase, own)` compares the version of the `build-base` on the class path, `SpartanBuildFramework.version`, with this module's `BuildVersions.FRAMEWORK`, as strings. A snapshot is a version like any other, so `1.0.0-SNAPSHOT` passes against itself and fails against `1.0.1-SNAPSHOT` or `1.0.0`.",
              "hash": "5c8379d312b0"
            }
          }
        ],
        "defense": "The framework's plugins work together at one version only, and Gradle puts the newer `build-base` on the class path when a build asks for two. Comparing the two versions first, as strings with snapshots included, names that case before the other version's base plugin is applied or its extension, seam and constants are called. The failure is a `Result` unwrapped in `apply`, which Gradle reports with the message as its cause; it is raised, not logged.",
        "steps": [
          {
            "id": "version",
            "what": "Write `checkFrameworkVersion`, which compares `build-base`'s framework version with the module's own and fails naming both, and call it as the first statement of `apply`.",
            "files": [
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/FrameworkVersion.kt",
              "build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check`, then `./gradlew :build-jvm-library:integrationTest`: `FrameworkVersionDeterministicTest` and `FrameworkVersionIntegrationTest` pass",
            "link": "plan.md#63-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmframeworkversionkt"
          }
        ],
        "tests": [
          "deterministic — `FrameworkVersionDeterministicTest`, new: the same version passes, and an older, a newer or a snapshot version fails with a message that names both",
          "integration — `FrameworkVersionIntegrationTest`, new: with a one-class directory first on the class path that says another version, `help` fails with the message"
        ],
        "risks": [
          "A real resolution of two versions needs two published ones: the tests stand for it with a one-class directory, and the acceptance tests of #12 prove it from a repository."
        ],
        "source": "plan.md §5.2, §6.3",
        "link": "plan.md#52-the-version-check"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`checkFrameworkVersion` was the first statement of `apply`, comparing `build-base`'s framework version with the module's own as strings, snapshots included, and `FrameworkVersionIntegrationTest` found no line of the base plugin in the output of the failing build.",
            "state": "amended"
          },
          {
            "text": "A difference failed the build with a message that names both versions, as `FrameworkVersionIntegrationTest` showed.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`FrameworkVersionIntegrationTest` runs at info level and asserts that the line the base plugin logs when it is applied is missing.",
            "why": "Quality Review 1 found no test of the version check coming first.",
            "when": "Resolution after Quality Review 1",
            "link": "plan.md#52-the-version-check"
          }
        ]
      }
    },
    {
      "id": "module-wiring",
      "group": "Code",
      "name": "`build-jvm-library` and its plugin in the build",
      "where": "settings.gradle.kts, build.gradle.kts, build-jvm-library/build.gradle.kts",
      "system": "repository-build",
      "gap": {
        "kind": "missing",
        "summary": "The build has no `build-jvm-library`. The settings include `build-base` and `test-harness` alone, and the root API reference aggregates `build-base` alone.",
        "evidence": [
          "`settings.gradle.kts:24-25` — the two included modules",
          "`build.gradle.kts:15` — the root aggregate's one member",
          "#3's `consequences.md:69-70` — this unit takes the same four conventions as the base plugin and joins the settings and the root aggregate",
          "#6's `consequences.md:106` — and with them the two lists of `RootBuildFilesGatingTest`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "binary-plugin",
          "name": "A binary plugin in `com.spartanlabs.build`, built by `build-logic`'s four conventions",
          "summary": "The plugin declared under `io.github.spartanlaboratories.build.jvm-library`.",
          "verdict": "accepted",
          "why": "Its id can sit under `io.github.spartanlaboratories.build` while its code sits in `com.spartanlabs.build`, and only the plugin declared becomes a public id.",
          "source": "../architecture.md §1",
          "link": "../architecture.md#1-requirements"
        },
        {
          "id": "precompiled-scripts",
          "name": "Precompiled script plugins",
          "summary": "As every library's build logic is written today.",
          "verdict": "declined",
          "why": "Gradle advises against publishing them, a script's id is tied to its package and file name, and every script would become a public plugin id.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "build-versions-shared-package",
          "name": "`BuildVersions` in `com.spartanlabs.build`, beside `build-base`'s",
          "summary": "The generated constants in the package the base plugin uses.",
          "verdict": "declined",
          "why": "Two objects of one name in one package on a library's class path would hide each other.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-module-and-its-build-script"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-jvm-library` is built by the same four conventions as `build-base`.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-jvm-library/build.gradle.kts` is the whole script, built like `build-base`'s. Its parts:",
              "hash": "28e8c455c5d2"
            }
          },
          {
            "text": "It joins the root settings and the root API reference.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-jvm-library/build.gradle.kts` is the whole script, built like `build-base`'s. Its parts:",
              "hash": "28e8c455c5d2"
            }
          },
          {
            "text": "Its `BuildVersions` is generated into the module's own package, `com.spartanlabs.build.jvm`.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-jvm-library/build.gradle.kts` is the whole script, built like `build-base`'s. Its parts:",
              "hash": "28e8c455c5d2"
            }
          },
          {
            "text": "Everything it declares is internal, so its committed API dump is an empty file.",
            "ref": "plan.md#512-stability-tiers",
            "excerpt": {
              "ref": "plan.md#512-stability-tiers",
              "heading": "5.12 Stability tiers",
              "paragraph": "Stable Core, frozen with the first release ([#14][i14]), not when this unit lands: the plugin id; the task names `apiDump` and `apiCheck`; the dump location `api/<project>.api`; and the meaning of the four settings that this plugin reads (what each of them does to the compilers and the check, as the README says). The design's section 9 lists the first three. · Experimental: the target seam this plugin calls. It graduates when the multiplatform library plugin is built on it ([#15][i15]). · Not promised: the plugin's classes and functions, which are `internal`; the texts of the failures; the …",
              "hash": "889bf837f784"
            }
          }
        ],
        "defense": "A binary plugin module built like `build-base`, by the same four conventions, its plugin id under `io.github.spartanlaboratories.build` and its code in `com.spartanlabs.build.jvm`, where its generated `BuildVersions` goes too. It joins the root settings and the root API reference, and `RootBuildFilesGatingTest`'s two lists with them. Everything it declares is internal, so its committed dump is empty and `apiCheck` fails if a public declaration is added by mistake.",
        "steps": [
          {
            "id": "include",
            "what": "Include the module in the root settings and the root API reference, and name it in the two lists of `RootBuildFilesGatingTest`.",
            "files": [
              "settings.gradle.kts",
              "build.gradle.kts",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:check`: `RootBuildFilesGatingTest` passes",
            "link": "plan.md#66-settingsgradlekts"
          },
          {
            "id": "script",
            "what": "Write the module's build script: the four conventions, the plugin's id and class, the carried plugins, the generated `BuildVersions` and the four declared test sets.",
            "files": [
              "build-jvm-library/build.gradle.kts"
            ],
            "check": "`BuildVersionsGatingTest` and `TestSetsGatingTest` pass",
            "link": "plan.md#61-build-jvm-librarybuildgradlekts"
          },
          {
            "id": "dump",
            "what": "Write the module's empty API dump with `apiDump`, in a command of its own before `check`.",
            "files": [
              "build-jvm-library/api/build-jvm-library.api"
            ],
            "check": "`./gradlew :build-jvm-library:apiDump`, then `./gradlew :build-jvm-library:check`",
            "link": "plan.md#65-build-jvm-libraryapibuild-jvm-libraryapi"
          }
        ],
        "tests": [
          "gating — `BuildVersionsGatingTest`, new: the generated framework version is the version line of `gradle.properties`",
          "gating — `PublishedPluginGatingTest`, new: the POM's name and description, and the plugin id naming its class",
          "gating — `RootBuildFilesGatingTest` of `build-logic`, amended: the root settings and the root API reference name the module; no test is added"
        ],
        "risks": [
          "Two copies of the conventions: `buildframework.plugin-module` sets the compile target, explicit API mode and the validator of this repository's plugin modules by hand, as this plugin does for a library from the settings, and the two can drift; the acceptance tests assert the published files."
        ],
        "source": "plan.md §5.1, §5.12, §6.1, §6.5 to §6.8",
        "link": "plan.md#51-the-module-and-its-build-script"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`build-jvm-library/build.gradle.kts` applied the same four conventions as `build-base`.",
            "state": "as-planned"
          },
          {
            "text": "The module joined `settings.gradle.kts` and the root API reference, and `RootBuildFilesGatingTest`'s two lists name it.",
            "state": "as-planned"
          },
          {
            "text": "`generateBuildVersions` wrote `BuildVersions` with `FRAMEWORK` alone into `com.spartanlabs.build.jvm`.",
            "state": "as-planned"
          },
          {
            "text": "Everything the module declares was internal, and its committed dump `api/build-jvm-library.api` is an empty file.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "jvm-library-plugin-tests",
      "group": "Tests",
      "name": "The module's tests by set",
      "where": "build-jvm-library/src/test/",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "risk",
        "summary": "Whether the validator works on the Kotlin Gradle plugin 2.5.0 rests on reading alone. No build has run it there (A1), and this module's nested-build tests are the first evidence, adding to the plugin-test job's time.",
        "evidence": [
          "#1's `architecture.md:193` — A1; if false, `apiDump` and `apiCheck` go over the Kotlin plugin's experimental validation, and the Stable Core names do not change",
          "#1's `research/README.md:735-736` — no public build applies the validator on Kotlin 2.5.0, so the framework's TestKit tests are the evidence",
          "#1's `architecture.md:689-693` — each plugin's behaviour is tested in its own module, its integration set over the module's injected classpath",
          "#5's `consequences.md:73-74` — this unit's nested-build sets add to the plugin-test job's time"
        ],
        "source": "../architecture.md §3",
        "link": "../architecture.md#3-assumptions"
      },
      "options": [
        {
          "id": "own-module-sets",
          "name": "Tests by set in the module, the integration set over the injected classpath",
          "summary": "One integration class per behaviour, each a nested build; the gating, component and deterministic sets with no nested build.",
          "verdict": "accepted",
          "why": "One plugin's behaviour is tested once, in the module that owns it; the acceptance tests cover the framework as a library consumes it.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-where-each-plugin-gets-tested"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module's tests are in the gating, component, deterministic and integration sets.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "The rules.",
              "hash": "96cc4851b386"
            }
          },
          {
            "text": "The integration tests take the plugin from the injected class path.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "The rules.",
              "hash": "96cc4851b386"
            }
          }
        ],
        "defense": "One plugin's behaviour is tested once, in the module that owns it: three gating classes read files and start no build, four component classes build projects in memory, two deterministic classes call the value checks, and five integration classes run 14 nested builds with the plugin from the injected class path. The module declares the four sets it uses, and each stage writes the tests of what it builds.",
        "steps": [
          {
            "id": "module-tests",
            "what": "Write the test support and the first stage's gating, component, deterministic and integration tests.",
            "files": [
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/FrameworkVersionDeterministicTest.kt",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt"
            ],
            "check": "`./gradlew :build-jvm-library:check :build-logic:check`, then `./gradlew :build-jvm-library:integrationTest`",
            "link": "plan.md#test-support"
          },
          {
            "id": "stage-tests",
            "what": "Write each later stage's tests with the code they cover.",
            "files": [
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/",
              "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/"
            ],
            "check": "`./gradlew :build-jvm-library:check`, then `./gradlew :build-jvm-library:integrationTest`, at the end of each stage",
            "link": "plan.md#9-test-plan"
          }
        ],
        "tests": [
          "gating — three classes, six tests: the constants, the published plugin and the set folders",
          "component — four classes, 17 tests, each on a project in memory",
          "deterministic — two classes, eight tests (33 as Gradle counts)",
          "integration — five classes, 15 tests (18 as Gradle counts), 14 nested builds on the injected class path, run by `integrationTest` and not on `check`"
        ],
        "risks": [
          "The tests were tried on Windows alone, and the plugin-test job is expected at about 6 minutes on a hosted runner; the pull request's first run settles both, and the job is split by test set if it takes 15 minutes or more.",
          "`ApiValidationIntegrationTest` resolves `org.ow2.asm:asm-tree:9.9` from Maven Central, as the nested builds resolve everything else.",
          "The helpers `RepositoryFiles.kt` and `inMemoryProject` are copies of `build-base`'s, until a third copy moves them into `test-harness`."
        ],
        "source": "plan.md §3, §9",
        "link": "plan.md#9-test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The tests were written in the gating, component, deterministic and integration sets the script declares: 14 classes, with `check` running 68 tests (gating 6, component 28, deterministic 34) and `integrationTest` 22.",
            "state": "amended",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home, in a fresh copy of the repository with the files as they are. The times are of the whole command, with the Gradle caches filled, and the TestKit home too except where the table says it was empty.",
              "hash": "2a2d203cc4e5"
            }
          },
          {
            "text": "The five integration classes took the plugin from the injected class path, and `integrationTest` ran in 35 seconds, and in up to 1 minute 19 seconds in other runs.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Six tests were added: four in `CompilerSettingsComponentTest`, one case in `SettingValuesDeterministicTest` and one in `CompilationIntegrationTest`, so `check` runs 61 tests and `integrationTest` 19, where they ran 56 and 18.",
            "why": "Quality Review 1 found four promises without a test, and the corrected API version needed its own.",
            "when": "Resolution after Quality Review 1",
            "link": "final-implementation.md#verification"
          },
          {
            "what": "Eight tests were added, five in the component set and three in the integration set, so `check` runs 66 tests and `integrationTest` 22, where they ran 61 and 19.",
            "why": "Quality Review 2 found four cases without a test, and the corrected Java target needed tests of its own.",
            "when": "Resolution after Quality Review 2",
            "link": "final-implementation.md#verification"
          },
          {
            "what": "Two tests were added to `CompilerSettingsComponentTest`, and the test of `AppliedPluginsComponentTest` that applying the plugin reads no setting holds `staticAnalysis.configFile` too, so `check` runs 68 tests and `integrationTest` 22, where they ran 66 and 22.",
            "why": "Quality Review 3 found three cases without a test, all minor, made on the spot with no further Quality Review; the plan's section 9 leaves `staticAnalysis.configFile` out of that test.",
            "when": "Resolution after Quality Review 3",
            "link": "final-implementation.md#verification"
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
        "summary": "No document names the JVM library plugin. The README leaves the floor, the Kotlin versions and the marker to a plugin it does not name, and the CHANGELOG's `Unreleased` section ends with the base plugin.",
        "evidence": [
          "`README.md:50` — the Java floor, the Kotlin versions and the marker are for the plugin that compiles the library",
          "`CHANGELOG.md:31-35` — the last entry under `## [Unreleased]` is `build-base`",
          "#1's `architecture.md:925-927` — each unit adds its part to the README and its entry under `## [Unreleased]` in its line's CHANGELOG"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-prose",
          "name": "The unit's part of the README and its CHANGELOG entry",
          "summary": "What the plugin does with the settings, and its entry under the framework line's `Unreleased`.",
          "verdict": "accepted",
          "why": "Each unit lands with its own account, so the README and the CHANGELOG hold what is built at every landing.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gets a section on the plugin, with its settings, its limits and the rule on the root script.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: the `internal` functions `checkFrameworkVersion`, `jvmTarget`, `kotlinVersion` and `annotationName` carry KDoc with `@param` and `@return`, which names the exception their failure holds (R-11), and the plugin class's KDoc says what it applies and that it reads no setting while it is applied. The four settings of `SpartanBuildExtension` say who reads them and what values they take, `kotlinApiVersion` that it has no default, and `experimentalMarker` how the name of a nested marker is written. · System integration: the plugin class's KDoc says …",
              "hash": "e55aed2d6696"
            }
          },
          {
            "text": "`CONTRIBUTING.md` says what a plugin that builds on the base plugin has to do.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: the `internal` functions `checkFrameworkVersion`, `jvmTarget`, `kotlinVersion` and `annotationName` carry KDoc with `@param` and `@return`, which names the exception their failure holds (R-11), and the plugin class's KDoc says what it applies and that it reads no setting while it is applied. The four settings of `SpartanBuildExtension` say who reads them and what values they take, `kotlinApiVersion` that it has no default, and `experimentalMarker` how the name of a nested marker is written. · System integration: the plugin class's KDoc says …",
              "hash": "e55aed2d6696"
            }
          },
          {
            "text": "The framework line's CHANGELOG gets one entry under `## [Unreleased]`.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: the `internal` functions `checkFrameworkVersion`, `jvmTarget`, `kotlinVersion` and `annotationName` carry KDoc with `@param` and `@return`, which names the exception their failure holds (R-11), and the plugin class's KDoc says what it applies and that it reads no setting while it is applied. The four settings of `SpartanBuildExtension` say who reads them and what values they take, `kotlinApiVersion` that it has no default, and `experimentalMarker` how the name of a nested marker is written. · System integration: the plugin class's KDoc says …",
              "hash": "e55aed2d6696"
            }
          },
          {
            "text": "The KDoc of four settings of `build-base` says which values fail a build that needs them.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: the `internal` functions `checkFrameworkVersion`, `jvmTarget`, `kotlinVersion` and `annotationName` carry KDoc with `@param` and `@return`, which names the exception their failure holds (R-11), and the plugin class's KDoc says what it applies and that it reads no setting while it is applied. The four settings of `SpartanBuildExtension` say who reads them and what values they take, `kotlinApiVersion` that it has no default, and `experimentalMarker` how the name of a nested marker is written. · System integration: the plugin class's KDoc says …",
              "hash": "e55aed2d6696"
            }
          }
        ],
        "defense": "Each unit lands with its own account, so the README, `CONTRIBUTING.md` and the CHANGELOG say what is built at every landing, and every script line of the README's new section is a line a test compiles. The KDoc of four settings is the only change to `build-base`, and nothing public changes there.",
        "steps": [
          {
            "id": "readme",
            "what": "Write the README's section on the plugin, and correct **The base plugin**, **Building** and **Testing**.",
            "files": [
              "README.md"
            ],
            "check": "the links of the prose resolve",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "contributing",
            "what": "Write `CONTRIBUTING.md`'s part: the nested-build row, **A plugin module** and the commit scope.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the links of the prose resolve",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "changelog",
            "what": "Add the entry under `## [Unreleased]`, `### Added`, after the entry of `build-base`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the links of the prose resolve",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "kdoc",
            "what": "Say in the KDoc of four settings which plugin reads them and what values they take.",
            "files": [
              "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt"
            ],
            "check": "`./gradlew :build-base:compileKotlin :build-base:apiCheck`",
            "link": "plan.md#69-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt"
          }
        ],
        "tests": [],
        "risks": [
          "The README's figures for the nested-build run, about five minutes and about 1.2 GB, are measured again in the verification stage and corrected where they differ."
        ],
        "source": "plan.md §6.9, §8",
        "link": "plan.md#8-documentation-impact"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The README got the section on the JVM library plugin, with its settings, a marker nested in a class among them, the values a build that compiles needs and the marker needed only when `apiBuild` runs, the lines that give one source set a release of its own, the validator's two limits and the rule on the root script, and its **Testing** says four to seven minutes for the first nested-build run, as the runs measured.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The README and `CONTRIBUTING.md` give a range for the time of the first nested-build run (section 8, the README's Testing and the nested-build row of `CONTRIBUTING.md`'s command table), up to seven minutes, and not \"about five minutes\". The plan's number is from its trial builds, and the plan has it corrected when the run measures another (section 6, stage `verification`): from an empty TestKit home the command took between 4 minutes 10 seconds and 7 minutes 15 seconds (Verification). That every nested build shares one home, which the first run fills, is the design's (`../architecture.md`, …",
              "hash": "1dc7901be55c"
            }
          },
          {
            "text": "`CONTRIBUTING.md` said that a plugin that builds on the base plugin applies it by its id and compares the framework versions before anything else.",
            "state": "as-planned"
          },
          {
            "text": "The CHANGELOG got one entry for `build-jvm-library` under `## [Unreleased]`, after the entry of `build-base`.",
            "state": "as-planned"
          },
          {
            "text": "The KDoc of `javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion` and `experimentalMarker` said which values fail a build that needs them, `kotlinApiVersion`'s that it has no default, and `experimentalMarker`'s how a marker nested in a class is named.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "The README's **Testing** and the nested-build row of `CONTRIBUTING.md` keep about four minutes for the first nested-build run, where the plan's texts change it to about five minutes.",
            "why": "The run from an empty TestKit home took 4 minutes 30 seconds, and an earlier one 4 minutes 4 seconds, and the plan has the two texts follow the measured run; about 1.2 GB stands.",
            "when": "Implementation, stage `verification`",
            "link": "plan.md#stage-verification"
          },
          {
            "what": "The README and the KDoc of `experimentalMarker` say how a marker nested in a class is named, and the KDoc of `kotlinApiVersion` and the README's settings tables say it has no default.",
            "why": "Quality Review 1 found the nested marker's name undocumented, and the API version's default went with the corrected section 5.5.",
            "when": "Resolution after Quality Review 1",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "what": "The README's **Testing** and the nested-build row of `CONTRIBUTING.md` say five to seven minutes for the first nested-build run, where the plan's section 8 has about five minutes and the texts had kept about four.",
            "why": "The two runs from an empty TestKit home after the fixes took 6 minutes 56 seconds and 7 minutes 15 seconds, and the plan's own took 5 minutes 0 seconds to 6 minutes 22 seconds.",
            "when": "Resolution after Quality Review 2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The README's paragraph after the settings table says that a build that compiles needs the floor and the Kotlin versions, and that the marker is needed only when `apiBuild` runs.",
            "why": "The plan's section 8 can be read as if every build that compiles needed the marker too; the sentence was made clear with the fixes after Quality Review 3.",
            "when": "Resolution after Quality Review 3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "kotlin-abi-move",
      "group": "Left for later",
      "name": "The move to the Kotlin plugin's ABI validation",
      "system": "jvm-library-plugin",
      "gap": {
        "kind": "debt",
        "summary": "The validator this unit applies is in maintenance mode. Once the Kotlin plugin's own validation drops its opt-in, the same task names and dump location move onto it, and the dumps' contents change once.",
        "evidence": [
          "#1's `architecture.md:224-226` — F5, the move to the Kotlin Gradle plugin's ABI validation, once it drops its opt-in",
          "#1's `research/README.md:727-731` — the framework keeps the Stable Core names by registering `apiDump` and `apiCheck` over the Kotlin plugin's tasks"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "own-issue-f5",
          "name": "Left to the move's own issue, #19",
          "summary": "The names `apiDump` and `apiCheck` and the dump location stay; the release is versioned as any carried-tool move is.",
          "verdict": "accepted",
          "why": "The Kotlin plugin's validation is experimental at 2.5.0, and the move waits for a Kotlin release whose validation needs no opt-in.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Left to #19: the Kotlin plugin's own ABI validation is experimental at 2.5.0, and the validator works.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The multiplatform library plugin ([#15][i15]). It reads the same four settings and calls the same seam for its own target. · The root of a multi-module library ([#17][i17]). · Values shared by a library's modules ([#21][i21]). Each module has its own `spartanBuild`. · The move to the Kotlin plugin's own ABI validation ([#19][i19]). The names `apiDump` and `apiCheck` and the dump location stay when it comes. · This repository's own test modules on a release of the plugin ([#23][i23]). · Publication, API documentation and the published-output checks ([#8][i8], [#9][i9]). The module's …",
              "hash": "617df3e7f17b"
            }
          }
        ],
        "defense": "The Kotlin plugin's own ABI validation is experimental at 2.5.0 and changed its task names and its DSL twice, while the validator works, so the move waits for #19; the names `apiDump` and `apiCheck` and the dump location stay when it comes.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until the move, the validator's two limits stand: library projects below one another, and a floor above 22 that needs a newer ASM in the library's script."
        ],
        "source": "plan.md §4, §5.8",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The plugin applied the binary-compatibility validator 0.18.2, the catalog's version, and not the Kotlin plugin's own ABI validation; the move stays with #19, which is open, and keeps the task names, the dump's location and the opt-in marker. Until then the validator's two limits stand as known gaps: library projects below one another fail while the build is configured, and a floor above 22 needs a line in the library's script.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#15][i15], open: the multiplatform library plugin. It reads the same four settings and calls the same seam, for its own target. An absent `kotlinApiVersion`, handed on as it is, leaves the API version to the compiler there too. On a JVM target, `-Xjdk-release` goes to each Kotlin compile task, from that task's own `jvmTarget`, as here. The checks of the settings' values are internal to this module (section 7). If it applies the validator, its marker joins the validator's as this plugin's does (section 4). · [#17][i17], open: the root of a multi-module library. Whatever writes that root block …",
              "hash": "bd5606db5513"
            }
          }
        ]
      }
    },
    {
      "id": "own-modules-on-plugin",
      "group": "Left for later",
      "name": "This repository's test modules on the JVM library plugin",
      "system": "repository-build",
      "gap": {
        "kind": "debt",
        "summary": "This repository's own `test-harness` and `acceptance-tests` stay on `build-logic`. They can move onto the JVM library plugin only once a release of it is on Maven Central, which takes no `-SNAPSHOT`.",
        "evidence": [
          "#1's `architecture.md:234-237` — F10: the two modules on the JVM library plugin by catalog alias, at a pinned release, after the first release",
          "#1's `architecture.md:296-298` — the first release can be built no other way: nothing is on Central before it"
        ],
        "source": "../architecture.md §5",
        "link": "../architecture.md#5-the-repositorys-layout"
      },
      "options": [
        {
          "id": "own-issue-f10",
          "name": "Left to #23, after the first release",
          "summary": "The pinned release in the second catalog file, the root `apply false` line and the two modules by catalog alias.",
          "verdict": "accepted",
          "why": "Nothing of the framework is on Central before the first release.",
          "source": "../architecture.md §5",
          "link": "../architecture.md#5-the-repositorys-layout"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Left to #23: the test modules move onto a release of the plugin, and there is none before the first release.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The multiplatform library plugin ([#15][i15]). It reads the same four settings and calls the same seam for its own target. · The root of a multi-module library ([#17][i17]). · Values shared by a library's modules ([#21][i21]). Each module has its own `spartanBuild`. · The move to the Kotlin plugin's own ABI validation ([#19][i19]). The names `apiDump` and `apiCheck` and the dump location stay when it comes. · This repository's own test modules on a release of the plugin ([#23][i23]). · Publication, API documentation and the published-output checks ([#8][i8], [#9][i9]). The module's …",
              "hash": "617df3e7f17b"
            }
          }
        ],
        "defense": "A build cannot apply a plugin it is still building, and nothing of the framework is on Central before the first release, so `buildframework.plugin-module` keeps compiling this repository's own plugin modules until #23 moves `test-harness` and `acceptance-tests` onto a release.",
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
            "text": "No module of this repository moved onto the plugin: `buildframework.plugin-module` of `build-logic` compiles `build-base` and `build-jvm-library`, and the move of `test-harness` and `acceptance-tests` onto a release stays with #23, which is open.",
            "state": "as-planned",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "Nothing in this repository moves onto the plugin with this unit, and no library does before its own move, as the parent's section 3 says. Two mechanisms do the same work, and both stay until then:",
              "hash": "c355cd531612"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published: `build-jvm-library`, the framework's second published module, is built and tested here, and both version lines stay at `1.0.0-SNAPSHOT` until the first release. A library that applies the plugin gets the base plugin, Kotlin/JVM, the validator and detekt, with the floor, the two Kotlin versions and the marker reaching the compilers and the API check, explicit API mode on, and the named test sets. The build gains the module with its tests and 14 nested builds, and a root script that names the Kotlin or the base plugin names this plugin beside it.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; the module's first release is #14's"
    },
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:build-jvm-library` and its plugin marker",
        "kind": "artifact",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "New, and not released before #14: Java 17 class files, a POM whose three runtime dependencies are `build-base` at the framework's version and the Kotlin JVM plugin and the validator at the catalog's, no public API, an empty committed dump and a javadoc jar with no page.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that applies the JVM library plugin",
        "kind": "consumer",
        "system": "jvm-library-plugin",
        "effect": "additive",
        "summary": "Gets the base plugin, `java-library`, the Kotlin JVM plugin, the validator and detekt on its build's class path, with no logging library; the Kotlin versions, the floor and the marker reach the compilers and the API check, explicit API mode is on, the API version follows the language version the library compiles at until it sets `kotlinApiVersion`, and `apiDump`, `apiCheck` and the named test sets are there. The Java release follows Kotlin's `jvmTarget`, and a value that is not valid fails every build that needs it, naming the setting.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Anyone running the build",
        "kind": "operator",
        "system": "repository-build",
        "effect": "additive",
        "summary": "`./gradlew build` also compiles `build-jvm-library` and runs its gating, component and deterministic sets, its API check against the empty dump, the plugin's validation and detekt. The nested-build sets add 14 builds, about a minute; a first run from an empty TestKit home takes four to seven minutes where it took about four and leaves about 1.2 GB, and the plugin-test job on the hosted runner took 5 minutes 32 seconds.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-base`",
        "kind": "system",
        "system": "base-plugin",
        "effect": "behaviour",
        "summary": "`kotlinApiVersion` has no default, where it had the value of `kotlinLanguageVersion`, and two tests of `SpartanBuildExtensionComponentTest` hold that. The KDoc of `javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion` and `experimentalMarker` says which plugin reads them and what values they take, and the one of `staticAnalysis.configFile` names the settings directory; the public API and its dump are the same.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-logic`",
        "kind": "system",
        "system": "repository-build",
        "effect": "none",
        "summary": "One test changes: `RootBuildFilesGatingTest`'s two lists name the module. Its conventions do not change.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#8 to #14, the later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The publishing plugin meets `java-library`, the `java` component and `org.gradle.jvm.version` on the variants; the publication checks find a library whose class files left the floor; the catalog's alias names this plugin; the acceptance tests take three cases tried by hand and keep the machine's signing key out of the test publication their tests read; the project site's index names `build-base` alone; and the first release freezes the plugin id, the task names, the dump's location and the meaning of the four settings.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A library's root script that names the Kotlin plugin or the base plugin",
        "system": "jvm-library-plugin",
        "need": "required",
        "compat": "notable",
        "summary": "It names this plugin beside it, with `apply false`; otherwise an older Kotlin plugin there fails with the name of a method, and the base plugin with detekt's message. A root script with no line for any of these plugins works.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library with a floor above 22",
        "system": "jvm-library-plugin",
        "need": "required",
        "compat": "notable",
        "summary": "Its script gives the validator a newer ASM, the line the README has; without it the compile passes and `apiBuild` fails.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "A library whose modules sit below one another",
        "system": "jvm-library-plugin",
        "need": "required",
        "compat": "notable",
        "summary": "It lays its modules side by side: library projects below one another fail while the build is configured, until #19.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "A later plugin that adds to a collection property another tool fills by convention",
        "system": null,
        "need": "required",
        "summary": "It sets the property to a provider of the earlier values and its own, reading them where the convention does, as `append` is not public on Gradle 9.7.1 and `add` drops the convention.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "This repository's own modules",
        "system": "repository-build",
        "need": "none",
        "summary": "Nothing moves onto the plugin: `buildframework.plugin-module` keeps compiling them, and `test-harness` and `acceptance-tests` move onto a release in #23.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "KotlinBottools and the other libraries",
        "system": null,
        "need": "none",
        "summary": "Nothing changes for them before each library's own move; KotlinBottools' convention is the source of the port and stays.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "The plugin id `io.github.spartanlaboratories.build.jvm-library`",
        "change": "added",
        "tier": "stable-core",
        "summary": "The id a library's build applies, frozen at the first release; the plugin class behind it is internal.",
        "system": "jvm-library-plugin",
        "link": "plan.md#512-stability-tiers"
      },
      {
        "surface": "The tasks `apiDump` and `apiCheck` and the dump at `api/<project>.api`",
        "change": "added",
        "tier": "stable-core",
        "summary": "The names and the location a library's builds and its committed dumps use; they stay when the Kotlin plugin's own validation replaces the validator.",
        "system": "jvm-library-plugin",
        "link": "plan.md#512-stability-tiers"
      },
      {
        "surface": "What `javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion` and `experimentalMarker` do",
        "change": "added",
        "tier": "stable-core",
        "summary": "The four settings of `spartanBuild` reach the compilers and the API check through this plugin, a meaning frozen at the first release; how the Java release is set is not promised.",
        "system": "jvm-library-plugin",
        "link": "plan.md#512-stability-tiers"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md",
    "changes": [
      {
        "what": "`kotlinApiVersion` of `build-base` has no default, where it had the value of `kotlinLanguageVersion`: until a library sets it, the API version is the language version the library compiles at.",
        "why": "Quality Review 1 found that a script lowering only the language version in Kotlin's own block failed its build; the plan's section 5.5 was corrected.",
        "when": "Resolution after Quality Review 1",
        "entry": "downstream.3",
        "system": "base-plugin",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "what": "A first run of the nested-build sets from an empty TestKit home took about seven minutes after the fixes, 6 minutes 56 seconds and 7 minutes 15 seconds, and the README and `CONTRIBUTING.md` say five to seven minutes, where the plan expected about five; `integrationTest` runs this module's 22 tests in 1 minute 19 seconds.",
        "why": "The plan has the two texts follow the measured run.",
        "when": "Resolution after Quality Review 2",
        "entry": "downstream.2",
        "system": "repository-build",
        "link": "final-implementation.md#deviations"
      },
      {
        "what": "What a build sets in Kotlin's own block wins over the settings, also when it is set before the plugin is applied, and one source set can have a Java release of its own, set on both of its compile tasks.",
        "why": "Quality Review 2 found that a Java target set on Kotlin's target reached neither the Java release nor the limit on the Java API; the plan was corrected for every place a script can set a value.",
        "when": "Resolution after Quality Review 2",
        "entry": "downstream.1",
        "system": "jvm-library-plugin",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "what": "`integrationTest` runs this module's 22 tests in about a minute, 35 seconds to 1 minute 19 seconds, where the plan expected about 35 seconds; a first run from an empty TestKit home took 4 minutes 10 seconds to 7 minutes 15 seconds and fills about 1.2 GB, and the README and `CONTRIBUTING.md` say four to seven minutes.",
        "why": "Measured by the verification runs; the plan has the two texts follow the measured run.",
        "when": "Correction of Quality Review 3, stage `verification`",
        "entry": "downstream.2",
        "system": "repository-build",
        "link": "final-implementation.md#verification"
      },
      {
        "what": "The plugin-test job took 5 minutes 32 seconds on the hosted runner with this module's sets, where about six minutes were expected; the module's tests passed on Linux, and the job is not split.",
        "why": "The pull request's first hosted run measured it and settled the plan's assumptions J2 and J3, both holding, as the resolution comment of #7 records.",
        "when": "the pull request's first hosted run",
        "entry": "downstream.2",
        "system": "repository-build",
        "link": "consequences.md#9-the-plans-assumptions"
      },
      {
        "what": "The KDoc of `staticAnalysis.configFile` names the settings directory as the place of a library's own detekt configuration, where it had the build's root directory; `build-base`'s public API and its dump are the same.",
        "why": "The KDoc was made more exact where two texts of `build-base` named the build's root directory; one of them is in `StaticAnalysisSettings.kt`, a file the plan leaves alone.",
        "when": "Document",
        "entry": "downstream.3",
        "system": "base-plugin",
        "link": "final-implementation.md#deviations"
      },
      {
        "what": "The acceptance tests (#12) also keep the machine's signing key out of the framework's own test publication, which `publishAllPublicationsToTestRepository` signs with the key of the machine's Gradle home where there is one, also at a snapshot version.",
        "why": "The design's section 7.3 has a test publication never signed with a real key, and unsigned at a snapshot version; #12's tests read that publication.",
        "when": "Document",
        "entry": "downstream.5",
        "link": "consequences.md#7-follow-ups-this-unit-leaves"
      }
    ],
    "dump": {
      "computed": {
        "base": "4630322",
        "merge": "7e64a26",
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
        }
      ]
    }
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-14T05:10:46Z",
    "added": [
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt",
        "tests": 1,
        "rows": [
          "version-check",
          "jvm-library-plugin-tests"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
        "tests": 4,
        "rows": [
          "module-wiring",
          "jvm-library-plugin-tests"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "jvm-library-plugin-tests"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "rows": [
          "kotlin-jvm",
          "jvm-library-plugin-tests"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "FrameworkVersionDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/FrameworkVersionDeterministicTest.kt",
        "tests": 6,
        "rows": [
          "version-check",
          "jvm-library-plugin-tests"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "FrameworkVersionIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt",
        "tests": 1,
        "rows": [
          "version-check",
          "jvm-library-plugin-tests"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "SettingValuesDeterministicTest",
        "module": "build-jvm-library",
        "testSet": "deterministic",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt",
        "tests": 28,
        "rows": [
          "language-version",
          "floor-options",
          "abi-check",
          "jvm-library-plugin-tests"
        ],
        "stage": "api-and-tests",
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "CompilerSettingsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
        "tests": 17,
        "rows": [
          "language-version",
          "floor-options",
          "explicit-api",
          "jvm-library-plugin-tests"
        ],
        "stage": "compilers",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "CompilationIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt",
        "tests": 9,
        "rows": [
          "language-version",
          "floor-options",
          "explicit-api",
          "jvm-library-plugin-tests"
        ],
        "stage": "compilers",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "ApiValidationComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt",
        "tests": 6,
        "rows": [
          "abi-check",
          "jvm-library-plugin-tests"
        ],
        "stage": "api-and-tests",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "TestSourceSetComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt",
        "tests": 2,
        "rows": [
          "target-seam-call",
          "jvm-library-plugin-tests"
        ],
        "stage": "api-and-tests",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "ApiValidationIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/ApiValidationIntegrationTest.kt",
        "tests": 6,
        "rows": [
          "abi-check",
          "target-seam-call",
          "jvm-library-plugin-tests"
        ],
        "stage": "api-and-tests",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt",
        "tests": 1,
        "rows": [
          "kotlin-jvm",
          "jvm-library-plugin-tests"
        ],
        "stage": "api-and-tests",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "InvalidSettingIntegrationTest",
        "module": "build-jvm-library",
        "testSet": "integration",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt",
        "tests": 5,
        "rows": [
          "language-version",
          "floor-options",
          "abi-check",
          "jvm-library-plugin-tests"
        ],
        "stage": "api-and-tests",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      }
    ],
    "amended": [
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 15,
        "rows": [
          "module-wiring",
          "jvm-library-plugin-tests"
        ],
        "stage": "module",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "SpartanBuildExtensionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
        "tests": 9,
        "rows": [
          "language-version"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      }
    ],
    "relevant": [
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
          "pass": 1,
          "at": "2026-12-14T01:56:03Z"
        }
      },
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-14T01:56:03Z"
        }
      },
      {
        "class": "ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-14T01:56:03Z"
        }
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-14T01:56:03Z"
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
          "pass": 1,
          "at": "2026-12-14T01:56:03Z"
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
          "pass": 1,
          "at": "2026-12-14T01:56:03Z"
        }
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "DetektBaselineGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "DetektConventionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "SpartanBuildFrameworkComponentTest",
        "module": "build-base",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "TargetSeamComponentTest",
        "module": "build-base",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "WriteDetektBaselineConfigComponentTest",
        "module": "build-base",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "TestSetDeterministicTest",
        "module": "build-base",
        "testSet": "deterministic",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "BuildScriptIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "DetektLayeringIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "ModuleWithoutKotlinIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "MultiplatformIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "StaticAnalysisIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      },
      {
        "class": "TestSetSelectionIntegrationTest",
        "module": "build-base",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-14T05:02:09Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-logic": {
          "gating": 6,
          "component": 7,
          "deterministic": 3
        },
        "test-harness": {
          "gating": 3,
          "component": 13,
          "integration": 3,
          "deterministic": 11,
          "nonfunctional": 9
        }
      }
    }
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
        "what": "The run's two events of 01:33:31 were applied out of their order: the plan's acceptance first, then the resume the run had sent before it, which took the record back to the plan step. The finished plan step's last visit then showed the five plan stages started again, the first one current and the others to come, and ran on to the branch's cut at 01:34:54, while the branch visit read as ended at once by the resume. Restored: the resume returns the board to the plan at 01:33:31, the acceptance at the same time closes the report stage with its report and freezes the plan visit with all five stages done, the branch visit runs from 01:33:31 to the branch's cut at 01:34:54, and the plan pass left open is cleared. Established from the record of the run's events, in the order the run sent them, and from the plan visit the halt at 01:29:39 froze; the stages were closed as the acceptance closes them, and the board was embedded and checked after.",
        "when": "2026-12-14"
      },
      {
        "what": "A stretch when the run was not running was recorded over the halt of 01:29:39, from that halt to the resume at 01:33:31, and it took the place of the wait on the maintainer's word to go on that the halt had opened. A halt is already a wait on you and records no restart. Restored: the wait from 01:29:39 to 01:33:31 in the plan step, and no stretch. Established from the record of the run's halt and resume, as the earlier resume after the halt at the interview was recorded; the halt's visit and the times around it are unchanged, and the board was embedded and checked after.",
        "when": "2026-12-14"
      },
      {
        "what": "Three classes of the Tests Tab carried fewer tests than they run: FrameworkVersionDeterministicTest 2, SettingValuesDeterministicTest 6 and InvalidSettingIntegrationTest 2, where the build runs 6, 27 and 5, so the classes of build-jvm-library summed to 8 deterministic and 15 integration tests against the 33 and 18 the stage reports give. Restored: 6, 27 and 5. Established from the test reports of the whole build at 01:42 and of the nested-build run at 01:45, whose per-class counts sum to the stage reports' 56 tests in the module and 18 integration tests; the board was embedded and checked after.",
        "when": "2026-12-14"
      },
      {
        "what": "The Tests Tab carried 6 tests for SettingValuesDeterministicTest, as the stage reports gave it, where the class runs 28: the 27 an earlier correction restored, and the case added after Quality Review 1. Restored: 28. Established from the test report of the whole build that followed the fixes, whose per-class counts sum to the 61 tests of the module on check that the as-built record gives; the board was embedded and checked after.",
        "when": "2026-12-14"
      },
      {
        "what": "Two As built statements no longer matched the final as-built record. The prose Row said the README's Testing gives five to seven minutes for the first nested-build run, where the documentation brought up before the Document commit gives four to seven minutes, in the README and in CONTRIBUTING.md's command table; and the tests Row said the module's integration tests ran in 57 seconds, a time of an earlier verification, where final-implementation.md's Verification gives 35 seconds, and up to 1 minute 19 seconds in other runs. Restored: four to seven minutes, and 35 seconds with that range. Established from the README's Testing, CONTRIBUTING.md's command table and final-implementation.md's Deviations (1) and Verification as the branch's final documents hold them; the board was embedded and checked after.",
        "when": "2026-12-14"
      }
    ]
  },
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html",
    "5": "../5-ci/dashboard.html",
    "6": "../6-base-plugin/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "jvm-library-plugin": "../../../dashboards/jvm-library-plugin/index.html",
      "base-plugin": "../../../dashboards/base-plugin/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html"
    }
  }
}
);
