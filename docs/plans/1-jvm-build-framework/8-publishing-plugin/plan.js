/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 8,
  "slug": "8-publishing-plugin",
  "folder": "docs/plans/1-jvm-build-framework/8-publishing-plugin",
  "kind": "issue",
  "title": "The publishing plugin: publication and API documentation",
  "issueTitle": "The publishing plugin: publication and API documentation",
  "function": "Adds the module `build-publishing` and its plugin `io.github.spartanlaboratories.build.publishing`, which publishes a library module to Maven Central with its API documentation on the base plugin: it applies the base plugin, Dokka and the base plugin of `com.vanniktech.maven.publish`; publishes to Maven Central with every publication signed, a sources jar, the Dokka output as the javadoc jar and the POM from the settings, at Gradle's own group, name and version read lazily; detects the platform once every plugin is applied, so applying it before or after the JVM library plugin gives one result; sets Dokka's `failOnWarning`, `reportUndocumented`, the language version from the settings, the theme and the source links; attaches four blocks to `spartanBuild`, the repository, the POM, the API documentation and the checks, the last as a shell for the next unit; rejects any module but a Kotlin/JVM one with one clear error; and fails on a `build-base` of another framework version. Its tests settle three assumptions of the design: the detection in both orders, the blocks on `spartanBuild`, and Dokka 2.3.0 on Kotlin 2.5.0 sources. The published-output checks follow in #9, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-14T17:43:48Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-8-publishing-plugin",
  "baseline": {
    "ref": "main",
    "sha": "7e64a26901f97d883800f1724575483b3c1603d1",
    "date": "2026-12-14"
  },
  "asBuilt": {
    "sha": "007976ccfb86a6c3effb5449ce22853572623de4",
    "merge": "007976ccfb86a6c3effb5449ce22853572623de4",
    "pr": 41,
    "date": "2026-12-15",
    "at": "2026-12-15T12:30:53Z",
    "commits": [
      {
        "sha": "54a4ed3",
        "at": "2026-12-14T18:45:20Z",
        "step": "research"
      },
      {
        "sha": "5a60bfc",
        "at": "2026-12-14T19:01:17Z",
        "step": "research"
      },
      {
        "sha": "05e7643",
        "at": "2026-12-14T19:11:14Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "7e64a26",
        "merge": "007976c",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 108,
        "add": 62995,
        "del": 6560,
        "byKind": {
          "code": {
            "files": 16,
            "add": 1011,
            "del": 6
          },
          "tests": {
            "files": 56,
            "add": 3482,
            "del": 180
          },
          "dump": {
            "files": 1,
            "add": 43,
            "del": 0
          },
          "build": {
            "files": 4,
            "add": 119,
            "del": 1
          },
          "documents": {
            "files": 15,
            "add": 14801,
            "del": 21
          },
          "boards": {
            "files": 16,
            "add": 43539,
            "del": 6352
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 28,
          "add": 58197,
          "del": 6354,
          "kinds": {
            "documents": 14660,
            "boards": 49891
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 24,
              "add": 58094,
              "del": 6264,
              "kinds": {
                "documents": 14660,
                "boards": 49698
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 21,
                  "add": 55259,
                  "del": 5781,
                  "kinds": {
                    "documents": 14660,
                    "boards": 46380
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/",
                      "files": 11,
                      "add": 38030,
                      "del": 0,
                      "kinds": {
                        "documents": 14608,
                        "boards": 23422
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/",
                      "files": 3,
                      "add": 4162,
                      "del": 1261,
                      "kinds": {
                        "boards": 5423
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/research/",
                      "files": 2,
                      "add": 10,
                      "del": 0,
                      "kinds": {
                        "documents": 10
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
              "add": 103,
              "del": 90,
              "kinds": {
                "boards": 193
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 44,
          "add": 4261,
          "del": 0,
          "kinds": {
            "code": 914,
            "tests": 3188,
            "dump": 43,
            "build": 116
          },
          "system": "publishing-plugin",
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 42,
              "add": 4102,
              "del": 0,
              "kinds": {
                "code": 914,
                "tests": 3188
              },
              "system": "publishing-plugin",
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 30,
                  "add": 3188,
                  "del": 0,
                  "kinds": {
                    "tests": 3188
                  },
                  "system": "publishing-plugin",
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 30,
                      "add": 3188,
                      "del": 0,
                      "kinds": {
                        "tests": 3188
                      },
                      "system": "publishing-plugin"
                    }
                  ]
                },
                {
                  "path": "build-publishing/src/main/",
                  "files": 12,
                  "add": 914,
                  "del": 0,
                  "kinds": {
                    "code": 914
                  },
                  "system": "publishing-plugin",
                  "children": [
                    {
                      "path": "build-publishing/src/main/kotlin/",
                      "files": 12,
                      "add": 914,
                      "del": 0,
                      "kinds": {
                        "code": 914
                      },
                      "system": "publishing-plugin"
                    }
                  ]
                }
              ]
            },
            {
              "path": "build-publishing/api/",
              "files": 1,
              "add": 43,
              "del": 0,
              "kinds": {
                "dump": 43
              },
              "system": "publishing-plugin"
            }
          ]
        },
        {
          "path": "test-harness/",
          "files": 7,
          "add": 217,
          "del": 29,
          "kinds": {
            "code": 81,
            "tests": 165
          },
          "system": "test-harness",
          "children": [
            {
              "path": "test-harness/src/",
              "files": 7,
              "add": 217,
              "del": 29,
              "kinds": {
                "code": 81,
                "tests": 165
              },
              "system": "test-harness",
              "children": [
                {
                  "path": "test-harness/src/test/",
                  "files": 5,
                  "add": 136,
                  "del": 29,
                  "kinds": {
                    "tests": 165
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/test/kotlin/",
                      "files": 5,
                      "add": 136,
                      "del": 29,
                      "kinds": {
                        "tests": 165
                      },
                      "system": "test-harness"
                    }
                  ]
                },
                {
                  "path": "test-harness/src/main/",
                  "files": 2,
                  "add": 81,
                  "del": 0,
                  "kinds": {
                    "code": 81
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/main/kotlin/",
                      "files": 2,
                      "add": 81,
                      "del": 0,
                      "kinds": {
                        "code": 81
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
          "path": "build-base/",
          "files": 13,
          "add": 135,
          "del": 67,
          "kinds": {
            "code": 22,
            "tests": 180
          },
          "system": "base-plugin",
          "children": [
            {
              "path": "build-base/src/",
              "files": 13,
              "add": 135,
              "del": 67,
              "kinds": {
                "code": 22,
                "tests": 180
              },
              "system": "base-plugin",
              "children": [
                {
                  "path": "build-base/src/test/",
                  "files": 11,
                  "add": 119,
                  "del": 61,
                  "kinds": {
                    "tests": 180
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/test/kotlin/",
                      "files": 11,
                      "add": 119,
                      "del": 61,
                      "kinds": {
                        "tests": 180
                      },
                      "system": "base-plugin"
                    }
                  ]
                },
                {
                  "path": "build-base/src/main/",
                  "files": 2,
                  "add": 16,
                  "del": 6,
                  "kinds": {
                    "code": 22
                  },
                  "system": "base-plugin",
                  "children": [
                    {
                      "path": "build-base/src/main/kotlin/",
                      "files": 2,
                      "add": 16,
                      "del": 6,
                      "kinds": {
                        "code": 22
                      },
                      "system": "base-plugin"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "build-jvm-library/",
          "files": 9,
          "add": 34,
          "del": 88,
          "kinds": {
            "tests": 122
          },
          "system": "jvm-library-plugin",
          "children": [
            {
              "path": "build-jvm-library/src/",
              "files": 9,
              "add": 34,
              "del": 88,
              "kinds": {
                "tests": 122
              },
              "system": "jvm-library-plugin",
              "children": [
                {
                  "path": "build-jvm-library/src/test/",
                  "files": 9,
                  "add": 34,
                  "del": 88,
                  "kinds": {
                    "tests": 122
                  },
                  "system": "jvm-library-plugin",
                  "children": [
                    {
                      "path": "build-jvm-library/src/test/kotlin/",
                      "files": 9,
                      "add": 34,
                      "del": 88,
                      "kinds": {
                        "tests": 122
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
          "path": "build-logic/",
          "files": 1,
          "add": 5,
          "del": 2,
          "kinds": {
            "tests": 7
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 1,
              "add": 5,
              "del": 2,
              "kinds": {
                "tests": 7
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 1,
                  "add": 5,
                  "del": 2,
                  "kinds": {
                    "tests": 7
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 1,
                      "add": 5,
                      "del": 2,
                      "kinds": {
                        "tests": 7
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
          "path": "gradle/",
          "files": 1,
          "add": 1,
          "del": 1,
          "kinds": {
            "build": 2
          },
          "system": "version-catalog"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/dashboard.html",
          "add": 11559,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/plan.md",
          "add": 7538,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/plan.js",
          "add": 5933,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/plan.json",
          "add": 5930,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 4339,
          "del": 1506,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 4339,
          "del": 1506,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 4339,
          "del": 1506,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/superseded/plan-2026-12-14.md",
          "add": 5392,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/dashboard.html",
          "add": 1388,
          "del": 421,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.js",
          "add": 1387,
          "del": 420,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/7-jvm-library-plugin/plan.json",
          "add": 1387,
          "del": 420,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 945,
          "del": 161,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 945,
          "del": 161,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 945,
          "del": 161,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/consequences.md",
          "add": 458,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
          "add": 335,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt",
          "add": 318,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PomComponentTest.kt",
          "add": 313,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/research/dokka-release.md",
          "add": 264,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/research/pom-entries.md",
          "add": 255,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
          "add": 246,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt",
          "add": 246,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/research/README.md",
          "add": 238,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/final-implementation.md",
          "add": 233,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/8-publishing-plugin/research/source-link-address.md",
          "add": 230,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt",
          "add": 168,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt",
          "add": 146,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ApiDocsIntegrationTest.kt",
          "add": 141,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 69,
          "del": 61,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 110,
          "del": 8,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/build.gradle.kts",
          "add": 116,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/MissingSettingIntegrationTest.kt",
          "add": 110,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
          "add": 107,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UploadWithoutReleaseDeterministicTest.kt",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/GitHubRepositoryDeterministicTest.kt",
          "add": 103,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt",
          "add": 99,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/RepositoryFilesComponentTest.kt",
          "add": 99,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt",
          "add": 98,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
          "add": 96,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SigningIntegrationTest.kt",
          "add": 93,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/InMemoryLibraries.kt",
          "add": 92,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/FrameworkVersionIntegrationTest.kt",
          "add": 87,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
          "add": 85,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt",
          "add": 84,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "publishing-plugin"
        },
        {
          "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/InMemoryProjectsComponentTest.kt",
          "add": 63,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "base-plugin"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
          "add": 56,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "publishing-plugin"
        }
      ],
      "rest": {
        "files": 58,
        "add": 952,
        "del": 229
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
      "slug": "repository-build",
      "name": "Repository build",
      "slot": 1,
      "top": "Repository build",
      "status": "built",
      "board": "docs/dashboards/repository-build/index.html"
    },
    {
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 2,
      "top": "Version catalog",
      "status": "built",
      "board": "docs/dashboards/version-catalog/index.html"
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
      "slug": "jvm-library-plugin",
      "name": "JVM library plugin",
      "slot": 4,
      "top": "JVM library plugin",
      "status": "built",
      "board": "docs/dashboards/jvm-library-plugin/index.html"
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
    "since": "2026-12-15T12:44:10Z",
    "updated": "2026-12-15T12:44:10Z",
    "detail": "Landed in PR #41.",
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
        "text": "What do a library's API pages show in the footer when the library sets none?",
        "options": [
          "Dokka's own line, with the year of the build",
          "The footer is a required setting",
          "A line derived from the POM's organization and inception year"
        ],
        "answer": "The footer is a required setting, with no default.",
        "asked": "2026-12-14T18:38:57Z",
        "answered": "2026-12-14T18:41:53Z"
      },
      {
        "text": "Which Kotlin language and API version does Dokka analyse a library with?",
        "options": [
          "The version Kotlin compiles the library at, from Kotlin's own options",
          "Kotlin's own options, and the spartanBuild setting where they name none",
          "The spartanBuild setting alone, as the design says"
        ],
        "answer": "The version Kotlin compiles the library at, read from Kotlin's own options.",
        "asked": "2026-12-14T18:38:57Z",
        "answered": "2026-12-14T18:41:53Z"
      }
    ],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 9,
      "since": "2026-12-15T07:26:33Z"
    },
    "stages": [
      {
        "id": "helpers",
        "name": "Shared test helpers",
        "state": "done",
        "rows": [
          "publishing-plugin-tests"
        ],
        "brief": "The in-memory project and the readers of the repository's files are in test-harness, and no plugin module keeps a copy.",
        "kind": "work",
        "steps": [
          {
            "id": "harness",
            "name": "Write the two files and their tests",
            "state": "done",
            "finished": "2026-12-14T21:12:29Z"
          },
          {
            "id": "landed-tests",
            "name": "Point the landed modules' tests at them and remove the copies",
            "state": "done",
            "finished": "2026-12-14T21:12:58Z"
          }
        ],
        "ref": "plan.md#stage-helpers",
        "started": "2026-12-14T21:10:45Z",
        "finished": "2026-12-14T21:13:13Z",
        "report": "The in-memory project and the readers of the repository's files are in test-harness, and build-base and build-jvm-library use them and keep no copy. The check of the three modules passes: 239 tests in test-harness, 55 in build-base and 68 in build-jvm-library."
      },
      {
        "id": "plugin",
        "name": "The publishing plugin",
        "state": "done",
        "rows": [
          "module-wiring",
          "version-check",
          "settings-blocks",
          "publication",
          "platform-detection",
          "pom",
          "api-docs",
          "unsupported-modules",
          "publishing-plugin-tests"
        ],
        "brief": "A Kotlin/JVM library is published with its POM and its API reference from the settings, and any other module is refused.",
        "kind": "work",
        "steps": [
          {
            "id": "root-files",
            "name": "Add the module to the settings and the API reference, and move the catalog to Dokka 2.3.1",
            "state": "done",
            "finished": "2026-12-14T21:13:36Z"
          },
          {
            "id": "script",
            "name": "Write the module's build script",
            "state": "done",
            "finished": "2026-12-14T21:14:15Z"
          },
          {
            "id": "version",
            "name": "Write the version check",
            "state": "done",
            "finished": "2026-12-14T21:14:24Z"
          },
          {
            "id": "settings",
            "name": "Write the settings of the four blocks",
            "state": "done",
            "finished": "2026-12-14T21:14:29Z"
          },
          {
            "id": "publication",
            "name": "Write the publication and its POM",
            "state": "done",
            "finished": "2026-12-14T21:14:35Z"
          },
          {
            "id": "api-docs",
            "name": "Write Dokka's conventions, the Kotlin versions and the source links",
            "state": "done",
            "finished": "2026-12-14T21:14:40Z"
          },
          {
            "id": "refusals",
            "name": "Write the check of the module's kind",
            "state": "done",
            "finished": "2026-12-14T21:14:46Z"
          },
          {
            "id": "plugin",
            "name": "Write the plugin class",
            "state": "done",
            "finished": "2026-12-14T21:15:01Z"
          },
          {
            "id": "dump",
            "name": "Write the API dump",
            "state": "done",
            "finished": "2026-12-14T21:15:12Z"
          },
          {
            "id": "tests",
            "name": "Write the support, gating, component and deterministic tests and the test of two framework versions",
            "state": "done",
            "finished": "2026-12-14T21:15:57Z"
          }
        ],
        "ref": "plan.md#stage-plugin",
        "started": "2026-12-14T21:13:13Z",
        "finished": "2026-12-14T21:15:57Z",
        "report": "The module build-publishing is in the build with its plugin, its settings and its API dump, and the catalog carries Dokka 2.3.1. The check of the module passes with 69 tests (gating 7, component 32, deterministic 30), the 119 tests of build-logic pass, and the integration test of two framework versions passes."
      },
      {
        "id": "nested-builds",
        "name": "Builds of sample libraries",
        "state": "done",
        "rows": [
          "publishing-plugin-tests"
        ],
        "brief": "What a library publishes, signs and documents is checked in the files a real build writes.",
        "kind": "work",
        "steps": [
          {
            "id": "publication",
            "name": "Write the tests of the published files and their signatures",
            "state": "done",
            "finished": "2026-12-14T21:17:00Z"
          },
          {
            "id": "api-docs",
            "name": "Write the tests of the API reference",
            "state": "done",
            "finished": "2026-12-14T21:17:37Z"
          },
          {
            "id": "settings",
            "name": "Write the tests of the missing values and of the blocks in a script",
            "state": "done",
            "finished": "2026-12-14T21:18:07Z"
          },
          {
            "id": "features",
            "name": "Write the test with isolated projects and the configuration cache",
            "state": "done",
            "finished": "2026-12-14T21:19:16Z"
          }
        ],
        "ref": "plan.md#stage-nested-builds",
        "started": "2026-12-14T21:15:57Z",
        "finished": "2026-12-14T21:19:16Z",
        "report": "The integration set of build-publishing passes with its 14 tests in 1 minute: the published files and their signatures, the API reference, the missing settings, the blocks in a script, and isolated projects with the configuration cache. The tests sign with a throwaway key alone and publish to folders of their own."
      },
      {
        "id": "prose",
        "name": "Prose",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, CONTRIBUTING, the CHANGELOG and the KDoc of the settings' root say what the unit adds.",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "Write the README's part",
            "state": "done",
            "finished": "2026-12-14T21:19:31Z"
          },
          {
            "id": "contributing",
            "name": "Write CONTRIBUTING's part",
            "state": "done",
            "finished": "2026-12-14T21:19:37Z"
          },
          {
            "id": "changelog",
            "name": "Write the CHANGELOG entry",
            "state": "done",
            "finished": "2026-12-14T21:19:42Z"
          },
          {
            "id": "kdoc",
            "name": "Say in the KDoc of the settings' root that a block of another plugin can hold a required setting",
            "state": "done",
            "finished": "2026-12-14T21:19:57Z"
          }
        ],
        "ref": "plan.md#stage-prose",
        "started": "2026-12-14T21:19:16Z",
        "finished": "2026-12-14T21:19:58Z",
        "report": "The README has the section on the publishing plugin, CONTRIBUTING and the CHANGELOG have their parts, and the KDoc of the settings' root says that a block of another plugin can hold a required setting. build-base compiles, its API dump is unchanged, and the links of the prose resolve."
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
            "finished": "2026-12-14T21:20:45Z"
          },
          {
            "id": "nested-builds",
            "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
            "state": "done",
            "finished": "2026-12-14T21:26:31Z"
          },
          {
            "id": "api-reference",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages",
            "state": "done",
            "finished": "2026-12-14T21:27:22Z"
          },
          {
            "id": "record",
            "name": "Record the outcomes",
            "state": "done",
            "finished": "2026-12-14T21:27:34Z"
          }
        ],
        "ref": "plan.md#stage-verification",
        "started": "2026-12-14T21:19:58Z",
        "finished": "2026-12-14T21:27:34Z",
        "report": "Everything passes on Windows. The whole build ran its 68 tasks in 33 seconds with 550 tests. The nested builds of every module ran from an empty TestKit home in 5 minutes 12 seconds with 115 tests. The API reference was built in 33 seconds without a documentation warning: it has pages for build-base and build-publishing, and none holds 1.0.0-SNAPSHOT. Linux and the hosted runner's time are for the pull request's first run.",
        "result": "passed"
      },
      {
        "id": "library-scripts",
        "name": "A library's own scripts",
        "state": "done",
        "rows": [
          "module-wiring",
          "publication",
          "pom",
          "api-docs",
          "settings-blocks",
          "publishing-plugin-tests",
          "prose"
        ],
        "brief": "A library's own convention plugin compiles the settings, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate counts, a source link is in ASCII, and what a script sets itself has its tests.",
        "steps": [
          {
            "id": "module",
            "name": "Make build-base an api dependency, and change the publication, the steps after the script and the source links",
            "state": "done",
            "finished": "2026-12-14T22:49:25Z"
          },
          {
            "id": "tests",
            "name": "Extend the gating, deterministic and component tests",
            "state": "done",
            "finished": "2026-12-14T22:49:46Z"
          },
          {
            "id": "prose",
            "name": "Say in the README and in CONTRIBUTING what a script and a convention can do",
            "state": "done",
            "finished": "2026-12-14T22:49:53Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-14T22:57:43Z"
          }
        ],
        "ref": "plan.md#stage-library-scripts",
        "started": "2026-12-14T22:47:49Z",
        "finished": "2026-12-14T22:57:43Z",
        "report": "build-base is an api dependency of build-publishing, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate of the script counts, and a source link is in ASCII. The public API is unchanged. The whole build passes with 568 tests, 87 of them in build-publishing, the nested builds of every module pass with 117 tests in 5 minutes 10 seconds, and the API reference has no documentation warning."
      },
      {
        "id": "source-address",
        "name": "The address of a source link",
        "state": "done",
        "rows": [
          "api-docs",
          "publishing-plugin-tests",
          "prose"
        ],
        "brief": "A source link leads to its file also where a folder's name has an accent as a character of its own, and the README says which JDK Gradle has to run on for the API reference.",
        "steps": [
          {
            "id": "module",
            "name": "Escape the letters outside ASCII without composing them",
            "state": "done",
            "finished": "2026-12-14T23:53:14Z"
          },
          {
            "id": "tests",
            "name": "Add the two cases of a file's address",
            "state": "done",
            "finished": "2026-12-14T23:53:29Z"
          },
          {
            "id": "prose",
            "name": "Say in the README which JDK Gradle has to run on",
            "state": "done",
            "finished": "2026-12-14T23:53:47Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-14T23:56:05Z"
          }
        ],
        "ref": "plan.md#stage-source-address",
        "started": "2026-12-14T23:52:52Z",
        "finished": "2026-12-14T23:56:22Z",
        "report": "A source link keeps the characters of its file's path: a letter outside ASCII is escaped as it stands, so an accent written as a character of its own stays one, and the README says that the API reference needs Gradle on a JDK that has the Java API the library uses. The public API is unchanged. The module's check passes with 92 tests, the API reference's nested builds pass, the whole build passes with 573 tests, and the API reference has no documentation warning."
      },
      {
        "id": "outside-sources",
        "name": "A module outside the settings directory, and a gating check",
        "state": "done",
        "rows": [
          "api-docs",
          "publishing-plugin-tests"
        ],
        "brief": "A module whose sources are outside the settings directory has no source link, and the plugin fails nothing for it there; the gating set evaluates a library with the plugin.",
        "steps": [
          {
            "id": "module",
            "name": "Give no source link to a module outside the settings directory",
            "state": "done",
            "finished": "2026-12-15T01:10:25Z"
          },
          {
            "id": "tests",
            "name": "Add the component, deterministic and gating tests",
            "state": "done",
            "finished": "2026-12-15T01:10:30Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T01:21:31Z"
          }
        ],
        "ref": "plan.md#stage-outside-sources",
        "started": "2026-12-15T01:08:31Z",
        "finished": "2026-12-15T01:21:36Z",
        "report": "A module whose sources are outside the settings directory has no source link and the plugin fails nothing for it, and the gating set evaluates a library with the plugin and finds each of its parts. The public API is unchanged. The module's check passes with 104 tests, the whole build with 585, the nested builds of every module with 119 in 6 minutes 47 seconds, and the API reference has no documentation warning."
      },
      {
        "id": "upload-and-address",
        "name": "An upload that does not release, and the repository's address",
        "state": "done",
        "rows": [
          "publication",
          "pom",
          "publishing-plugin-tests",
          "prose"
        ],
        "brief": "No Gradle property makes an upload to Maven Central a release, a release waits until Central has validated the upload, and an address whose owner starts with a hyphen or whose repository is named . or .. is refused.",
        "steps": [
          {
            "id": "module",
            "name": "Give publishToMavenCentral both of its arguments, and refuse an owner that starts with a hyphen and a repository named . or ..",
            "state": "done",
            "finished": "2026-12-15T02:27:42Z"
          },
          {
            "id": "tests",
            "name": "Add the component test of the two Gradle properties and the addresses of the deterministic test",
            "state": "done",
            "finished": "2026-12-15T02:28:37Z"
          },
          {
            "id": "prose",
            "name": "Say in the README that an upload does not release",
            "state": "done",
            "finished": "2026-12-15T02:28:48Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T02:33:05Z"
          }
        ],
        "ref": "plan.md#stage-upload-and-address",
        "started": "2026-12-15T02:26:53Z",
        "finished": "2026-12-15T02:33:10Z",
        "report": "An upload to Maven Central does not release the library whatever Gradle property is set, a release waits until Central has validated it, and the README says both. An address whose owner starts with a hyphen or whose repository is . or .. is refused, while an owner that ends in a hyphen or holds two and a repository such as .github are taken. The public API is unchanged. The module's check passes with 113 tests, its nested builds with 18, the whole build with 594, and the API reference has no documentation warning."
      },
      {
        "id": "shared-deployment",
        "name": "One upload for the build, and the in-memory project's gating check",
        "state": "done",
        "rows": [
          "publication",
          "publishing-plugin-tests",
          "prose"
        ],
        "brief": "A build that could release a library with another module's release fails before any task runs, with isolated projects an upload without its release fails beside another project, the harness's in-memory project has a gating check, and the README says to leave out the Maven publish plugin's own id.",
        "steps": [
          {
            "id": "module",
            "name": "Refuse an upload that another module's release would release, and with isolated projects one beside another project",
            "state": "done",
            "finished": "2026-12-15T04:09:45Z"
          },
          {
            "id": "tests",
            "name": "Add the integration test of the refusal and the gating check of the in-memory project",
            "state": "done",
            "finished": "2026-12-15T04:13:29Z"
          },
          {
            "id": "prose",
            "name": "Say in the README and the CHANGELOG when a build fails, and that a library leaves out the Maven publish plugin's own id",
            "state": "done",
            "finished": "2026-12-15T04:13:45Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T04:15:48Z"
          }
        ],
        "ref": "plan.md#stage-shared-deployment",
        "started": "2026-12-15T04:08:34Z",
        "finished": "2026-12-15T04:15:52Z",
        "report": "A build that uploads the library at a release version without its own release, while another module's release would release the build's one deployment, fails before any task runs and names both modules; with isolated projects an upload without its release fails in any build of more than one project, a snapshot is never refused, and a module with the Maven publish plugin's own stays unguarded. The gating set of build-base checks the in-memory project, and the README says how upload and release go together and not to apply com.vanniktech.maven.publish as well. The checks of three modules pass, the module's nested builds pass with 24 tests in dry runs that upload nothing, the whole build passes with 595 tests, and the API reference has no documentation warning."
      },
      {
        "id": "upload-version",
        "name": "The upload's own version",
        "state": "done",
        "rows": [
          "publication",
          "publishing-plugin-tests"
        ],
        "brief": "A module whose upload is at a release version fails beside another module's release also where its publication is at a snapshot version, and the refusal of a library in the root project with isolated projects has its test.",
        "steps": [
          {
            "id": "module",
            "name": "Read the version the upload task is given, in place of the publication's",
            "state": "done",
            "finished": "2026-12-15T05:09:56Z"
          },
          {
            "id": "tests",
            "name": "Add the dry runs of a library in the root project with a library below it",
            "state": "done",
            "finished": "2026-12-15T05:13:40Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T05:15:14Z"
          }
        ],
        "ref": "plan.md#stage-upload-version",
        "started": "2026-12-15T05:09:08Z",
        "finished": "2026-12-15T05:15:19Z",
        "report": "The guard on the build's one upload reads the version of the upload task's input, the one by which the Maven publish plugin leaves a snapshot out, and counts an upload without it as a release version, so a library whose publication is at a snapshot version and whose upload is not is refused beside another module's release; with isolated projects a root library with a child project is refused too. The module's check passes with 113 tests, its nested builds with 26 in dry runs that upload nothing, the whole build with 595, and the API reference has no documentation warning."
      },
      {
        "id": "upload-version-tests",
        "name": "The tests of the upload's version",
        "state": "done",
        "rows": [
          "publication",
          "publishing-plugin-tests"
        ],
        "brief": "The test of a publication at a snapshot version asserts its premise, and an upload with no version fails beside a release, under test.",
        "steps": [
          {
            "id": "tests",
            "name": "Print the versions of the libraries below the root, and add the dry run of an upload with no version",
            "state": "done",
            "finished": "2026-12-15T06:04:18Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T06:04:54Z"
          }
        ],
        "ref": "plan.md#stage-upload-version-tests",
        "started": "2026-12-15T06:01:57Z",
        "finished": "2026-12-15T06:04:58Z",
        "report": "The test of a publication at a snapshot version with an upload at a release version first asserts that premise from the versions each library prints, and a new test shows an upload with no version refused beside a release, also where its project is at a snapshot version. The module's check passes with 113 tests, its nested builds with 27 in dry runs that upload nothing, and the whole build with 595."
      },
      {
        "id": "upload-repository",
        "name": "The upload's repository",
        "state": "done",
        "rows": [
          "publication",
          "publishing-plugin-tests"
        ],
        "brief": "A module whose repository was chosen at a release version fails beside another module's release also where its version is a snapshot when the check runs, the check's decision has deterministic and gating tests, and the refusals below the root are shown to name no other library.",
        "steps": [
          {
            "id": "module",
            "name": "Read the address of the upload's repository, and decide in a function of the values read",
            "state": "done",
            "finished": "2026-12-15T07:07:13Z"
          },
          {
            "id": "tests",
            "name": "Add the deterministic and gating tests, and the dry run of a version changed after the repository is chosen",
            "state": "done",
            "finished": "2026-12-15T07:09:43Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T07:10:51Z"
          }
        ],
        "ref": "plan.md#stage-upload-repository",
        "started": "2026-12-15T07:06:39Z",
        "finished": "2026-12-15T07:10:56Z",
        "report": "An upload without its release stays out of the build's deployment only where its version is a snapshot and its repository is not a directory on this machine, a missing repository counting as a directory; the decision is checkUploadWithoutRelease, with a deterministic table and a gating case, and a dry run shows a version made a snapshot in afterEvaluate and a release again in whenReady refused, each refusal below the root naming no other library. The module's check passes with 127 tests, its nested builds with 28 in dry runs that upload nothing, the whole build with 609, and the API reference has no documentation warning."
      },
      {
        "id": "lazy-refusal",
        "name": "The refusal creates no task",
        "state": "done",
        "rows": [
          "publication",
          "module-wiring",
          "publishing-plugin-tests"
        ],
        "brief": "A build that does not upload to Maven Central creates neither task of the upload, and an upload without its release does not create the release's task.",
        "steps": [
          {
            "id": "module",
            "name": "Look the two tasks up by name and find them in the task graph by path",
            "state": "done",
            "finished": "2026-12-15T07:52:01Z"
          },
          {
            "id": "tests",
            "name": "Print when the tasks are created, assert it in the build that publishes to a directory and in the upload of one library, and find both tasks by name in an evaluated library",
            "state": "done",
            "finished": "2026-12-15T07:54:24Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T07:55:45Z"
          }
        ],
        "ref": "plan.md#stage-lazy-refusal",
        "started": "2026-12-15T07:51:32Z",
        "finished": "2026-12-15T07:55:49Z",
        "report": "The check of an upload looks the module's two tasks for it up by name and finds them in the task graph by path, so a build that does not run either task does not create it; a build that publishes to a directory creates neither, and an upload without its release does not create the release's task. The module's check passes with 127 tests, its nested builds with 30, the dry runs uploading nothing, the whole build with 609, and the API reference has no documentation warning."
      },
      {
        "id": "customize-receiver",
        "name": "The receiver of customize",
        "state": "done",
        "rows": [
          "settings-blocks",
          "publishing-plugin-tests"
        ],
        "brief": "Inside `customize` a script reaches Gradle's model of the POM and none of the settings: a block or a setting of `pom` there does not compile, and Gradle's own blocks open as before.",
        "steps": [
          {
            "id": "module",
            "name": "Mark the type argument of customize, and let the marker of build-base mark a type",
            "state": "done",
            "finished": "2026-12-15T08:46:36Z"
          },
          {
            "id": "tests",
            "name": "Open Gradle's own blocks in customize, and add the settings' blocks in customize to the misplaced ones",
            "state": "done",
            "finished": "2026-12-15T08:49:11Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T08:50:14Z"
          }
        ],
        "ref": "plan.md#stage-customize-receiver",
        "started": "2026-12-15T08:46:03Z",
        "finished": "2026-12-15T08:50:18Z",
        "report": "customize takes an Action of a MavenPom marked with the build's DSL marker, so inside it a script reaches Gradle's model of the POM and none of the settings: license and developer do not compile there, and Gradle's licenses and developers add to the POM. The marker of build-base also targets types, and neither API dump changes. The module's check passes with 128 tests, its nested builds with 30, the whole build with 610, and the API reference has no documentation warning."
      },
      {
        "id": "exact-tests",
        "name": "Exact tests",
        "state": "done",
        "rows": [
          "publishing-plugin-tests"
        ],
        "brief": "A gating test fails where the type argument of `customize` loses its marker, the component test asserts the two names that the check of an upload looks up, and a catalog's key is read as it is written.",
        "steps": [
          {
            "id": "module",
            "name": "Make the names of the upload's two tasks internal",
            "state": "done",
            "finished": "2026-12-15T09:48:20Z"
          },
          {
            "id": "harness",
            "name": "Read a catalog's key as it is written, and test a key that holds a dot",
            "state": "done",
            "finished": "2026-12-15T09:48:24Z"
          },
          {
            "id": "tests",
            "name": "Read the marker of customize's type argument in a gating test, and assert the two names in the component test",
            "state": "done",
            "finished": "2026-12-15T09:51:41Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcomes",
            "state": "done",
            "finished": "2026-12-15T09:52:03Z"
          }
        ],
        "ref": "plan.md#stage-exact-tests",
        "started": "2026-12-15T09:46:37Z",
        "finished": "2026-12-15T09:52:06Z",
        "report": "A gating test reads the type argument of customize, Gradle's MavenPom, with the Kotlin reflection that Gradle's API brings, and fails without the build's DSL marker on it. The names of the upload's two tasks are internal constants, which a component test asserts against the Maven publish plugin's tasks, and the test helpers read a catalog's key as it is written, one with a dot included. The module's check passes with 129 tests, test-harness's with 240, its nested builds with 30, and the whole build with 612."
      }
    ],
    "remediation": {
      "pass": 13,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "The refusal of a publication named maven checked before a commit",
          "state": "done",
          "finished": "2026-12-15T10:32:21Z",
          "report": "The gating set also refuses a publication named maven that the script makes, so it checks six refusals, each with a fragment of its message; the version test calls the version check directly. Each test fails where its refusal does nothing. The module's check passes with 135 tests, gating 16, and the whole build with 618."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-15T12:44:10Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-14T17:43:48Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-14T17:43:48Z",
          "ended": "2026-12-14T18:38:57Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-14T17:43:48Z"
          },
          "detail": "The module build-publishing: the publication, signing, the jars, the POM, the API documentation and the settings blocks, without the published-output checks.",
          "interview": [
            {
              "text": "What do a library's API pages show in the footer when the library sets none?",
              "options": [
                "Dokka's own line, with the year of the build",
                "The footer is a required setting",
                "A line derived from the POM's organization and inception year"
              ],
              "answer": "The footer is a required setting, with no default.",
              "asked": "2026-12-14T18:38:57Z",
              "answered": "2026-12-14T18:41:53Z"
            },
            {
              "text": "Which Kotlin language and API version does Dokka analyse a library with?",
              "options": [
                "The version Kotlin compiles the library at, from Kotlin's own options",
                "Kotlin's own options, and the spartanBuild setting where they name none",
                "The spartanBuild setting alone, as the design says"
              ],
              "answer": "The version Kotlin compiles the library at, read from Kotlin's own options.",
              "asked": "2026-12-14T18:38:57Z",
              "answered": "2026-12-14T18:41:53Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-14T18:41:53Z",
          "ended": "2026-12-14T18:42:30Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-14T18:41:53Z"
          },
          "detail": "The footer is a required setting with no default. The API reference is analysed with the Kotlin version the library compiles at, read from Kotlin's own options.",
          "interview": [
            {
              "text": "What do a library's API pages show in the footer when the library sets none?",
              "options": [
                "Dokka's own line, with the year of the build",
                "The footer is a required setting",
                "A line derived from the POM's organization and inception year"
              ],
              "answer": "The footer is a required setting, with no default.",
              "asked": "2026-12-14T18:38:57Z",
              "answered": "2026-12-14T18:41:53Z"
            },
            {
              "text": "Which Kotlin language and API version does Dokka analyse a library with?",
              "options": [
                "The version Kotlin compiles the library at, from Kotlin's own options",
                "Kotlin's own options, and the spartanBuild setting where they name none",
                "The spartanBuild setting alone, as the design says"
              ],
              "answer": "The version Kotlin compiles the library at, read from Kotlin's own options.",
              "asked": "2026-12-14T18:38:57Z",
              "answered": "2026-12-14T18:41:53Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-14T18:42:30Z",
          "ended": "2026-12-14T19:10:32Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-14T19:00:27Z"
          },
          "detail": "Research: verifying 3 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-14T18:42:30Z",
              "research": "2026-12-14T18:43:29Z",
              "verification": "2026-12-14T19:00:27Z",
              "complete": "2026-12-14T19:10:32Z"
            }
          },
          "questions": [
            {
              "question": "pom-entries",
              "rows": [
                "pom"
              ],
              "findings": "research/pom-entries.md",
              "state": "complete",
              "started": "2026-12-14T18:43:29Z",
              "returned": "2026-12-14T19:00:05Z"
            },
            {
              "question": "source-link-address",
              "rows": [
                "api-docs",
                "settings-blocks"
              ],
              "findings": "research/source-link-address.md",
              "state": "complete",
              "started": "2026-12-14T18:43:29Z",
              "returned": "2026-12-14T19:00:05Z"
            },
            {
              "question": "dokka-release",
              "rows": [
                "api-docs"
              ],
              "findings": "research/dokka-release.md",
              "state": "complete",
              "started": "2026-12-14T18:43:29Z",
              "returned": "2026-12-14T19:00:05Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-14T19:10:32Z",
          "ended": "2026-12-14T21:09:26Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-14T21:08:05Z"
          },
          "detail": "The consequences are recorded: what the unit publishes, what it changes in this repository, what each library's move meets, what the later units take from it, seven follow-ups and eleven known gaps.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-14T19:10:32Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-14T19:10:32Z",
                "finished": "2026-12-14T20:30:53Z",
                "report": "The unit's part of the design holds against the landed modules, and changes in four places: the footer is a required setting, Dokka reads at the Kotlin versions the library compiles at, from(…) adds to a default theme, and the catalog moves to Dokka 2.3.1, because 2.3.0 fails a library that inherits a private member whose type it does not see."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-14T20:30:53Z",
                "finished": "2026-12-14T20:49:41Z",
                "report": "The plan is drafted in full: the module with its four settings blocks, 83 tests in four sets, the two test helpers moved to the harness, the prose, and the notes for the earlier documents, in five stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-14T20:49:41Z",
                "finished": "2026-12-14T20:56:13Z",
                "report": "The plan holds: every file in it is the one that passed in the trial builds, each acceptance criterion names what meets it, and its seams match the landed modules as built. The check corrected wording alone, and nothing is left open.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-14T20:56:13Z",
                "finished": "2026-12-14T21:08:05Z",
                "report": "The consequences are recorded: what the unit publishes, what it changes in this repository, what each library's move meets, what the later units take from it, seven follow-ups and eleven known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-14T21:08:05Z",
                "finished": "2026-12-14T21:09:26Z",
                "report": "The plan and its consequences are complete, with no open decision."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-14T21:09:26Z",
          "ended": "2026-12-14T21:10:45Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-14T21:09:26Z"
          },
          "detail": "The plan and its consequences are complete, with no open decision.",
          "branch": "feat/issue-8-publishing-plugin"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-14T21:10:45Z",
          "ended": "2026-12-14T21:28:03Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-14T21:27:34Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "Everything passes on Windows. The whole build ran its 68 tasks in 33 seconds with 550 tests. The nested builds of every module ran from an empty TestKit home in 5 minutes 12 seconds with 115 tests. The API reference was built in 33 seconds without a documentation warning: it has pages for build-base and build-publishing, and none holds 1.0.0-SNAPSHOT. Linux and the hosted runner's time are for the pull request's first run.",
          "stages": [
            {
              "id": "helpers",
              "name": "Shared test helpers",
              "state": "done",
              "rows": [
                "publishing-plugin-tests"
              ],
              "brief": "The in-memory project and the readers of the repository's files are in test-harness, and no plugin module keeps a copy.",
              "kind": "work",
              "steps": [
                {
                  "id": "harness",
                  "name": "Write the two files and their tests",
                  "state": "done",
                  "finished": "2026-12-14T21:12:29Z"
                },
                {
                  "id": "landed-tests",
                  "name": "Point the landed modules' tests at them and remove the copies",
                  "state": "done",
                  "finished": "2026-12-14T21:12:58Z"
                }
              ],
              "ref": "plan.md#stage-helpers",
              "started": "2026-12-14T21:10:45Z",
              "finished": "2026-12-14T21:13:13Z",
              "report": "The in-memory project and the readers of the repository's files are in test-harness, and build-base and build-jvm-library use them and keep no copy. The check of the three modules passes: 239 tests in test-harness, 55 in build-base and 68 in build-jvm-library."
            },
            {
              "id": "plugin",
              "name": "The publishing plugin",
              "state": "done",
              "rows": [
                "module-wiring",
                "version-check",
                "settings-blocks",
                "publication",
                "platform-detection",
                "pom",
                "api-docs",
                "unsupported-modules",
                "publishing-plugin-tests"
              ],
              "brief": "A Kotlin/JVM library is published with its POM and its API reference from the settings, and any other module is refused.",
              "kind": "work",
              "steps": [
                {
                  "id": "root-files",
                  "name": "Add the module to the settings and the API reference, and move the catalog to Dokka 2.3.1",
                  "state": "done",
                  "finished": "2026-12-14T21:13:36Z"
                },
                {
                  "id": "script",
                  "name": "Write the module's build script",
                  "state": "done",
                  "finished": "2026-12-14T21:14:15Z"
                },
                {
                  "id": "version",
                  "name": "Write the version check",
                  "state": "done",
                  "finished": "2026-12-14T21:14:24Z"
                },
                {
                  "id": "settings",
                  "name": "Write the settings of the four blocks",
                  "state": "done",
                  "finished": "2026-12-14T21:14:29Z"
                },
                {
                  "id": "publication",
                  "name": "Write the publication and its POM",
                  "state": "done",
                  "finished": "2026-12-14T21:14:35Z"
                },
                {
                  "id": "api-docs",
                  "name": "Write Dokka's conventions, the Kotlin versions and the source links",
                  "state": "done",
                  "finished": "2026-12-14T21:14:40Z"
                },
                {
                  "id": "refusals",
                  "name": "Write the check of the module's kind",
                  "state": "done",
                  "finished": "2026-12-14T21:14:46Z"
                },
                {
                  "id": "plugin",
                  "name": "Write the plugin class",
                  "state": "done",
                  "finished": "2026-12-14T21:15:01Z"
                },
                {
                  "id": "dump",
                  "name": "Write the API dump",
                  "state": "done",
                  "finished": "2026-12-14T21:15:12Z"
                },
                {
                  "id": "tests",
                  "name": "Write the support, gating, component and deterministic tests and the test of two framework versions",
                  "state": "done",
                  "finished": "2026-12-14T21:15:57Z"
                }
              ],
              "ref": "plan.md#stage-plugin",
              "started": "2026-12-14T21:13:13Z",
              "finished": "2026-12-14T21:15:57Z",
              "report": "The module build-publishing is in the build with its plugin, its settings and its API dump, and the catalog carries Dokka 2.3.1. The check of the module passes with 69 tests (gating 7, component 32, deterministic 30), the 119 tests of build-logic pass, and the integration test of two framework versions passes."
            },
            {
              "id": "nested-builds",
              "name": "Builds of sample libraries",
              "state": "done",
              "rows": [
                "publishing-plugin-tests"
              ],
              "brief": "What a library publishes, signs and documents is checked in the files a real build writes.",
              "kind": "work",
              "steps": [
                {
                  "id": "publication",
                  "name": "Write the tests of the published files and their signatures",
                  "state": "done",
                  "finished": "2026-12-14T21:17:00Z"
                },
                {
                  "id": "api-docs",
                  "name": "Write the tests of the API reference",
                  "state": "done",
                  "finished": "2026-12-14T21:17:37Z"
                },
                {
                  "id": "settings",
                  "name": "Write the tests of the missing values and of the blocks in a script",
                  "state": "done",
                  "finished": "2026-12-14T21:18:07Z"
                },
                {
                  "id": "features",
                  "name": "Write the test with isolated projects and the configuration cache",
                  "state": "done",
                  "finished": "2026-12-14T21:19:16Z"
                }
              ],
              "ref": "plan.md#stage-nested-builds",
              "started": "2026-12-14T21:15:57Z",
              "finished": "2026-12-14T21:19:16Z",
              "report": "The integration set of build-publishing passes with its 14 tests in 1 minute: the published files and their signatures, the API reference, the missing settings, the blocks in a script, and isolated projects with the configuration cache. The tests sign with a throwaway key alone and publish to folders of their own."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, CONTRIBUTING, the CHANGELOG and the KDoc of the settings' root say what the unit adds.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-14T21:19:31Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING's part",
                  "state": "done",
                  "finished": "2026-12-14T21:19:37Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-14T21:19:42Z"
                },
                {
                  "id": "kdoc",
                  "name": "Say in the KDoc of the settings' root that a block of another plugin can hold a required setting",
                  "state": "done",
                  "finished": "2026-12-14T21:19:57Z"
                }
              ],
              "ref": "plan.md#stage-prose",
              "started": "2026-12-14T21:19:16Z",
              "finished": "2026-12-14T21:19:58Z",
              "report": "The README has the section on the publishing plugin, CONTRIBUTING and the CHANGELOG have their parts, and the KDoc of the settings' root says that a block of another plugin can hold a required setting. build-base compiles, its API dump is unchanged, and the links of the prose resolve."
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
                  "finished": "2026-12-14T21:20:45Z"
                },
                {
                  "id": "nested-builds",
                  "name": "Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue",
                  "state": "done",
                  "finished": "2026-12-14T21:26:31Z"
                },
                {
                  "id": "api-reference",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml and search its pages",
                  "state": "done",
                  "finished": "2026-12-14T21:27:22Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes",
                  "state": "done",
                  "finished": "2026-12-14T21:27:34Z"
                }
              ],
              "ref": "plan.md#stage-verification",
              "started": "2026-12-14T21:19:58Z",
              "finished": "2026-12-14T21:27:34Z",
              "report": "Everything passes on Windows. The whole build ran its 68 tasks in 33 seconds with 550 tests. The nested builds of every module ran from an empty TestKit home in 5 minutes 12 seconds with 115 tests. The API reference was built in 33 seconds without a documentation warning: it has pages for build-base and build-publishing, and none holds 1.0.0-SNAPSHOT. Linux and the hosted runner's time are for the pull request's first run.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-14T21:28:03Z",
          "ended": "2026-12-14T21:47:25Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-14T21:28:03Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T21:47:25Z",
              "findings": {
                "documentation": 0,
                "test": 13,
                "code": 3
              },
              "severity": {
                "minor": 2,
                "other": 14
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 16 findings, 13 on the tests and 3 on the code, 2 of them minor. They touch six Rows: the module and its build, the publication to Maven Central, the POM from the settings, the API documentation, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Among the code findings, `build-base` is published in runtime scope, so a library's own convention plugin cannot compile the settings blocks; and a publication a script declares itself collides with the plugin's. On the tests, several values a script sets itself have no test. The test check ran 19 test classes, and all 83 tests passed (7 gating, 32 component, 14 integration, 30 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-14T22:58:15Z",
          "ended": "2026-12-14T23:22:04Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-14T22:58:15Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T23:22:04Z",
              "findings": {
                "documentation": 0,
                "test": 6,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 6
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 8 findings, 6 on the tests and 2 on the code, 2 of them minor. They touch five Rows: the API documentation, the publication to Maven Central, the POM from the settings, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Dokka reads Java's classes from the JDK that runs Gradle, so a library that uses a newer Java type compiles and then fails `check`, with nothing saying why; and a source link to a name in decomposed Unicode form gets another name's address. On the tests, six regressions would still pass them, most of them about when a value is set. The test check ran 19 test classes, and all 103 tests passed (7 gating, 49 component, 16 integration, 31 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 3."
            }
          ]
        },
        {
          "since": "2026-12-14T23:56:55Z",
          "ended": "2026-12-15T00:17:26Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-14T23:56:55Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T00:17:26Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 6
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 6 findings, 5 on the tests and 1 on the code, none of them minor. They touch three Rows: the API documentation, the POM from the settings, and the publishing plugin's tests. A source link's address is taken relative to the settings directory, so a module whose folder lies outside it makes the source link fail its configuration, or point to a wrong address. Among the test findings, no nested build shows a missing or invalid repository address, and the message of a required setting has no test of its own. The test check ran 19 test classes, and all 108 tests passed (7 gating, 52 component, 16 integration, 33 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T01:22:09Z",
          "ended": "2026-12-15T01:42:00Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T01:22:09Z",
            "note": "Quality Review 4: running"
          },
          "detail": "Quality Review 4 running.",
          "qa": [
            {
              "pass": 4,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T01:42:00Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 4 findings, 3 on the tests and 1 on the code, none of them minor. They touch three Rows: the publication to Maven Central, the API documentation, and the publishing plugin's tests. An upload to Maven Central still reads the Maven publish plugin's Gradle property for an automatic release, so a property left in a library's settings would release it. Two cases of what a script sets itself have no test, and a repository address of '.' or '..' is accepted. The test check ran 22 test classes, and all 122 tests passed (8 gating, 54 component, 18 integration, 42 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T02:33:38Z",
          "ended": "2026-12-15T02:53:12Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T02:33:38Z",
            "note": "Quality Review 5: running"
          },
          "detail": "Quality Review 5 running.",
          "qa": [
            {
              "pass": 5,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T02:53:12Z",
              "findings": {
                "documentation": 0,
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch three Rows: the publication to Maven Central, the publishing plugin's tests, and the README and the CHANGELOG. The Maven publish plugin uploads one deployment for the whole build, so another module that releases automatically releases this plugin's modules with it, and the claim that no Gradle property makes an upload a release holds for one module only. The shared in-memory project helper has no gating check, and the first real upload has no exploratory step. The test check ran 22 test classes, and all 131 tests passed (8 gating, 57 component, 18 integration, 48 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T04:16:27Z",
          "ended": "2026-12-15T04:37:16Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T04:16:27Z",
            "note": "Quality Review 6: running"
          },
          "detail": "Quality Review 6 running.",
          "qa": [
            {
              "pass": 6,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T04:37:16Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 1 finding, on the tests, not minor. It touches two Rows: the publication to Maven Central and the publishing plugin's tests. The code holds; two paths of the check that refuses an upload beside another module's release have no integration test: a root library with child projects under isolated projects, and which version decides that an upload is a snapshot. The test check ran 5 test classes, and all 65 tests passed (14 gating, 14 component, 6 integration, 31 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T05:15:41Z",
          "ended": "2026-12-15T05:36:47Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T05:15:41Z",
            "note": "Quality Review 7: running"
          },
          "detail": "Quality Review 7 running.",
          "qa": [
            {
              "pass": 7,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T05:36:47Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 2 findings, both on the tests, none of them minor. They touch one Row: the publishing plugin's tests. The code holds; the integration test of a publication at a snapshot version does not check that the two versions it rests on really differ, and an upload without the version input has no test. The test check ran 1 test class, and all 8 tests passed (8 integration). The plan is re-passed for the points it could change, and the fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T06:05:16Z",
          "ended": "2026-12-15T06:30:19Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T06:05:16Z",
            "note": "Quality Review 8: running"
          },
          "detail": "Quality Review 8 running.",
          "qa": [
            {
              "pass": 8,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T06:30:19Z",
              "findings": {
                "documentation": 0,
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch two Rows: the publication to Maven Central and the publishing plugin's tests. The Maven publish plugin chooses an upload's repository in its own `afterEvaluate`, before the script's, so a script that moves its version to a snapshot after that, and back to a release once the task graph is ready, gets a library's files into another module's release past the check. On the tests, the check's decision has no test that runs before a commit, and the refusal tests do not show that only the named module is refused. The test check ran 4 test classes, and all 16 tests passed (1 gating, 3 component, 12 integration). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T07:11:22Z",
          "ended": "2026-12-15T07:26:33Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T07:11:22Z",
            "note": "Quality Review 9: running"
          },
          "detail": "Quality Review 9 running.",
          "qa": [
            {
              "pass": 9,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T07:26:33Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 1 finding, on the code, not minor. It touches one Row: the publication to Maven Central. The tests hold; the check that refuses an upload beside another module's release creates the Maven publish plugin's upload task in every build, also in one that will not run it, so it is to look the tasks up in the task graph by path first. The test check ran 3 test classes, and all 24 tests passed (1 gating, 10 integration, 13 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T07:56:17Z",
          "ended": "2026-12-15T08:15:01Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T07:56:17Z",
            "note": "Quality Review 10: running"
          },
          "detail": "Quality Review 10 running.",
          "qa": [
            {
              "pass": 10,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T08:15:01Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot"
            }
          ]
        },
        {
          "since": "2026-12-15T08:50:42Z",
          "ended": "2026-12-15T09:07:36Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T08:50:42Z",
            "note": "Quality Review 11: running"
          },
          "detail": "Quality Review 11 running.",
          "qa": [
            {
              "pass": 11,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T09:07:36Z",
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
              "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch one Row: the publishing plugin's tests. The code holds, and the settings' marker on the receiver of `customize` holds in Gradle's script compiler and in plain Kotlin; only the integration tests notice the marker's loss, so a gating test is to check it, and the component test of the upload's task names is to assert the names the plugin looks the tasks up by. The test check ran 2 test classes, and all 17 tests passed (15 component, 2 integration). The fixes are made, then Quality Review 12."
            }
          ]
        },
        {
          "since": "2026-12-15T09:52:33Z",
          "ended": "2026-12-15T10:09:49Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T09:52:33Z",
            "note": "Quality Review 12: running"
          },
          "detail": "Quality Review 12 running.",
          "qa": [
            {
              "pass": 12,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T10:09:49Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "Changes requested on 1 finding, on the tests, not minor. It touches one Row: the publishing plugin's tests. The code holds and every test passes; but the gating tests reach each part of the plugin on its passing path alone, so a gating test is to check that a library of another kind, or one without a required setting, is refused. The test check ran 3 test classes, and all 22 tests passed (1 gating, 21 component). The fix is made, then Quality Review 13."
            }
          ]
        },
        {
          "since": "2026-12-15T10:14:52Z",
          "ended": "2026-12-15T10:30:37Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-15T10:14:52Z",
            "note": "Quality Review 13: running"
          },
          "detail": "Quality Review 13 running.",
          "qa": [
            {
              "pass": 13,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T10:30:37Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "Changes requested on 1 finding, on the code, minor. It touches one Row: the publishing plugin's tests. The test sets are compliant and every test passes; but the gating tests of the refusals leave out the refusal of a publication named `maven` that a script makes itself, so a gating test is to check it as well. The test check ran 1 test class, and all 5 tests passed (5 gating). The fix is made on the spot, and the Document step follows with no additional review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-14T21:47:25Z",
          "ended": "2026-12-14T22:58:15Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-14T22:57:43Z",
            "note": "library-scripts"
          },
          "detail": "build-base is an api dependency of build-publishing, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate of the script counts, and a source link is in ASCII. The public API is unchanged. The whole build passes with 568 tests, 87 of them in build-publishing, the nested builds of every module pass with 117 tests in 5 minutes 10 seconds, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Tests of what a script sets itself",
                "state": "done",
                "finished": "2026-12-14T22:47:49Z",
                "report": "The plan is revised: build-base becomes an api dependency, a script's own publication named maven is refused with a clear message, a setting given in an afterEvaluate counts, and a source link is in ASCII. The tests that did not depend on the revision are added and pass."
              },
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-14T22:47:49Z",
                "report": "The plan is revised: build-base becomes an api dependency, a script's own publication named maven is refused with a clear message, a setting given in an afterEvaluate counts, and a source link is in ASCII. The tests that did not depend on the revision are added and pass."
              },
              {
                "name": "A library's own scripts",
                "state": "done",
                "started": "2026-12-14T22:47:49Z",
                "finished": "2026-12-14T22:57:43Z",
                "report": "build-base is an api dependency of build-publishing, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate of the script counts, and a source link is in ASCII. The public API is unchanged. The whole build passes with 568 tests, 87 of them in build-publishing, the nested builds of every module pass with 117 tests in 5 minutes 10 seconds, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T21:47:25Z",
              "findings": {
                "documentation": 0,
                "test": 13,
                "code": 3
              },
              "severity": {
                "minor": 2,
                "other": 14
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 16 findings, 13 on the tests and 3 on the code, 2 of them minor. They touch six Rows: the module and its build, the publication to Maven Central, the POM from the settings, the API documentation, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Among the code findings, `build-base` is published in runtime scope, so a library's own convention plugin cannot compile the settings blocks; and a publication a script declares itself collides with the plugin's. On the tests, several values a script sets itself have no test. The test check ran 19 test classes, and all 83 tests passed (7 gating, 32 component, 14 integration, 30 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-14T23:22:04Z",
          "ended": "2026-12-14T23:56:55Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-14T23:56:22Z",
            "note": "source-address"
          },
          "detail": "A source link keeps the characters of its file's path: a letter outside ASCII is escaped as it stands, so an accent written as a character of its own stays one, and the README says that the API reference needs Gradle on a JDK that has the Java API the library uses. The public API is unchanged. The module's check passes with 92 tests, the API reference's nested builds pass, the whole build passes with 573 tests, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Tests of when a value is set",
                "state": "done",
                "finished": "2026-12-14T23:52:52Z",
                "report": "The plan is revised: a source link keeps the characters of the file's path, without composing an accent with its letter, and the README says that Dokka reads Java's own classes from the JDK that runs Gradle. The tests of when a value is set and who wins are added and pass."
              },
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-14T23:52:52Z",
                "report": "The plan is revised: a source link keeps the characters of the file's path, without composing an accent with its letter, and the README says that Dokka reads Java's own classes from the JDK that runs Gradle. The tests of when a value is set and who wins are added and pass."
              },
              {
                "name": "The address of a source link",
                "state": "done",
                "started": "2026-12-14T23:52:52Z",
                "finished": "2026-12-14T23:56:22Z",
                "report": "A source link keeps the characters of its file's path: a letter outside ASCII is escaped as it stands, so an accent written as a character of its own stays one, and the README says that the API reference needs Gradle on a JDK that has the Java API the library uses. The public API is unchanged. The module's check passes with 92 tests, the API reference's nested builds pass, the whole build passes with 573 tests, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-14",
              "at": "2026-12-14T23:22:04Z",
              "findings": {
                "documentation": 0,
                "test": 6,
                "code": 2
              },
              "severity": {
                "minor": 2,
                "other": 6
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 8 findings, 6 on the tests and 2 on the code, 2 of them minor. They touch five Rows: the API documentation, the publication to Maven Central, the POM from the settings, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Dokka reads Java's classes from the JDK that runs Gradle, so a library that uses a newer Java type compiles and then fails `check`, with nothing saying why; and a source link to a name in decomposed Unicode form gets another name's address. On the tests, six regressions would still pass them, most of them about when a value is set. The test check ran 19 test classes, and all 103 tests passed (7 gating, 49 component, 16 integration, 31 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 3."
            }
          ]
        },
        {
          "since": "2026-12-15T00:17:26Z",
          "ended": "2026-12-15T01:22:09Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T01:21:36Z",
            "note": "outside-sources"
          },
          "detail": "A module whose sources are outside the settings directory has no source link and the plugin fails nothing for it, and the gating set evaluates a library with the plugin and finds each of its parts. The public API is unchanged. The module's check passes with 104 tests, the whole build with 585, the nested builds of every module with 119 in 6 minutes 47 seconds, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 3,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Tests of a missing or invalid address",
                "state": "done",
                "finished": "2026-12-15T01:08:31Z",
                "report": "The plan is revised: a module whose sources are outside the settings directory gets no source link, and the gating set evaluates a library with the plugin. The tests of a missing or invalid repository address in a real build, of a late organization address and of a required setting's message are added and pass."
              },
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T01:08:31Z",
                "report": "The plan is revised: a module whose sources are outside the settings directory gets no source link, and the gating set evaluates a library with the plugin. The tests of a missing or invalid repository address in a real build, of a late organization address and of a required setting's message are added and pass."
              },
              {
                "name": "A module outside the settings directory, and a gating check",
                "state": "done",
                "started": "2026-12-15T01:08:31Z",
                "finished": "2026-12-15T01:21:36Z",
                "report": "A module whose sources are outside the settings directory has no source link and the plugin fails nothing for it, and the gating set evaluates a library with the plugin and finds each of its parts. The public API is unchanged. The module's check passes with 104 tests, the whole build with 585, the nested builds of every module with 119 in 6 minutes 47 seconds, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T00:17:26Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 6
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 6 findings, 5 on the tests and 1 on the code, none of them minor. They touch three Rows: the API documentation, the POM from the settings, and the publishing plugin's tests. A source link's address is taken relative to the settings directory, so a module whose folder lies outside it makes the source link fail its configuration, or point to a wrong address. Among the test findings, no nested build shows a missing or invalid repository address, and the message of a required setting has no test of its own. The test check ran 19 test classes, and all 108 tests passed (7 gating, 52 component, 16 integration, 33 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T01:42:00Z",
          "ended": "2026-12-15T02:33:38Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T02:33:10Z",
            "note": "upload-and-address"
          },
          "detail": "An upload to Maven Central does not release the library whatever Gradle property is set, a release waits until Central has validated it, and the README says both. An address whose owner starts with a hyphen or whose repository is . or .. is refused, while an owner that ends in a hyphen or holds two and a repository such as .github are taken. The public API is unchanged. The module's check passes with 113 tests, its nested builds with 18, the whole build with 594, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 4,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Tests of what a script sets on the theme and the sources jar",
                "state": "done",
                "finished": "2026-12-15T02:26:53Z",
                "report": "The plan is revised: an upload to Maven Central does not release whatever Gradle property is set, a release waits for Central's validation, and an address whose owner starts with a hyphen or whose repository is named '.' or '..' is refused. The tests of the theme beside a script's own files and of a sources jar the script asks Java for are added and pass."
              },
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T02:26:53Z",
                "report": "The plan is revised: an upload to Maven Central does not release whatever Gradle property is set, a release waits for Central's validation, and an address whose owner starts with a hyphen or whose repository is named '.' or '..' is refused. The tests of the theme beside a script's own files and of a sources jar the script asks Java for are added and pass."
              },
              {
                "name": "An upload that does not release, and the repository's address",
                "state": "done",
                "started": "2026-12-15T02:26:53Z",
                "finished": "2026-12-15T02:33:10Z",
                "report": "An upload to Maven Central does not release the library whatever Gradle property is set, a release waits until Central has validated it, and the README says both. An address whose owner starts with a hyphen or whose repository is . or .. is refused, while an owner that ends in a hyphen or holds two and a repository such as .github are taken. The public API is unchanged. The module's check passes with 113 tests, its nested builds with 18, the whole build with 594, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 4,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T01:42:00Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 4 findings, 3 on the tests and 1 on the code, none of them minor. They touch three Rows: the publication to Maven Central, the API documentation, and the publishing plugin's tests. An upload to Maven Central still reads the Maven publish plugin's Gradle property for an automatic release, so a property left in a library's settings would release it. Two cases of what a script sets itself have no test, and a repository address of '.' or '..' is accepted. The test check ran 22 test classes, and all 122 tests passed (8 gating, 54 component, 18 integration, 42 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T02:53:12Z",
          "ended": "2026-12-15T04:16:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T04:15:52Z",
            "note": "shared-deployment"
          },
          "detail": "A build that uploads the library at a release version without its own release, while another module's release would release the build's one deployment, fails before any task runs and names both modules; with isolated projects an upload without its release fails in any build of more than one project, a snapshot is never refused, and a module with the Maven publish plugin's own stays unguarded. The gating set of build-base checks the in-memory project, and the README says how upload and release go together and not to apply com.vanniktech.maven.publish as well. The checks of three modules pass, the module's nested builds pass with 24 tests in dry runs that upload nothing, the whole build passes with 595 tests, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 5,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T04:08:34Z",
                "report": "The plan is revised: a build that would release the library with another module's release now fails before any task runs, the harness's in-memory project gets a gating check, and the README says to leave out the Maven publish plugin's own id."
              },
              {
                "name": "One upload for the build, and the in-memory project's gating check",
                "state": "done",
                "started": "2026-12-15T04:08:34Z",
                "finished": "2026-12-15T04:15:52Z",
                "report": "A build that uploads the library at a release version without its own release, while another module's release would release the build's one deployment, fails before any task runs and names both modules; with isolated projects an upload without its release fails in any build of more than one project, a snapshot is never refused, and a module with the Maven publish plugin's own stays unguarded. The gating set of build-base checks the in-memory project, and the README says how upload and release go together and not to apply com.vanniktech.maven.publish as well. The checks of three modules pass, the module's nested builds pass with 24 tests in dry runs that upload nothing, the whole build passes with 595 tests, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 5,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T02:53:12Z",
              "findings": {
                "documentation": 0,
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch three Rows: the publication to Maven Central, the publishing plugin's tests, and the README and the CHANGELOG. The Maven publish plugin uploads one deployment for the whole build, so another module that releases automatically releases this plugin's modules with it, and the claim that no Gradle property makes an upload a release holds for one module only. The shared in-memory project helper has no gating check, and the first real upload has no exploratory step. The test check ran 22 test classes, and all 131 tests passed (8 gating, 57 component, 18 integration, 48 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T04:37:16Z",
          "ended": "2026-12-15T05:15:41Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T05:15:19Z",
            "note": "upload-version"
          },
          "detail": "The guard on the build's one upload reads the version of the upload task's input, the one by which the Maven publish plugin leaves a snapshot out, and counts an upload without it as a release version, so a library whose publication is at a snapshot version and whose upload is not is refused beside another module's release; with isolated projects a root library with a child project is refused too. The module's check passes with 113 tests, its nested builds with 26 in dry runs that upload nothing, the whole build with 595, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 6,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T05:09:08Z",
                "report": "The plan is revised: the check of an upload beside another module's release reads the version the upload is given, which decides whether a module is part of the deployment, in place of the publication's version; two dry runs are added for it and for a library in the root project with isolated projects."
              },
              {
                "name": "The upload's own version",
                "state": "done",
                "started": "2026-12-15T05:09:08Z",
                "finished": "2026-12-15T05:15:19Z",
                "report": "The guard on the build's one upload reads the version of the upload task's input, the one by which the Maven publish plugin leaves a snapshot out, and counts an upload without it as a release version, so a library whose publication is at a snapshot version and whose upload is not is refused beside another module's release; with isolated projects a root library with a child project is refused too. The module's check passes with 113 tests, its nested builds with 26 in dry runs that upload nothing, the whole build with 595, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 6,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T04:37:16Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 1 finding, on the tests, not minor. It touches two Rows: the publication to Maven Central and the publishing plugin's tests. The code holds; two paths of the check that refuses an upload beside another module's release have no integration test: a root library with child projects under isolated projects, and which version decides that an upload is a snapshot. The test check ran 5 test classes, and all 65 tests passed (14 gating, 14 component, 6 integration, 31 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T05:36:47Z",
          "ended": "2026-12-15T06:05:16Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T06:04:58Z",
            "note": "upload-version-tests"
          },
          "detail": "The test of a publication at a snapshot version with an upload at a release version first asserts that premise from the versions each library prints, and a new test shows an upload with no version refused beside a release, also where its project is at a snapshot version. The module's check passes with 113 tests, its nested builds with 27 in dry runs that upload nothing, and the whole build with 595.",
          "remediation": {
            "pass": 7,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T06:01:57Z",
                "report": "The plan is revised: the integration test of a publication at a snapshot version asserts the versions it rests on, and an upload with no version gets a dry run of its own; a script that changes its version once the task graph is ready is recorded as a risk."
              },
              {
                "name": "The tests of the upload's version",
                "state": "done",
                "started": "2026-12-15T06:01:57Z",
                "finished": "2026-12-15T06:04:58Z",
                "report": "The test of a publication at a snapshot version with an upload at a release version first asserts that premise from the versions each library prints, and a new test shows an upload with no version refused beside a release, also where its project is at a snapshot version. The module's check passes with 113 tests, its nested builds with 27 in dry runs that upload nothing, and the whole build with 595."
              }
            ]
          },
          "qa": [
            {
              "pass": 7,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T05:36:47Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 2 findings, both on the tests, none of them minor. They touch one Row: the publishing plugin's tests. The code holds; the integration test of a publication at a snapshot version does not check that the two versions it rests on really differ, and an upload without the version input has no test. The test check ran 1 test class, and all 8 tests passed (8 integration). The plan is re-passed for the points it could change, and the fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T06:30:19Z",
          "ended": "2026-12-15T07:11:22Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T07:10:56Z",
            "note": "upload-repository"
          },
          "detail": "An upload without its release stays out of the build's deployment only where its version is a snapshot and its repository is not a directory on this machine, a missing repository counting as a directory; the decision is checkUploadWithoutRelease, with a deterministic table and a gating case, and a dry run shows a version made a snapshot in afterEvaluate and a release again in whenReady refused, each refusal below the root naming no other library. The module's check passes with 127 tests, its nested builds with 28 in dry runs that upload nothing, the whole build with 609, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 8,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T07:06:39Z",
                "report": "The plan is revised: the check of an upload beside another module's release also reads the address of the upload's repository, which the Maven publish plugin chose before the script's own afterEvaluate actions, so a version changed after that choice no longer gets past it; the decision becomes a function with deterministic and gating tests, and each refusal below the root is shown to name no other library."
              },
              {
                "name": "The upload's repository",
                "state": "done",
                "started": "2026-12-15T07:06:39Z",
                "finished": "2026-12-15T07:10:56Z",
                "report": "An upload without its release stays out of the build's deployment only where its version is a snapshot and its repository is not a directory on this machine, a missing repository counting as a directory; the decision is checkUploadWithoutRelease, with a deterministic table and a gating case, and a dry run shows a version made a snapshot in afterEvaluate and a release again in whenReady refused, each refusal below the root naming no other library. The module's check passes with 127 tests, its nested builds with 28 in dry runs that upload nothing, the whole build with 609, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 8,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T06:30:19Z",
              "findings": {
                "documentation": 0,
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch two Rows: the publication to Maven Central and the publishing plugin's tests. The Maven publish plugin chooses an upload's repository in its own `afterEvaluate`, before the script's, so a script that moves its version to a snapshot after that, and back to a release once the task graph is ready, gets a library's files into another module's release past the check. On the tests, the check's decision has no test that runs before a commit, and the refusal tests do not show that only the named module is refused. The test check ran 4 test classes, and all 16 tests passed (1 gating, 3 component, 12 integration). The plan is re-passed for the points it could change, and the other fixes are made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T07:26:33Z",
          "ended": "2026-12-15T07:56:17Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T07:55:49Z",
            "note": "lazy-refusal"
          },
          "detail": "The check of an upload looks the module's two tasks for it up by name and finds them in the task graph by path, so a build that does not run either task does not create it; a build that publishes to a directory creates neither, and an upload without its release does not create the release's task. The module's check passes with 127 tests, its nested builds with 30, the dry runs uploading nothing, the whole build with 609, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 9,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T07:51:32Z",
                "report": "The plan is revised: the check of an upload beside a release looks the two tasks of the upload up by name and finds them in the task graph by path, so it creates neither in a build that does not run them, and two integration tests show it."
              },
              {
                "name": "The refusal creates no task",
                "state": "done",
                "started": "2026-12-15T07:51:32Z",
                "finished": "2026-12-15T07:55:49Z",
                "report": "The check of an upload looks the module's two tasks for it up by name and finds them in the task graph by path, so a build that does not run either task does not create it; a build that publishes to a directory creates neither, and an upload without its release does not create the release's task. The module's check passes with 127 tests, its nested builds with 30, the dry runs uploading nothing, the whole build with 609, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 9,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T07:26:33Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 1 finding, on the code, not minor. It touches one Row: the publication to Maven Central. The tests hold; the check that refuses an upload beside another module's release creates the Maven publish plugin's upload task in every build, also in one that will not run it, so it is to look the tasks up in the task graph by path first. The test check ran 3 test classes, and all 24 tests passed (1 gating, 10 integration, 13 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
            }
          ]
        },
        {
          "since": "2026-12-15T08:15:01Z",
          "ended": "2026-12-15T08:50:42Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T08:50:18Z",
            "note": "customize-receiver"
          },
          "detail": "customize takes an Action of a MavenPom marked with the build's DSL marker, so inside it a script reaches Gradle's model of the POM and none of the settings: license and developer do not compile there, and Gradle's licenses and developers add to the POM. The marker of build-base also targets types, and neither API dump changes. The module's check passes with 128 tests, its nested builds with 30, the whole build with 610, and the API reference has no documentation warning.",
          "remediation": {
            "pass": 10,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "The names of the upload's tasks pinned",
                "state": "done",
                "finished": "2026-12-15T08:17:07Z",
                "report": "A component test pins the names of the Maven publish plugin's two tasks that the check of an upload looks up. The module's check passes with 128 tests and the whole build with 610."
              },
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T08:46:03Z",
                "report": "The plan is revised: inside pom's customize block the settings' own license and developer blocks were still in reach and set the settings rather than the POM, so customize's type argument carries the settings' marker, which build-base lets mark a type, and the integration test of misplaced blocks covers both."
              },
              {
                "name": "The receiver of customize",
                "state": "done",
                "started": "2026-12-15T08:46:03Z",
                "finished": "2026-12-15T08:50:18Z",
                "report": "customize takes an Action of a MavenPom marked with the build's DSL marker, so inside it a script reaches Gradle's model of the POM and none of the settings: license and developer do not compile there, and Gradle's licenses and developers add to the POM. The marker of build-base also targets types, and neither API dump changes. The module's check passes with 128 tests, its nested builds with 30, the whole build with 610, and the API reference has no documentation warning."
              }
            ]
          },
          "qa": [
            {
              "pass": 10,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T08:15:01Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot"
            }
          ]
        },
        {
          "since": "2026-12-15T09:07:36Z",
          "ended": "2026-12-15T09:52:33Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T09:52:06Z",
            "note": "exact-tests"
          },
          "detail": "A gating test reads the type argument of customize, Gradle's MavenPom, with the Kotlin reflection that Gradle's API brings, and fails without the build's DSL marker on it. The names of the upload's two tasks are internal constants, which a component test asserts against the Maven publish plugin's tasks, and the test helpers read a catalog's key as it is written, one with a dot included. The module's check passes with 129 tests, test-harness's with 240, its nested builds with 30, and the whole build with 612.",
          "remediation": {
            "pass": 11,
            "route": "remediation",
            "steps": [
              {
                "name": "Plan revised",
                "state": "done",
                "finished": "2026-12-15T09:46:37Z",
                "report": "The plan is revised: the names of the upload's two tasks are internal and asserted by the component test, the harness reads a catalog key as it is written, and a gating test reads the marker of customize's type argument with the Kotlin reflection that Gradle's API already brings."
              },
              {
                "name": "Exact tests",
                "state": "done",
                "started": "2026-12-15T09:46:37Z",
                "finished": "2026-12-15T09:52:06Z",
                "report": "A gating test reads the type argument of customize, Gradle's MavenPom, with the Kotlin reflection that Gradle's API brings, and fails without the build's DSL marker on it. The names of the upload's two tasks are internal constants, which a component test asserts against the Maven publish plugin's tasks, and the test helpers read a catalog's key as it is written, one with a dot included. The module's check passes with 129 tests, test-harness's with 240, its nested builds with 30, and the whole build with 612."
              }
            ]
          },
          "qa": [
            {
              "pass": 11,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T09:07:36Z",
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
              "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch one Row: the publishing plugin's tests. The code holds, and the settings' marker on the receiver of `customize` holds in Gradle's script compiler and in plain Kotlin; only the integration tests notice the marker's loss, so a gating test is to check it, and the component test of the upload's task names is to assert the names the plugin looks the tasks up by. The test check ran 2 test classes, and all 17 tests passed (15 component, 2 integration). The fixes are made, then Quality Review 12."
            }
          ]
        },
        {
          "since": "2026-12-15T10:09:49Z",
          "ended": "2026-12-15T10:14:52Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T10:14:25Z",
            "note": "exact-tests"
          },
          "detail": "The gating set checks each of the plugin's refusals: a module of another kind, a missing required setting, an API reference without a footer, an address that is not a repository's page, and a build-base of another version, each with a fragment of its message. Each test fails where its refusal does nothing. The module's check passes with 134 tests, gating 15, and the whole build with 617.",
          "remediation": {
            "pass": 12,
            "route": "remediation",
            "steps": [
              {
                "name": "The refusals checked before a commit",
                "state": "done",
                "finished": "2026-12-15T10:14:25Z",
                "report": "The gating set checks each of the plugin's refusals: a module of another kind, a missing required setting, an API reference without a footer, an address that is not a repository's page, and a build-base of another version, each with a fragment of its message. Each test fails where its refusal does nothing. The module's check passes with 134 tests, gating 15, and the whole build with 617."
              }
            ]
          },
          "qa": [
            {
              "pass": 12,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T10:09:49Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "remediation",
              "note": "Changes requested on 1 finding, on the tests, not minor. It touches one Row: the publishing plugin's tests. The code holds and every test passes; but the gating tests reach each part of the plugin on its passing path alone, so a gating test is to check that a library of another kind, or one without a required setting, is refused. The test check ran 3 test classes, and all 22 tests passed (1 gating, 21 component). The fix is made, then Quality Review 13."
            }
          ]
        },
        {
          "since": "2026-12-15T10:30:37Z",
          "ended": "2026-12-15T10:32:45Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-15T10:32:21Z",
            "note": "exact-tests"
          },
          "detail": "The gating set also refuses a publication named maven that the script makes, so it checks six refusals, each with a fragment of its message; the version test calls the version check directly. Each test fails where its refusal does nothing. The module's check passes with 135 tests, gating 16, and the whole build with 618.",
          "remediation": {
            "pass": 13,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "The refusal of a publication named maven checked before a commit",
                "state": "done",
                "finished": "2026-12-15T10:32:21Z",
                "report": "The gating set also refuses a publication named maven that the script makes, so it checks six refusals, each with a fragment of its message; the version test calls the version check directly. Each test fails where its refusal does nothing. The module's check passes with 135 tests, gating 16, and the whole build with 618."
              }
            ]
          },
          "qa": [
            {
              "pass": 13,
              "verdict": "changes-requested",
              "date": "2026-12-15",
              "at": "2026-12-15T10:30:37Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "Changes requested on 1 finding, on the code, minor. It touches one Row: the publishing plugin's tests. The test sets are compliant and every test passes; but the gating tests of the refusals leave out the refusal of a publication named `maven` that a script makes itself, so a gating test is to check it as well. The test check ran 1 test class, and all 5 tests passed (5 gating). The fix is made on the spot, and the Document step follows with no additional review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-15T10:32:45Z",
          "ended": "2026-12-15T12:18:22Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-15T12:14:05Z",
            "note": "8 of 8 stages done"
          },
          "detail": "Document: 8 of 8 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-15T10:34:08Z",
                "finished": "2026-12-15T10:50:17Z",
                "report": "The review found gaps in the inline documentation, most in the publishing module's internal helpers and in line comments of test code; they are being applied."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-15T10:50:17Z",
                "finished": "2026-12-15T11:20:35Z",
                "report": "The inline documentation is reconciled with both reviews and the API reference renders with no warning; the plan documents are being reconciled with the build."
              },
              {
                "id": "dokka-check",
                "name": "API reference check",
                "state": "done",
                "finished": "2026-12-15T11:20:35Z",
                "report": "The inline documentation is reconciled with both reviews and the API reference renders with no warning; the plan documents are being reconciled with the build."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-15T11:20:35Z",
                "finished": "2026-12-15T12:04:32Z",
                "report": "The plan documents, README, CONTRIBUTING and CHANGELOG match the build; the state boards are being built."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-15T12:04:32Z",
                "report": "The plan documents, README, CONTRIBUTING and CHANGELOG match the build; the state boards are being built."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-15T12:04:32Z",
                "finished": "2026-12-15T12:11:42Z"
              },
              {
                "id": "prepare-landing",
                "name": "Commit and sync",
                "state": "done",
                "started": "2026-12-15T10:32:45Z",
                "finished": "2026-12-15T10:34:08Z",
                "report": "The change is committed at 0f1217c, with main unchanged since the branch was cut; its inline documentation and API reference are under review."
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-15T12:11:42Z",
                "finished": "2026-12-15T12:14:05Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-15T12:18:22Z",
          "ended": "2026-12-15T12:18:46Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-15T12:18:22Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        },
        {
          "since": "2026-12-15T12:28:03Z",
          "ended": "2026-12-15T12:30:44Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-15T12:28:03Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-15T12:18:46Z",
          "ended": "2026-12-15T12:28:03Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "merge",
            "at": "2026-12-15T12:18:46Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        },
        {
          "since": "2026-12-15T12:30:44Z",
          "ended": "2026-12-15T12:44:10Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-15T12:30:44Z",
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
        "date": "2026-12-14",
        "at": "2026-12-14T21:47:25Z",
        "findings": {
          "documentation": 0,
          "test": 13,
          "code": 3
        },
        "severity": {
          "minor": 2,
          "other": 14
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 16 findings, 13 on the tests and 3 on the code, 2 of them minor. They touch six Rows: the module and its build, the publication to Maven Central, the POM from the settings, the API documentation, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Among the code findings, `build-base` is published in runtime scope, so a library's own convention plugin cannot compile the settings blocks; and a publication a script declares itself collides with the plugin's. On the tests, several values a script sets itself have no test. The test check ran 19 test classes, and all 83 tests passed (7 gating, 32 component, 14 integration, 30 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-14",
        "at": "2026-12-14T23:22:04Z",
        "findings": {
          "documentation": 0,
          "test": 6,
          "code": 2
        },
        "severity": {
          "minor": 2,
          "other": 6
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 8 findings, 6 on the tests and 2 on the code, 2 of them minor. They touch five Rows: the API documentation, the publication to Maven Central, the POM from the settings, the four settings blocks on `spartanBuild`, and the publishing plugin's tests. Dokka reads Java's classes from the JDK that runs Gradle, so a library that uses a newer Java type compiles and then fails `check`, with nothing saying why; and a source link to a name in decomposed Unicode form gets another name's address. On the tests, six regressions would still pass them, most of them about when a value is set. The test check ran 19 test classes, and all 103 tests passed (7 gating, 49 component, 16 integration, 31 deterministic). The plan is re-passed for the points it could change, the other fixes are made beside it, then Quality Review 3."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T00:17:26Z",
        "findings": {
          "documentation": 0,
          "test": 5,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 6
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 6 findings, 5 on the tests and 1 on the code, none of them minor. They touch three Rows: the API documentation, the POM from the settings, and the publishing plugin's tests. A source link's address is taken relative to the settings directory, so a module whose folder lies outside it makes the source link fail its configuration, or point to a wrong address. Among the test findings, no nested build shows a missing or invalid repository address, and the message of a required setting has no test of its own. The test check ran 19 test classes, and all 108 tests passed (7 gating, 52 component, 16 integration, 33 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
      },
      {
        "pass": 4,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T01:42:00Z",
        "findings": {
          "documentation": 0,
          "test": 3,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 4 findings, 3 on the tests and 1 on the code, none of them minor. They touch three Rows: the publication to Maven Central, the API documentation, and the publishing plugin's tests. An upload to Maven Central still reads the Maven publish plugin's Gradle property for an automatic release, so a property left in a library's settings would release it. Two cases of what a script sets itself have no test, and a repository address of '.' or '..' is accepted. The test check ran 22 test classes, and all 122 tests passed (8 gating, 54 component, 18 integration, 42 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
      },
      {
        "pass": 5,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T02:53:12Z",
        "findings": {
          "documentation": 0,
          "test": 4,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch three Rows: the publication to Maven Central, the publishing plugin's tests, and the README and the CHANGELOG. The Maven publish plugin uploads one deployment for the whole build, so another module that releases automatically releases this plugin's modules with it, and the claim that no Gradle property makes an upload a release holds for one module only. The shared in-memory project helper has no gating check, and the first real upload has no exploratory step. The test check ran 22 test classes, and all 131 tests passed (8 gating, 57 component, 18 integration, 48 deterministic). The plan is re-passed for the points it could change, and the other fixes are made beside it."
      },
      {
        "pass": 6,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T04:37:16Z",
        "findings": {
          "documentation": 0,
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 1 finding, on the tests, not minor. It touches two Rows: the publication to Maven Central and the publishing plugin's tests. The code holds; two paths of the check that refuses an upload beside another module's release have no integration test: a root library with child projects under isolated projects, and which version decides that an upload is a snapshot. The test check ran 5 test classes, and all 65 tests passed (14 gating, 14 component, 6 integration, 31 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
      },
      {
        "pass": 7,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T05:36:47Z",
        "findings": {
          "documentation": 0,
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 2 findings, both on the tests, none of them minor. They touch one Row: the publishing plugin's tests. The code holds; the integration test of a publication at a snapshot version does not check that the two versions it rests on really differ, and an upload without the version input has no test. The test check ran 1 test class, and all 8 tests passed (8 integration). The plan is re-passed for the points it could change, and the fixes are made beside it."
      },
      {
        "pass": 8,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T06:30:19Z",
        "findings": {
          "documentation": 0,
          "test": 4,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 5 findings, 4 on the tests and 1 on the code, 1 of them minor. They touch two Rows: the publication to Maven Central and the publishing plugin's tests. The Maven publish plugin chooses an upload's repository in its own `afterEvaluate`, before the script's, so a script that moves its version to a snapshot after that, and back to a release once the task graph is ready, gets a library's files into another module's release past the check. On the tests, the check's decision has no test that runs before a commit, and the refusal tests do not show that only the named module is refused. The test check ran 4 test classes, and all 16 tests passed (1 gating, 3 component, 12 integration). The plan is re-passed for the points it could change, and the other fixes are made beside it."
      },
      {
        "pass": 9,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T07:26:33Z",
        "findings": {
          "documentation": 0,
          "test": 0,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 1 finding, on the code, not minor. It touches one Row: the publication to Maven Central. The tests hold; the check that refuses an upload beside another module's release creates the Maven publish plugin's upload task in every build, also in one that will not run it, so it is to look the tasks up in the task graph by path first. The test check ran 3 test classes, and all 24 tests passed (1 gating, 10 integration, 13 deterministic). The plan is re-passed for the point it could change, and the fix is made beside it."
      },
      {
        "pass": 10,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T08:15:01Z",
        "findings": {
          "documentation": 0,
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "route": "on-the-spot"
      },
      {
        "pass": 11,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T09:07:36Z",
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
        "note": "Changes requested on 2 findings, both on the tests, 1 of them minor. They touch one Row: the publishing plugin's tests. The code holds, and the settings' marker on the receiver of `customize` holds in Gradle's script compiler and in plain Kotlin; only the integration tests notice the marker's loss, so a gating test is to check it, and the component test of the upload's task names is to assert the names the plugin looks the tasks up by. The test check ran 2 test classes, and all 17 tests passed (15 component, 2 integration). The fixes are made, then Quality Review 12."
      },
      {
        "pass": 12,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T10:09:49Z",
        "findings": {
          "documentation": 0,
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "remediation",
        "note": "Changes requested on 1 finding, on the tests, not minor. It touches one Row: the publishing plugin's tests. The code holds and every test passes; but the gating tests reach each part of the plugin on its passing path alone, so a gating test is to check that a library of another kind, or one without a required setting, is refused. The test check ran 3 test classes, and all 22 tests passed (1 gating, 21 component). The fix is made, then Quality Review 13."
      },
      {
        "pass": 13,
        "verdict": "changes-requested",
        "date": "2026-12-15",
        "at": "2026-12-15T10:30:37Z",
        "findings": {
          "documentation": 0,
          "test": 0,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "Changes requested on 1 finding, on the code, minor. It touches one Row: the publishing plugin's tests. The test sets are compliant and every test passes; but the gating tests of the refusals leave out the refusal of a publication named `maven` that a script makes itself, so a gating test is to check it as well. The test check ran 1 test class, and all 5 tests passed (5 gating). The fix is made on the spot, and the Document step follows with no additional review."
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
        "since": "2026-12-14T18:38:57Z",
        "ended": "2026-12-14T18:41:53Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-15T10:34:08Z",
          "finished": "2026-12-15T10:50:17Z",
          "report": "The review found gaps in the inline documentation, most in the publishing module's internal helpers and in line comments of test code; they are being applied."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-15T10:50:17Z",
          "finished": "2026-12-15T11:20:35Z",
          "report": "The inline documentation is reconciled with both reviews and the API reference renders with no warning; the plan documents are being reconciled with the build."
        },
        {
          "id": "dokka-check",
          "name": "API reference check",
          "state": "done",
          "finished": "2026-12-15T11:20:35Z",
          "report": "The inline documentation is reconciled with both reviews and the API reference renders with no warning; the plan documents are being reconciled with the build."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-15T11:20:35Z",
          "finished": "2026-12-15T12:04:32Z",
          "report": "The plan documents, README, CONTRIBUTING and CHANGELOG match the build; the state boards are being built."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-15T12:04:32Z",
          "report": "The plan documents, README, CONTRIBUTING and CHANGELOG match the build; the state boards are being built."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-15T12:04:32Z",
          "finished": "2026-12-15T12:11:42Z"
        },
        {
          "id": "prepare-landing",
          "name": "Commit and sync",
          "state": "done",
          "started": "2026-12-15T10:32:45Z",
          "finished": "2026-12-15T10:34:08Z",
          "report": "The change is committed at 0f1217c, with main unchanged since the branch was cut; its inline documentation and API reference are under review."
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-15T12:11:42Z",
          "finished": "2026-12-15T12:14:05Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-14",
      "ref": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing",
      "note": "The parent's design of the publishing plugin and its research on the plugin's shape and the settings, checked against the code at the baseline: the build has no `build-publishing` module, `spartanBuild` holds the base settings alone, and the only publication convention in the repository is this build's own, which reads its coordinates once, follows the platform through two plugin reactions and hard-codes the POM, the theme and the source-link branch. The landed base and JVM library plugins hand this unit the version check's shape, the two parts of assumption A4 that hold, and a module with `java-library` and its component."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit sixth in the landing order, after the base plugin and beside the JVM library plugin, with the publishing plugin of its section 6.5, the one-version rule of its section 7.1, the alternatives its section 10 weighed, and the three assumptions it settles, A3, A4 and A8."
    },
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-14",
      "ref": "research/README.md#verification-results",
      "note": "The unit's own research on three values the design left to it, all 35 claims re-checked against their sources and holding: the POM's defaults (the SPDX name `Apache-2.0`, the `https` address, `repo`, and SCM addresses over `https` and `ssh`), source links to `HEAD` of the default branch, and Dokka 2.3.1, which carries the fix for issue 4620. Trial builds showed the two-module shape failing on 2.3.0 and passing on 2.3.1, and this repository building its API reference on 2.3.1 without a warning."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-14",
      "ref": "plan.md",
      "note": "A plan in five stages, the shared test helpers, the plugin, the builds of sample libraries, the prose and a verification, with no question open. Trial builds showed assumptions A3 and A4 of the design holding and A8 false on Dokka 2.3.0 in one case, so the catalog moves to Dokka 2.3.1 and `failOnWarning` stays on; the plan departs from the design in two places, the theme's file collections, where `from(…)` adds to the default, and the versions Dokka reads at, taken from the options of Kotlin's target. The pull request's first run settles whether the tests pass on Linux and how long the plugin-test job takes."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-15",
      "ref": "PR #41",
      "note": "merged as 007976c"
    }
  ],
  "trail": [
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Two answers: the default footer of a library's API pages, and the Kotlin version its API reference is analysed with.)"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Research started: `pom-entries`, `source-link-address`, `dokka-release`"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Research returned: `pom-entries`",
      "ref": "research/pom-entries.md"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Research returned: `source-link-address`",
      "ref": "research/source-link-address.md"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Research returned: `dokka-release`",
      "ref": "research/dokka-release.md"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Verification started: 3 findings"
    },
    {
      "date": "2026-12-14",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's part of the design holds against the landed modules, and changes in four places: the footer is a required setting, Dokka reads at the Kotlin versions the library compiles at, from(…) adds to a default theme, and the catalog moves to Dokka 2.3.1, because 2.3.0 fails a library that inherits a private member whose type it does not see."
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: the module with its four settings blocks, 83 tests in four sets, the two test helpers moved to the harness, the prose, and the notes for the earlier documents, in five stages."
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds: every file in it is the one that passed in the trial builds, each acceptance criterion names what meets it, and its seams match the landed modules as built. The check corrected wording alone, and nothing is left open."
    },
    {
      "date": "2026-12-14",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are recorded: what the unit publishes, what it changes in this repository, what each library's move meets, what the later units take from it, seven follow-ups and eleven known gaps."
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
      "label": "Branch `feat/issue-8-publishing-plugin` cut; implementation starts at helpers"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "helpers done; plugin current: The publishing plugin"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "plugin done; nested-builds current: Builds of sample libraries"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "nested-builds done; prose current: Prose"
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
      "label": "Quality Review 1: changes requested, 16 findings (2 minor, 14 other; 13 test, 3 code)"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Resolution: 2 stages done; A library's own scripts current"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Resolution: library-scripts"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 2: changes requested, 8 findings (2 minor, 6 other; 6 test, 2 code)"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Resolution of Quality Review 2: 2 stages done; The address of a source link current"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Resolution of Quality Review 2: source-address"
    },
    {
      "date": "2026-12-14",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 3: changes requested, 6 findings (6 other; 5 test, 1 code)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 3: 2 stages done; A module outside the settings directory, and a gating check current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 3: outside-sources"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 4: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 4: changes requested, 4 findings (4 other; 3 test, 1 code)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 4: 2 stages done; An upload that does not release, and the repository's address current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 4: upload-and-address"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 5: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 5: changes requested, 5 findings (1 minor, 4 other; 4 test, 1 code)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 5: 1 stage done; One upload for the build, and the in-memory project's gating check current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 5: shared-deployment"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 6: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 6: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 6: 1 stage done; The upload's own version current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 6: upload-version"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 7: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 7: changes requested, 2 findings (2 other; 2 test)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 7: 1 stage done; The tests of the upload's version current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 7: upload-version-tests"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 8: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 8: changes requested, 5 findings (1 minor, 4 other; 4 test, 1 code)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 8: 1 stage done; The upload's repository current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 8: upload-repository"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 9: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 9: changes requested, 1 finding (1 other; 1 code)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 9: 1 stage done; The refusal creates no task current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 9: lazy-refusal"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 10: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 10: changes requested, 1 finding (1 minor; 1 test)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Correction of Quality Review 10: lazy-refusal"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 10: 2 stages done; The receiver of customize current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Resolution of Quality Review 10: customize-receiver"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 11: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 11: changes requested, 2 findings (1 minor, 1 other; 2 test)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Correction of Quality Review 11: 1 stage done; Exact tests current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Correction of Quality Review 11: exact-tests"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 12: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 12: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Correction of Quality Review 12: exact-tests"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 13: running"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Quality Review 13: changes requested, 1 finding (1 minor; 1 code)"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Correction of Quality Review 13: exact-tests"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Document: Commit and sync current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-15",
      "column": "built",
      "label": "Landed in PR #41, merge 007976c",
      "ref": "PR #41"
    }
  ],
  "rows": [
    {
      "id": "publication",
      "group": "Code",
      "name": "The publication to Maven Central",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "No plugin of the framework publishes a library. Each library sets up Maven Central, signing, the jars and its coordinates in its own build logic, and this repository's own convention reads the coordinates once, when it is applied, so a version set later is not published.",
        "evidence": [
          "#1's `architecture.md:99-103` — KotlinBottools' `bottools.published-library` applies Dokka and `com.vanniktech.maven.publish`, sets the group and version from constants (`:23-24`), the coordinates (`:32`) and the platform with a Dokka javadoc jar (`:34`)",
          "#1's `architecture.md:129-130` — MyGameServer configures its single module's publication in its root script (`MyGameServer/build.gradle.kts:29-59`)",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:28-35` — Maven Central, signing and the coordinates read once at application (`:33`), unpublished build logic of this repository",
          "`settings.gradle.kts:24-26` — the build includes `build-base`, `build-jvm-library` and `test-harness`, and no publishing module"
        ],
        "source": "../architecture.md §6.5",
        "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
      },
      "options": [
        {
          "id": "vanniktech-base-lazy",
          "name": "The base plugin of `com.vanniktech.maven.publish`, with Gradle's group, name and version read lazily",
          "summary": "The plugin calls Maven Central and the signing of every publication itself, takes the sources jar and the output of `dokkaGeneratePublicationHtml` as the javadoc jar, and sets no coordinates.",
          "verdict": "accepted",
          "why": "Every choice is the framework's own call, and a version a script sets after the plugin is applied still reaches the publication.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "vanniktech-main",
          "name": "The main plugin of `com.vanniktech.maven.publish`",
          "summary": "The plugin that also reads its own Gradle properties and the `POM_*` properties when it is applied.",
          "verdict": "declined",
          "why": "It configures the publication from properties before the framework's code runs, so the settings would not be the only source of the publication.",
          "source": "../research/publishing-plugin-shape.md F6",
          "link": "../research/publishing-plugin-shape.md#f6-base-plugin-or-main-plugin-established-source-at-0370"
        },
        {
          "id": "eager-coordinates",
          "name": "`coordinates(...)` called with the group, name and version",
          "summary": "The coordinates set once, as KotlinBottools and this repository's own convention set them.",
          "verdict": "declined",
          "why": "It reads the version when it is called, which breaks the independence from the order of a script's lines and the plugins.",
          "source": "../research/publishing-plugin-shape.md §2",
          "link": "../research/publishing-plugin-shape.md#2-bottom-line"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The plugin applies the base plugin of `com.vanniktech.maven.publish`, so no Gradle property of that tool is a second way to a setting.",
            "ref": "plan.md#53-the-plugins-it-applies",
            "excerpt": {
              "ref": "plan.md#53-the-plugins-it-applies",
              "heading": "5.3 The plugins it applies",
              "paragraph": "In this order, by id: `io.github.spartanlaboratories.build.base`, `org.jetbrains.dokka`, `com.vanniktech.maven.publish.base`. Applying a plugin that is already there does nothing, so a library may apply them itself.",
              "hash": "b34b5b176f21"
            }
          },
          {
            "text": "The plugin calls `publishToMavenCentral()` and `signAllPublications()` itself, so a library's script calls neither.",
            "ref": "plan.md#57-the-publication",
            "excerpt": {
              "ref": "plan.md#57-the-publication",
              "heading": "5.7 The publication",
              "paragraph": "While applied: `publishToMavenCentral(…)` with both of its arguments, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, and `signAllPublications()`, on the extension `mavenPublishing`. They read no setting of `spartanBuild`, and no Gradle property chooses what the first does (5.3). The credentials and the key are Gradle properties of the library's environment (`mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey`, `signingInMemoryKeyId`, `signingInMemoryKeyPassword`), never settings. A signature is required unless the version ends in …",
              "hash": "94864c129746"
            }
          },
          {
            "text": "The library's publication has the sources jar, and Dokka's output from `dokkaGeneratePublicationHtml` as its javadoc jar.",
            "ref": "plan.md#57-the-publication",
            "excerpt": {
              "ref": "plan.md#57-the-publication",
              "heading": "5.7 The publication",
              "paragraph": "While applied: `publishToMavenCentral(…)` with both of its arguments, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, and `signAllPublications()`, on the extension `mavenPublishing`. They read no setting of `spartanBuild`, and no Gradle property chooses what the first does (5.3). The credentials and the key are Gradle properties of the library's environment (`mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey`, `signingInMemoryKeyId`, `signingInMemoryKeyPassword`), never settings. A signature is required unless the version ends in …",
              "hash": "94864c129746"
            }
          },
          {
            "text": "No `coordinates(…)` is called, so a script that sets `group` and `version` after its `plugins` block publishes at them.",
            "ref": "plan.md#57-the-publication",
            "excerpt": {
              "ref": "plan.md#57-the-publication",
              "heading": "5.7 The publication",
              "paragraph": "While applied: `publishToMavenCentral(…)` with both of its arguments, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, and `signAllPublications()`, on the extension `mavenPublishing`. They read no setting of `spartanBuild`, and no Gradle property chooses what the first does (5.3). The credentials and the key are Gradle properties of the library's environment (`mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey`, `signingInMemoryKeyId`, `signingInMemoryKeyPassword`), never settings. A signature is required unless the version ends in …",
              "hash": "94864c129746"
            }
          },
          {
            "text": "A signature is required at every version that does not end in `-SNAPSHOT`.",
            "ref": "plan.md#57-the-publication",
            "excerpt": {
              "ref": "plan.md#57-the-publication",
              "heading": "5.7 The publication",
              "paragraph": "While applied: `publishToMavenCentral(…)` with both of its arguments, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, and `signAllPublications()`, on the extension `mavenPublishing`. They read no setting of `spartanBuild`, and no Gradle property chooses what the first does (5.3). The credentials and the key are Gradle properties of the library's environment (`mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey`, `signingInMemoryKeyId`, `signingInMemoryKeyPassword`), never settings. A signature is required unless the version ends in …",
              "hash": "94864c129746"
            }
          }
        ],
        "defense": "The plugin makes the two calls every library makes today, publishing to Maven Central and signing every publication, and leaves the rest to the base of the Maven publish plugin, which reads no Gradle property of its own. The coordinates are Gradle's own, read lazily, so a `group` and `version` set after the `plugins` block reach the publication; the credentials and the signing key stay Gradle properties of the library's environment, never settings.",
        "steps": [
          {
            "id": "publication",
            "what": "Write the publication: the two calls while the plugin is applied, and the jars and the detection in the one action after the script.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt"
            ],
            "check": "`PublicationComponentTest` passes",
            "link": "plan.md#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt"
          }
        ],
        "tests": [
          "component — `PublicationComponentTest`, new: the jar, the sources jar and the API reference in every order of the plugins, the project's coordinates also when set after the plugins, Maven Central with a signature required at a release version alone, and a publication the script configures itself kept",
          "integration — `PublicationIntegrationTest`, new: two libraries published to a directory, each with exactly its jar, sources jar, javadoc jar, POM and module metadata",
          "integration — `SigningIntegrationTest`, new: every file of a release signed with the harness's throwaway key, and no release published without a key"
        ],
        "risks": [
          "A script that still calls `publishToMavenCentral()` or `signAllPublications()` fails with the Maven publish plugin's message, which does not say that this plugin made the call; the README names both.",
          "A release without a key fails, unless a script sets `signing { isRequired = false }`, which publishes it unsigned to any repository that takes it.",
          "Whether Maven Central accepts a publication as the plugin makes it is settled only by the first library that moves, after the first release."
        ],
        "source": "plan.md §5.3, §5.7, §6.15",
        "link": "plan.md#57-the-publication"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`BuildPublishingPlugin` applied `com.vanniktech.maven.publish.base` by id, and not the main plugin, so no Gradle property of that tool reaches a setting.",
            "state": "as-planned"
          },
          {
            "text": "`configurePublication` called `publishToMavenCentral` with both of its arguments, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, and `signAllPublications()`, while the plugin is applied. An upload does not release whatever Gradle property of the Maven publish plugin is set, and `publishAndReleaseToMavenCentral` releases and waits for Central's validation, as `PublicationComponentTest` showed with both properties set the other way. Once the task graph is ready, before any task runs, `refuseReleasingUpload` fails a build that uploads the library without its `publishAndReleaseToMavenCentral` while another module's release would release the build's one deployment, with a message naming both modules, unless the upload's version is a snapshot and its repository `mavenCentral` is not a directory on this machine. The version is the input `version` of the upload task, `prepareMavenCentralPublishing`, and an upload without that input counts as one at a release version. The repository is the one the Maven publish plugin chose by the project's version before the script's own `afterEvaluate` actions ran, and a module without it counts as one whose repository is a directory, so a version a script makes a snapshot after that choice gets no upload past the check. The decision is the internal function `checkUploadWithoutRelease`, which returns a `Result`: `UploadWithoutReleaseDeterministicTest` runs it over 13 cases of versions, repositories and the two causes of failure, and `UploadWithoutReleaseGatingTest` runs its case of a snapshot beside a release, which passes to Central's repository of snapshots and fails to a directory. A release of every module passes, and so does an upload that nothing releases. With Gradle's isolated projects an upload without its release fails in any build of more than one project, a library in the root project with a child project among them, and passes where the library is the build's one project. A module with the Maven publish plugin's own refuses nothing, so a release of the library also releases such a module that the build uploads without its release. `ReleaseIntegrationTest` showed each case in dry runs; beside a release it refused a library whose publication is at a snapshot version and whose upload is not, one whose upload has no version, and one whose version becomes a snapshot in its `afterEvaluate` and a release again once the task graph is ready, each test first asserting its premise from what the library prints once the task graph is ready, and each refusal below the root naming that library and no other. The check looks the module's two tasks of the upload up by name, which creates neither and fails where the Maven publish plugin has no task of that name, finds them in the task graph by path, and reads the upload's version only once the graph holds the upload, so a build that does not upload to Maven Central creates neither task and an upload without its release does not create the release's task, as `BuildFeaturesIntegrationTest` and `ReleaseIntegrationTest` showed. The check runs before an action a script adds once the task graph is ready, so a version a script changes there is not the one it reads; the repository chosen before decides where such an upload goes ([section 10](plan.md#10-risks-and-edge-cases)).",
            "state": "amended"
          },
          {
            "text": "`addPublication` made the publication `maven` with the sources jar and the output of `dokkaGeneratePublicationHtml` as its javadoc jar, as the second step of the one action after the script; a publication `maven` the script made itself is refused with a message that says to call `mavenPublishing { configure(…) }`. `PublicationComponentTest` passed in every order of the plugins, and showed a script finding the publication, and setting its `artifactId`, in an `afterEvaluate` of its own; a sources jar the script asks Java for leaves the publication with one sources artifact.",
            "state": "amended"
          },
          {
            "text": "No `coordinates(…)` is called; `PublicationComponentTest` passed with a `group` and `version` set after the plugins.",
            "state": "as-planned"
          },
          {
            "text": "A signature was required at a release version and not at a `-SNAPSHOT` one, as `PublicationComponentTest` showed.",
            "state": "as-planned"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "A publication `maven` that a script makes itself is refused, with a message that names the plugin and says what to call, and the publication is made as the second step of the action after the script",
            "why": "Quality Review 1 found a publication a script declares itself colliding with the plugin's, and Gradle's own message named neither the plugin nor a way out; the revised plan, section 5.7",
            "when": "Resolution of Quality Review 1: A library's own scripts"
          },
          {
            "what": "`publishToMavenCentral` is called with both of its arguments, so an upload does not release whatever Gradle property is set, and a release waits for Central's validation",
            "why": "Quality Review 4 found that an upload still read the Maven publish plugin's Gradle property for an automatic release, so such a property left in a library's environment would release it; the revised plan, sections 5.3 and 5.7",
            "when": "Resolution of Quality Review 4: An upload that does not release, and the repository's address"
          },
          {
            "what": "A build that would release the library with another module's release fails before any task runs, naming both modules, and with isolated projects an upload without its release fails in a build of more than one project",
            "why": "Quality Review 5 found that the Maven publish plugin uploads one deployment for the whole build, so another module that releases automatically released this plugin's modules with it, and an upload that does not release held for one module only; the revised plan, section 5.7",
            "when": "Resolution of Quality Review 5: One upload for the build, and the in-memory project's gating check"
          },
          {
            "what": "The check of an upload beside another module's release reads the version the upload is given, the input `version` of `prepareMavenCentralPublishing`, in place of the version of the publication `maven`, and counts an upload without that input as one at a release version",
            "why": "Quality Review 6 found no test of which version decides that an upload is a snapshot; the Maven publish plugin leaves a module out of the deployment by the version its upload is given, which can differ from the publication's; the revised plan, section 5.7",
            "when": "Resolution of Quality Review 6: The upload's own version"
          },
          {
            "what": "The test of a publication at a snapshot version first asserts the versions it rests on, and an upload with no version is refused in a dry run of its own",
            "why": "Quality Review 7 found that the test did not check that the two versions it rests on differ, and that an upload without the version input had no test; the revised plan, section 9",
            "when": "Resolution of Quality Review 7: The tests of the upload's version"
          },
          {
            "what": "The check of an upload beside another module's release also reads the repository the Maven publish plugin chose for it, and its decision is the internal function `checkUploadWithoutRelease`, with a deterministic and a gating test",
            "why": "Quality Review 8 found that the Maven publish plugin chooses an upload's repository in its own `afterEvaluate`, before the script's, so a script that made its version a snapshot after that choice and a release again once the task graph is ready got a library's files into another module's release past the check, and that the check's decision had no test that runs before a commit; the revised plan, sections 5.7 and 9",
            "when": "Resolution of Quality Review 8: The upload's repository"
          },
          {
            "what": "The check of an upload beside another module's release looks the module's two tasks of the upload up by name and finds them in the task graph by path, so a build that does not run them creates neither",
            "why": "Quality Review 9 found that the check created the Maven publish plugin's upload task in every build, also in one that would not run it; the revised plan, sections 5.4 and 5.7",
            "when": "Resolution of Quality Review 9: The refusal creates no task"
          }
        ]
      }
    },
    {
      "id": "platform-detection",
      "group": "Code",
      "name": "The platform, detected once",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "Nothing picks the publication's platform from the plugins a module applies. KotlinBottools names `KotlinJvm` in its script, and this repository's own convention reacts to each kind plugin separately, which `configure(...)` allows only once.",
        "evidence": [
          "#1's `architecture.md:161-163` — `com.vanniktech.maven.publish` 0.37.0 detects the platform after every plugin is applied through `configureBasedOnAppliedPlugins`, which is incubating, and `configure(...)` finalizes the platform, so a second call fails",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:39-46` — the platform set in a reaction to `java-gradle-plugin` and another to `version-catalog`",
          "#1's `architecture.md:199` — assumption A3, that the detection gives one result whichever of the library plugin and the publishing plugin is applied first, is this unit's to prove"
        ],
        "source": "../architecture.md §6.5",
        "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
      },
      "options": [
        {
          "id": "detect-after-all-plugins",
          "name": "One detection after every plugin is applied",
          "summary": "The platform is detected once, so applying the publishing plugin before or after the library plugin gives one result.",
          "verdict": "accepted",
          "why": "The platform is computed only once every plugin is there, which is what the same result in both orders needs.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "plugin-per-target",
          "name": "One publishing plugin per target, or a platform call made by each library plugin",
          "summary": "A publishing plugin id for each kind of module, or the platform set by the JVM library plugin.",
          "verdict": "declined",
          "why": "The first adds Stable Core ids that detection makes unnecessary; the second couples two published modules and leaves a module with no library plugin unconfigured.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "withid-reactions",
          "name": "A reaction to each kind plugin's id",
          "summary": "The platform set when `org.jetbrains.kotlin.jvm` or `java-gradle-plugin` is applied, as this repository's own convention does.",
          "verdict": "declined",
          "why": "It cannot be made independent of the order: a module that applies two of the plugins would be configured twice or as the wrong platform.",
          "source": "../research/publishing-plugin-shape.md §6",
          "link": "../research/publishing-plugin-shape.md#6-recommendation-for-this-repo"
        },
        {
          "id": "explicit-configure",
          "name": "The publishing plugin calls `configure(KotlinJvm(...))` itself when Kotlin/JVM is applied",
          "summary": "The design's fallback should the detection give different results in the two orders.",
          "verdict": "deferred",
          "why": "Only if assumption A3 is false; this unit's tests settle it, and one call is enough while only Kotlin/JVM modules are supported.",
          "source": "../architecture.md §3, A3",
          "link": "../architecture.md#3-assumptions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The platform is detected once, after the script has run, with `configureBasedOnAppliedPlugins`.",
            "ref": "plan.md#57-the-publication",
            "excerpt": {
              "ref": "plan.md#57-the-publication",
              "heading": "5.7 The publication",
              "paragraph": "While applied: `publishToMavenCentral(…)` with both of its arguments, `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, and `signAllPublications()`, on the extension `mavenPublishing`. They read no setting of `spartanBuild`, and no Gradle property chooses what the first does (5.3). The credentials and the key are Gradle properties of the library's environment (`mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey`, `signingInMemoryKeyId`, `signingInMemoryKeyPassword`), never settings. A signature is required unless the version ends in …",
              "hash": "94864c129746"
            }
          },
          {
            "text": "Assumption A3 holds: the publication is the same whichever of the library plugin and the publishing plugin is applied first.",
            "ref": "plan.md#3-assumptions",
            "excerpt": {
              "ref": "plan.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "The labels below are this plan's own. Each says how the assumption is settled and what is done if it is false.",
              "hash": "da6b8201d74b"
            }
          }
        ],
        "defense": "One detection, made once the script has run and every plugin is there, gives the same publication whichever plugin a library applies first. The design's fallback, a call of the plugin's own on Kotlin/JVM, is not needed: assumption A3 held in the trial builds, with the JVM library plugin and with the Kotlin plugin alone, and the component and integration tests keep it.",
        "steps": [
          {
            "id": "detection",
            "what": "Call `configureBasedOnAppliedPlugins` in the plugin's one action after the script, behind the refusal of another kind of module.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`PublicationComponentTest`, in every order of the plugins, passes",
            "link": "plan.md#57-the-publication"
          }
        ],
        "tests": [
          "component — `PublicationComponentTest`: one publication with the Kotlin JVM plugin and with the JVM library plugin, each applied before the publishing plugin and after it",
          "integration — `PublicationIntegrationTest`: the published files, the POM, the jars' entries and the module metadata the same whichever plugin comes first"
        ],
        "risks": [
          "`configureBasedOnAppliedPlugins` is marked incubating in the Maven publish plugin; its version is pinned, and a move that changes it fails this module's tests."
        ],
        "source": "plan.md §3, §5.4, §5.7",
        "link": "plan.md#57-the-publication"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`addPublication` called `configureBasedOnAppliedPlugins` once, as the last step of the plugin's one `afterEvaluate` action.",
            "state": "as-planned"
          },
          {
            "text": "`PublicationComponentTest` found one publication with the jar, the sources jar and the javadoc jar with the Kotlin JVM plugin and with the JVM library plugin, each applied before and after the publishing plugin, and `PublicationIntegrationTest` showed in a nested build that the published files are the same whichever plugin comes first.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "pom",
      "group": "Code",
      "name": "The POM from the settings",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "debt",
        "summary": "Every library writes its POM as constants. This repository's own convention hard-codes the URL, the inception year 2026, the licence, the developer and the SCM entries, and the design leaves the default branch and the inception year to this unit, under the rule that no library's value and no constant year becomes a default.",
        "evidence": [
          "#1's `architecture.md:101-102` — KotlinBottools sets its POM in its script (`bottools.published-library.gradle.kts:36-58`)",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt:22-44` — the organization's POM entries as constants, the inception year at `:24`",
          "#1's `research/settings-dsl-shape.md:248-260` — the POM URL and the SCM entries differ per library and derive from one repository URL on GitHub",
          "#1's `architecture.md:958` — the default branch, the footer text and the POM's inception year are this unit's to settle",
          "`research/README.md:157-159` — the POMs of this repository and five other libraries of the organization carry the long licence name, the `http` address, that address again as the `distribution`, and a `git://` connection",
          "`research/pom-entries.md:34-35` — four of those values differ from what Maven documents or GitHub serves: the licence name, the licence address, the `distribution` and the `connection`",
          "`research/pom-entries.md:65-68` — F3, GitHub removed the unencrypted Git protocol on 2022-03-15, so a `git://` connection cannot be used"
        ],
        "source": "../architecture.md §6.5",
        "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
      },
      "options": [
        {
          "id": "own-pom-surface",
          "name": "A POM block of the framework's own, with a hook over Gradle's `MavenPom`",
          "summary": "Typed name, description, licence, developer and organization, the URL and SCM entries derived from the repository block, and one hook that takes Gradle's own `MavenPom` for the rest.",
          "verdict": "accepted",
          "why": "The settings stay the Stable Core contract, and no type of the publishing tool appears in it.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "expose-mavenpublishing-pom",
          "name": "The publishing tool's own `mavenPublishing { pom {} }` as the surface",
          "summary": "A library writes its POM in the third-party block.",
          "verdict": "declined",
          "why": "That DSL is at `0.x` and has replaced or removed parts of itself several times, so it cannot become the Stable Core contract.",
          "source": "../research/settings-dsl-shape.md, Bottom line",
          "link": "../research/settings-dsl-shape.md#bottom-line"
        },
        {
          "id": "maven-central-example-forms",
          "name": "The licence's long name, an `http` address and a `git://` connection, as Maven Central's example writes them",
          "summary": "The forms this repository's own convention and Maven Central's example use today.",
          "verdict": "declined",
          "why": "Maven's reference gives the licence's SPDX identifier, the Apache parent POM carries it with the `https` address, and GitHub has not served `git://` since 2022-03-15.",
          "source": "research/pom-entries.md §6",
          "link": "research/pom-entries.md#6-recommendation-for-this-repository"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each entry of the POM comes from the blocks `repository` and `pom` as a convention, so a value that a script sets in Gradle's own block wins.",
            "ref": "plan.md#58-the-pom",
            "excerpt": {
              "ref": "plan.md#58-the-pom",
              "heading": "5.8 The POM",
              "paragraph": "Every value is a convention of Gradle's own property, so one a script sets in `customize`, in `publishing { }` or in `mavenPublishing { pom { } }` wins (5.16). Each does so for itself alone: an organization that gets its name in `customize` keeps the address of `pom.organization`. The research's first question has the reasons for the forms. For a library that moves, four things change: the licence's name is `Apache-2.0` and no longer \"The Apache License, Version 2.0\"; the addresses use `https`; the SCM entries are over `https` and `ssh`; and the address has no slash at its end.",
              "hash": "b386f9ef2096"
            }
          },
          {
            "text": "`repository.url` and `pom.description` are required, and without one of them only the POM's task fails, with a message that names the setting.",
            "ref": "plan.md#56-the-required-settings",
            "excerpt": {
              "ref": "plan.md#56-the-required-settings",
              "heading": "5.6 The required settings",
              "paragraph": "An address of another form fails with \"spartanBuild.repository.url is not the address of a GitHub repository: '<value>'. It takes 'https://github.com/<owner>/<repository>', with nothing after the repository's name.\" `GitHubRepository.of` gives it as a failed `Result`, and the POM's provider unwraps it.",
              "hash": "1f72ad591a6c"
            }
          },
          {
            "text": "The licence is `Apache-2.0` unless a script sets another.",
            "ref": "plan.md#55-the-four-blocks",
            "excerpt": {
              "ref": "plan.md#55-the-four-blocks",
              "heading": "5.5 The four blocks",
              "paragraph": "Each block is an extension of `spartanBuild`, created with `(settings as ExtensionAware).extensions.create(…)`. Gradle generates an accessor for it in a library's script, and the block is there only where the plugin is applied. The settings:",
              "hash": "d2dadf6250c2"
            }
          },
          {
            "text": "The developer is `SpaSinghOut` unless a script sets another.",
            "ref": "plan.md#55-the-four-blocks",
            "excerpt": {
              "ref": "plan.md#55-the-four-blocks",
              "heading": "5.5 The four blocks",
              "paragraph": "Each block is an extension of `spartanBuild`, created with `(settings as ExtensionAware).extensions.create(…)`. Gradle generates an accessor for it in a library's script, and the block is there only where the plugin is applied. The settings:",
              "hash": "d2dadf6250c2"
            }
          },
          {
            "text": "The inception year and the organization have no default, and the POM has neither until a script sets it.",
            "ref": "plan.md#55-the-four-blocks",
            "excerpt": {
              "ref": "plan.md#55-the-four-blocks",
              "heading": "5.5 The four blocks",
              "paragraph": "Each block is an extension of `spartanBuild`, created with `(settings as ExtensionAware).extensions.create(…)`. Gradle generates an accessor for it in a library's script, and the block is there only where the plugin is applied. The settings:",
              "hash": "d2dadf6250c2"
            }
          },
          {
            "text": "The SCM entries are built from the repository's address, over `https` and `ssh`.",
            "ref": "plan.md#58-the-pom",
            "excerpt": {
              "ref": "plan.md#58-the-pom",
              "heading": "5.8 The POM",
              "paragraph": "Every value is a convention of Gradle's own property, so one a script sets in `customize`, in `publishing { }` or in `mavenPublishing { pom { } }` wins (5.16). Each does so for itself alone: an organization that gets its name in `customize` keeps the address of `pom.organization`. The research's first question has the reasons for the forms. For a library that moves, four things change: the licence's name is `Apache-2.0` and no longer \"The Apache License, Version 2.0\"; the addresses use `https`; the SCM entries are over `https` and `ssh`; and the address has no slash at its end.",
              "hash": "b386f9ef2096"
            }
          },
          {
            "text": "`pom { customize { … } }` gives a script Gradle's own `MavenPom` for every entry that has no setting.",
            "ref": "plan.md#58-the-pom",
            "excerpt": {
              "ref": "plan.md#58-the-pom",
              "heading": "5.8 The POM",
              "paragraph": "Every value is a convention of Gradle's own property, so one a script sets in `customize`, in `publishing { }` or in `mavenPublishing { pom { } }` wins (5.16). Each does so for itself alone: an organization that gets its name in `customize` keeps the address of `pom.organization`. The research's first question has the reasons for the forms. For a library that moves, four things change: the licence's name is `Apache-2.0` and no longer \"The Apache License, Version 2.0\"; the addresses use `https`; the SCM entries are over `https` and `ssh`; and the address has no slash at its end.",
              "hash": "b386f9ef2096"
            }
          }
        ],
        "defense": "The POM is filled from the settings as conventions of Gradle's own POM, so a value a script sets in Gradle's or the Maven publish plugin's block wins, and one hook hands over Gradle's `MavenPom` for what no setting covers. The defaults are the organization's, the licence in its SPDX form and the developer, the SCM entries follow from the repository's address, and the two values no library shares, the address and the description, have none, so a missing one fails the POM alone with a message that names the setting.",
        "steps": [
          {
            "id": "settings",
            "what": "Write the settings of the repository and POM blocks, with their defaults and the nested licence, developer and organization blocks.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt"
            ],
            "check": "`PomComponentTest` passes",
            "link": "plan.md#610-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpomsettingskt"
          },
          {
            "id": "address",
            "what": "Write the repository's address as a pure function, with the SCM entries and the address of a file that follow from it.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt"
            ],
            "check": "`GitHubRepositoryDeterministicTest` passes",
            "link": "plan.md#614-build-publishingsrcmainkotlincomspartanlabsbuildpublishinggithubrepositorykt"
          },
          {
            "id": "required",
            "what": "Write the required value as a provider that fails only its own task, with a message that names the setting.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RequiredSetting.kt"
            ],
            "check": "`PomComponentTest` and `MissingSettingIntegrationTest` pass",
            "link": "plan.md#613-build-publishingsrcmainkotlincomspartanlabsbuildpublishingrequiredsettingkt"
          }
        ],
        "tests": [
          "component — `PomComponentTest`, new: the organization's defaults with the required settings alone, every setting in the POM, the failures that name a missing setting or an address of another form, `customize`, and a publication added later with the same entries",
          "deterministic — `GitHubRepositoryDeterministicTest`, new: the one form of address, the SCM entries over `https` and `ssh`, and a file's escaped address",
          "integration — `MissingSettingIntegrationTest`, new: without the required settings only the POM and the API reference fail, each naming its setting"
        ],
        "risks": [
          "A library that moves publishes the licence as `Apache-2.0` where it published the long name: a consumer whose list of allowed licences compares names and knows only the long one needs one more entry.",
          "A licence or a developer added in Gradle's own block or in `customize` comes beside the setting's, not in its place.",
          "Gradle reports one missing value per task: a POM without the address and the description names the description first, and the address on the next run.",
          "A blank text passes as a value: `description = \"\"` gives the POM an empty description."
        ],
        "source": "plan.md §5.5, §5.6, §5.8",
        "link": "plan.md#58-the-pom"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "Every POM entry was set as a convention of Gradle's own POM, from the `repository` and `pom` blocks, on every Maven publication.",
            "state": "as-planned"
          },
          {
            "text": "`repository.url` and `pom.description` were made required through `required(…)`, a provider that fails the POM's task alone with a message naming the setting; `PomComponentTest` and `RequiredSettingDeterministicTest` passed, and `MissingSettingIntegrationTest` showed in nested builds that without the address, or with one that is not a GitHub repository's, only the POM's task fails, naming the setting. `GitHubRepository` refuses an address whose owner starts with a hyphen or whose repository is named `.` or `..`, and takes an owner that ends in a hyphen or holds two and a repository whose name starts with a dot, such as `.github`; `GitHubRepositoryDeterministicTest` passed.",
            "state": "amended"
          },
          {
            "text": "The licence defaulted to `Apache-2.0` with its `https` address and `repo`, the address only with the default name.",
            "state": "as-planned"
          },
          {
            "text": "The developer defaulted to `SpaSinghOut`, its name only with the default id and its address from the id.",
            "state": "as-planned"
          },
          {
            "text": "The inception year and the organization got no default. `nameOrganization` writes the organization element only when a script gives it a value, in an action that runs after the script's own `afterEvaluate` actions, so a value set in one of them reaches the POM, an organization given only its address included; `PomComponentTest` passed.",
            "state": "amended"
          },
          {
            "text": "`GitHubRepository` built the SCM entries from the address: `connection` over `https`, `developerConnection` over `ssh`; `GitHubRepositoryDeterministicTest` passed.",
            "state": "as-planned"
          },
          {
            "text": "`pom { customize { … } }` took an action on Gradle's `MavenPom`, applied to every Maven publication; an organization it gives wins over the setting's, and the setting's address stays where it gives none, as `PomComponentTest` shows.",
            "state": "as-planned"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "The organization is named after the script's own `afterEvaluate` actions",
            "why": "Before the revision of the plan after Quality Review 1, an organization a script set in an `afterEvaluate` of its own was not in the POM; the revised plan, sections 5.4 and 5.8",
            "when": "Resolution of Quality Review 1: A library's own scripts"
          },
          {
            "what": "An address whose owner starts with a hyphen, or whose repository is named `.` or `..`, is refused as no GitHub repository's",
            "why": "Quality Review 4 found a repository named `.` or `..` accepted, though in an address it is a step of the path, so the POM's address and the source links would lead to other pages; the revised plan, section 5.6",
            "when": "Resolution of Quality Review 4: An upload that does not release, and the repository's address"
          }
        ]
      }
    },
    {
      "id": "api-docs",
      "group": "Code",
      "name": "The API documentation",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "debt",
        "summary": "Dokka is configured again in each library. This repository's own convention sets `failOnWarning`, `reportUndocumented`, the theme and the source links with a fixed branch, and takes the language version from the compiler options rather than from a setting.",
        "evidence": [
          "#1's `architecture.md:102-103` — KotlinBottools sets the Dokka theme, `failOnWarning`, `reportUndocumented` and the source links in its script (`:67-87`)",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt:58-80` — the theme and footer (`:67`), `failOnWarning` (`:69`), `reportUndocumented` (`:71`), the versions from the compiler options (`:72-73`) and a source link on a fixed branch (`:76`)",
          "#7's `consequences.md:122-126` — the language version of the settings is not the library's own where its script sets one in Kotlin's own block",
          "#1's `architecture.md:204` — assumption A8, that Dokka 2.3.0 passes on Kotlin 2.5.0 sources without the unreleased fix for its issue 4620, is this unit's to prove",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:57` — the source-link branch fixed at `main`; `research/source-link-address.md:115-116` finds the organization's builds naming `main` or `master`, each matching its own repository",
          "`research/dokka-release.md:54-60` — F2, Dokka 2.3.0 does not carry the fix for issue 4620, and 2.3.1, released on 2026-12-08, does",
          "`research/README.md:143-145` — in a trial build on Gradle 9.7.1, a library of two modules whose base class holds a private logger typed from an `implementation` dependency fails Dokka with 2.3.0 under `failOnWarning`, and passes with 2.3.1"
        ],
        "source": "../architecture.md §6.5",
        "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
      },
      "options": [
        {
          "id": "dokka-conventions",
          "name": "`failOnWarning`, `reportUndocumented`, the language version from the settings, the theme and the source links",
          "summary": "Dokka 2.3.0 with the organization's conventions, the source links derived from the repository block.",
          "verdict": "accepted",
          "why": "The documentation rules hold in every library from one place; `failOnWarning` stays on, as the organization's rule for API documentation requires it.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "dokka-with-fix",
          "name": "The first Dokka release that carries the fix for its issue 4620",
          "summary": "The design's fallback should a sample library need the fix.",
          "verdict": "deferred",
          "why": "Only if assumption A8 is false; this unit documents the case and its tests settle it.",
          "source": "../architecture.md §3, A8",
          "link": "../architecture.md#3-assumptions"
        },
        {
          "id": "ship-theme",
          "name": "The organization's Dokka theme shipped with the framework",
          "summary": "The style sheets and assets carried by the plugin.",
          "verdict": "declined",
          "why": "Left out of this work as a follow-up: at `1.0.0` each library keeps its theme files at the paths the organization's documentation rule names, and the block takes them.",
          "source": "../architecture.md §4, F9",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "named-branch-links",
          "name": "Source links to a named branch, the release's tag or the commit",
          "summary": "The address of each link names a branch, a tag or a commit where the plan has `HEAD`.",
          "verdict": "declined",
          "why": "No branch name is right for every repository, and a wrong one breaks every link without a message; a tag needs a convention for its name and fails at every snapshot, and a commit needs `git` in the build.",
          "source": "research/source-link-address.md §6",
          "link": "research/source-link-address.md#6-recommendation-for-this-repository"
        },
        {
          "id": "versions-from-settings",
          "name": "Dokka's versions read from `kotlinLanguageVersion` and `kotlinApiVersion` themselves",
          "summary": "Dokka reads the sources at the versions the settings name.",
          "verdict": "declined",
          "why": "The settings say what a library compiles at only where the JVM library plugin hands them on and no script overrides them; read at another version than the compiler's, the API reference could reject what the library compiles, or the reverse.",
          "source": "plan.md §5.10",
          "link": "plan.md#510-the-kotlin-versions-dokka-reads-at"
        },
        {
          "id": "stay-on-dokka-230",
          "name": "Dokka 2.3.0, with the case it fails documented",
          "summary": "The catalog keeps 2.3.0, and the case of the inherited private property is written down.",
          "verdict": "declined",
          "why": "A library that meets the case could only give up a private member or widen a dependency to `api`.",
          "source": "research/dokka-release.md §6",
          "link": "research/dokka-release.md#6-recommendation-for-this-repository"
        },
        {
          "id": "footer-failing-provider",
          "name": "The footer as a provider that fails when it is read, as the POM's values are",
          "summary": "A missing footer fails where Dokka reads it.",
          "verdict": "declined",
          "why": "Dokka's parameters are stored in the configuration cache by value, so a failing provider there would end every build whose task graph has a Dokka task, before any task runs.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-the-required-settings"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`failOnWarning` and `reportUndocumented` are on in every library.",
            "ref": "plan.md#59-what-dokka-is-told",
            "excerpt": {
              "ref": "plan.md#59-what-dokka-is-told",
              "heading": "5.9 What Dokka is told",
              "paragraph": "`failOnWarning` is true for every publication and `reportUndocumented` is true for every source set, both as conventions. A public declaration without KDoc, or a KDoc link that leads nowhere, then fails `dokkaGeneratePublicationHtml`, and `check` with it. R-104 asks for the first. Dokka's Gradle plugin runs in its V2 mode by default, so a library needs no Dokka property. Without the Kotlin Gradle plugin on its class loader Dokka documents nothing and only warns, which 5.14 turns into an error.",
              "hash": "655ae6fff3ea"
            }
          },
          {
            "text": "Dokka reads the sources at the versions Kotlin compiles the library at, from Kotlin's own options, which the JVM library plugin fills from the settings.",
            "ref": "plan.md#510-the-kotlin-versions-dokka-reads-at",
            "excerpt": {
              "ref": "plan.md#510-the-kotlin-versions-dokka-reads-at",
              "heading": "5.10 The Kotlin versions Dokka reads at",
              "paragraph": "Dokka has `languageVersion` and `apiVersion` for each source set and no convention for them: unset, it reads the sources at the newest version its embedded compiler knows. The plugin gives both a convention from the options of Kotlin's target:",
              "hash": "8cc3052b7b56"
            }
          },
          {
            "text": "The default theme is the `.css` files in `docs/dokka/styles` and the files in `docs/brand`.",
            "ref": "plan.md#511-the-theme-and-the-footer",
            "excerpt": {
              "ref": "plan.md#511-the-theme-and-the-footer",
              "heading": "5.11 The theme and the footer",
              "paragraph": "The default theme is what the organization's repositories have at R-104's places: the `.css` files in `docs/dokka/styles` and the files in `docs/brand`, at the settings directory, by name. Neither folder has to exist: without them the pages have Dokka's own look. The settings directory is used and not the root project's, so that isolated projects hold. · The two are file collections with the default as their convention. On such a collection Gradle's `from(…)` adds to the convention, and `setFrom(…)` and `=` replace it. This departs from architecture 6.3, whose rule has a collection with a …",
              "hash": "57c7f99f6b62"
            }
          },
          {
            "text": "`apiDocs.footer` is required, and without it only the API reference fails, with a message that names the setting.",
            "ref": "plan.md#56-the-required-settings",
            "excerpt": {
              "ref": "plan.md#56-the-required-settings",
              "heading": "5.6 The required settings",
              "paragraph": "An address of another form fails with \"spartanBuild.repository.url is not the address of a GitHub repository: '<value>'. It takes 'https://github.com/<owner>/<repository>', with nothing after the repository's name.\" `GitHubRepository.of` gives it as a failed `Result`, and the POM's provider unwraps it.",
              "hash": "1f72ad591a6c"
            }
          },
          {
            "text": "Each source set has one link to its source on GitHub, at `HEAD` unless `repository.defaultBranch` names a branch, a tag or a commit.",
            "ref": "plan.md#512-the-links-to-the-source",
            "excerpt": {
              "ref": "plan.md#512-the-links-to-the-source",
              "heading": "5.12 The links to the source",
              "paragraph": "One link for each source set: the local directory is the module's `src`, and the address is `https://github.com/<owner>/<repository>/blob/<defaultBranch>/<path of src from the settings directory>`. Dokka adds the line (`#L12`).",
              "hash": "0bade2008b1e"
            }
          },
          {
            "text": "The catalog moves to Dokka 2.3.1, because assumption A8 is false in one case: 2.3.0 fails a library that inherits a private property of a type it does not see.",
            "ref": "plan.md#515-dokka-231",
            "excerpt": {
              "ref": "plan.md#515-dokka-231",
              "heading": "5.15 Dokka 2.3.1",
              "paragraph": "The framework carries Dokka 2.3.1, released on 2026-12-08. It is the first release with the fix of Dokka issue 4620 and the only one since 2.3.0. No default, setting or task name of its Gradle plugin changed. It has one new warning: an unresolved type in the context parameters of a documented property (the research's third question).",
              "hash": "3b77f15a971b"
            }
          }
        ],
        "defense": "Dokka is told from one place what the organization's documentation rule asks of every library: it fails on a warning and reports undocumented declarations, reads the sources at the Kotlin versions the library compiles at, takes its theme from the folders the rule names and links each declaration to its source at `HEAD` of the default branch. The footer is required and checked by an action before Dokka's own, so a missing one fails only the API reference. The catalog moves to Dokka 2.3.1, the first release with the fix of its issue 4620, because the trial builds found assumption A8 false on 2.3.0 in one case, and `failOnWarning` stays on.",
        "steps": [
          {
            "id": "api-docs",
            "what": "Write Dokka's conventions, the theme and the footer with its check, and the links to the source.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocsSettings.kt"
            ],
            "check": "`ApiDocsComponentTest` passes",
            "link": "plan.md#617-build-publishingsrcmainkotlincomspartanlabsbuildpublishingapidocskt"
          },
          {
            "id": "versions",
            "what": "Write the Kotlin versions Dokka reads at, from the options of Kotlin's target, in a class created only where the Kotlin JVM plugin is applied.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinVersions.kt"
            ],
            "check": "`ApiDocsComponentTest` passes",
            "link": "plan.md#616-build-publishingsrcmainkotlincomspartanlabsbuildpublishingkotlinversionskt"
          },
          {
            "id": "dokka-231",
            "what": "Move the catalog to Dokka 2.3.1.",
            "files": [
              "gradle/libs.versions.toml"
            ],
            "check": "`ApiDocsIntegrationTest` passes on the inherited private property",
            "link": "plan.md#64-gradlelibsversionstoml"
          }
        ],
        "tests": [
          "component — `ApiDocsComponentTest`, new: the failure on warnings and the report of undocumented declarations, the script's own Dokka values kept, the Kotlin versions in each case of the plan's table, the theme with `from` and `setFrom`, the footer, and one source link per source set or none without a valid address",
          "integration — `ApiDocsIntegrationTest`, new: a documented library's pages with the theme, the footer and the links to its source; an undocumented class and a broken link failing their libraries; and a private property inherited from another library passing, which fails on Dokka 2.3.0"
        ],
        "risks": [
          "A link to the source follows the default branch, not the release: after a release a line can move and a file can be gone; `repository.defaultBranch` takes the release's tag where a library wants fixed links.",
          "GitHub does not document that `blob/HEAD/<path>` answers with the default branch's file.",
          "A Kotlin version set on one source set or one compile task alone does not reach Dokka; such a library sets Dokka's `languageVersion` itself.",
          "An address set in an `afterEvaluate` of the script reaches the POM and gives no links, without a word.",
          "The settings directory is taken for the root of the repository in the links; a build in a subfolder of its repository adds its own `sourceLink`.",
          "Dokka 2.3.1 embeds the release candidate of Kotlin 2.5.0, so a language feature that changed after it would show in the API reference first; not tested."
        ],
        "source": "plan.md §5.6, §5.9 to §5.12, §5.15",
        "link": "plan.md#59-what-dokka-is-told"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`failOnWarning` and `reportUndocumented` were set to true as conventions on every publication and source set.",
            "state": "as-planned"
          },
          {
            "text": "`KotlinVersions` gave Dokka's source sets the language and API versions of Kotlin's target options, the language version Kotlin's default where none is set; `ApiDocsComponentTest` passed.",
            "state": "as-planned"
          },
          {
            "text": "The theme defaulted to the `.css` files in `docs/dokka/styles` and the files in `docs/brand` at the settings directory, sorted by name.",
            "state": "as-planned"
          },
          {
            "text": "A missing `apiDocs.footer` fails each Dokka generating task first thing, with a message naming the setting, and no other task.",
            "state": "as-planned"
          },
          {
            "text": "`linkSources` gave each source set one link to its `src` on GitHub, at `repository.defaultBranch`, `HEAD` by default, and none without a valid address. The address is in ASCII and keeps the characters of the file's path: `GitHubRepository.source` escapes each letter outside ASCII as it stands, with `URLEncoder`, so an accent written as a character of its own stays one. The links are made after the script's own `afterEvaluate` actions, so an address set in one of them gives links. A module whose sources are not in the settings directory has no links, `pathIn` giving no path for it, and the plugin fails nothing for it; `ApiDocsComponentTest`, `ApiDocsIntegrationTest`, `GitHubRepositoryDeterministicTest` and `FilePathDeterministicTest` passed.",
            "state": "amended"
          },
          {
            "text": "The catalog carries Dokka 2.3.1, and `ApiDocsIntegrationTest` showed that a private property inherited from another library does not fail the reference.",
            "state": "as-planned"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "The links to the source are made after the script's own `afterEvaluate` actions, and their address is in ASCII",
            "why": "Before the revision of the plan after Quality Review 1, an address a script set in an `afterEvaluate` of its own gave no links, and a folder whose name has a letter outside ASCII kept that letter in the address; the revised plan, sections 5.4 and 5.12",
            "when": "Resolution of Quality Review 1: A library's own scripts"
          },
          {
            "what": "A letter outside ASCII in a source link's address is escaped as it stands, with `URLEncoder`, and not through `toASCIIString()`",
            "why": "Quality Review 2 found that `toASCIIString()` composes an accent with its letter, so a path whose name writes the accent as a character of its own got another name's address, which GitHub answers with a 404; the revised plan, section 5.12",
            "when": "Resolution of Quality Review 2: The address of a source link"
          },
          {
            "what": "A module whose sources are not in the settings directory has no source link, and the plugin fails nothing for it",
            "why": "Quality Review 3 found that a source link took its address relative to the settings directory, so a module whose folder lies outside it failed its configuration or linked to a wrong address; the revised plan, section 5.12",
            "when": "Resolution of Quality Review 3: A module outside the settings directory, and a gating check"
          }
        ]
      }
    },
    {
      "id": "settings-blocks",
      "group": "Code",
      "name": "The four settings blocks on `spartanBuild`",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "`spartanBuild` holds the base settings alone. It has no block for the repository, the POM, the API documentation or the checks, and of assumption A4 only the accessor and the `@DslMarker` parts held in the base plugin: Gradle creates no settings type whose only constructor is protected.",
        "evidence": [
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:31-103` — the floor, the toolchain, the two Kotlin versions, the marker, and the test-set and static-analysis blocks",
          "#6's `consequences.md:117-120` — a block attached to `spartanBuild` gets a type-safe accessor, and `@DslMarker` works with `Action` receivers",
          "#1's `architecture.md:209-214` — the third part of A4 failed, so the base settings types have an `internal` constructor, and the assumption stays with this unit for its own blocks",
          "`research/README.md:155-156` — the organization's source links name `main` in some repositories and `master` in others, so no one named branch serves the repository block as a default"
        ],
        "source": "../architecture.md §6.5",
        "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
      },
      "options": [
        {
          "id": "blocks-on-spartanbuild",
          "name": "Four blocks attached to `spartanBuild`, present only where the plugin is applied",
          "summary": "The repository (its URL and default branch), the POM, the API documentation (style sheets, assets, footer) and the checks, the last as a shell the next unit fills.",
          "verdict": "accepted",
          "why": "A library configures one product as one thing, and a block that exists only with the plugin turns a block written without it into a script compile error.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "extension-per-plugin",
          "name": "One settings extension per plugin",
          "summary": "The publishing plugin's settings as a second top-level extension.",
          "verdict": "deferred",
          "why": "Three top-level names for one product; the fallback only if assumption A4 fails for this plugin's blocks, which this unit's tests settle.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "gradle-properties",
          "name": "Gradle properties as the settings",
          "summary": "A library sets its publication's values as Gradle properties the plugin reads.",
          "verdict": "declined",
          "why": "They are untyped, and every name would become a Stable Core string.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "replace-default-whole",
          "name": "A collection setting with a default replaced whole by any value, as the design's rule has it",
          "summary": "Any value given to the theme's style sheets or assets takes the place of the default.",
          "verdict": "declined",
          "why": "On Gradle's file collection `from(…)` adds to the convention, so the plan follows Gradle: `from(…)` adds to the default theme, and `setFrom(…)` and `=` replace it; the design gets a dated note.",
          "source": "plan.md §5.11",
          "link": "plan.md#511-the-theme-and-the-footer"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`spartanBuild` gets the blocks `repository`, `pom`, `apiDocs` and `checks`, each there only where the plugin is applied.",
            "ref": "plan.md#55-the-four-blocks",
            "excerpt": {
              "ref": "plan.md#55-the-four-blocks",
              "heading": "5.5 The four blocks",
              "paragraph": "Each block is an extension of `spartanBuild`, created with `(settings as ExtensionAware).extensions.create(…)`. Gradle generates an accessor for it in a library's script, and the block is there only where the plugin is applied. The settings:",
              "hash": "d2dadf6250c2"
            }
          },
          {
            "text": "`checks` is there with no settings until #9 adds them.",
            "ref": "plan.md#55-the-four-blocks",
            "excerpt": {
              "ref": "plan.md#55-the-four-blocks",
              "heading": "5.5 The four blocks",
              "paragraph": "Each block is an extension of `spartanBuild`, created with `(settings as ExtensionAware).extensions.create(…)`. Gradle generates an accessor for it in a library's script, and the block is there only where the plugin is applied. The settings:",
              "hash": "d2dadf6250c2"
            }
          },
          {
            "text": "The theme's two settings are file collections: `from(…)` adds to the default, and `setFrom(…)` and `=` replace it.",
            "ref": "plan.md#511-the-theme-and-the-footer",
            "excerpt": {
              "ref": "plan.md#511-the-theme-and-the-footer",
              "heading": "5.11 The theme and the footer",
              "paragraph": "The default theme is what the organization's repositories have at R-104's places: the `.css` files in `docs/dokka/styles` and the files in `docs/brand`, at the settings directory, by name. Neither folder has to exist: without them the pages have Dokka's own look. The settings directory is used and not the root project's, so that isolated projects hold. · The two are file collections with the default as their convention. On such a collection Gradle's `from(…)` adds to the convention, and `setFrom(…)` and `=` replace it. This departs from architecture 6.3, whose rule has a collection with a …",
              "hash": "57c7f99f6b62"
            }
          },
          {
            "text": "Assumption A4 holds for the four blocks, with settings types that have an `internal` constructor.",
            "ref": "plan.md#3-assumptions",
            "excerpt": {
              "ref": "plan.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "The labels below are this plan's own. Each says how the assumption is settled and what is done if it is false.",
              "hash": "da6b8201d74b"
            }
          }
        ],
        "defense": "The four blocks are extensions of `spartanBuild`, so a library configures one product in one place, and a block written without the plugin fails to compile. Their types are abstract classes with an `internal` constructor and members of Gradle's own types only, so no type of a third party is in the settings, and `checks` is created now, so the next unit gives it settings without a new block. The theme's two file collections follow Gradle, where `from(…)` adds to the default: a departure from the design's rule that its architecture records in a dated note.",
        "steps": [
          {
            "id": "blocks",
            "what": "Write the seven public settings types of the four blocks.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocsSettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt"
            ],
            "check": "`AppliedPluginsComponentTest` passes",
            "link": "plan.md#69-build-publishingsrcmainkotlincomspartanlabsbuildpublishingrepositorysettingskt"
          },
          {
            "id": "dump",
            "what": "Write the module's API dump with `./gradlew :build-publishing:apiDump`.",
            "files": [
              "build-publishing/api/build-publishing.api"
            ],
            "check": "`./gradlew :build-publishing:check` passes, the API check among it",
            "link": "plan.md#619-build-publishingapibuild-publishingapi"
          }
        ],
        "tests": [
          "component — `AppliedPluginsComponentTest`, new: the four blocks on `spartanBuild`, each of its type, and no setting read before the script has run",
          "integration — `SettingsBlocksIntegrationTest`, new: a script that opens every block by its name and reads a setting back, and a block that does not open inside another"
        ],
        "risks": [
          "The names of the settings freeze at the first release; `repository.defaultBranch` also takes a tag or a commit, which its name does not say, and is looked at again there.",
          "`convention` on a file collection is marked incubating in Gradle; the version is pinned, and a move that changes it fails this module's tests."
        ],
        "source": "plan.md §5.4, §5.5, §5.11, §5.19",
        "link": "plan.md#55-the-four-blocks"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The plugin created `repository`, `pom`, `apiDocs` and `checks` as extensions of `spartanBuild`; `AppliedPluginsComponentTest` passed. A setting of these blocks given in an `afterEvaluate` of the script counts as one given in its body.",
            "state": "amended"
          },
          {
            "text": "`ChecksSettings` was written with no member.",
            "state": "as-planned"
          },
          {
            "text": "`apiDocs.styleSheets` and `apiDocs.assets` are file collections with the theme as their convention; `ApiDocsComponentTest` showed `from` adding to it and `setFrom` replacing it.",
            "state": "as-planned"
          },
          {
            "text": "The seven settings types are abstract classes with an `internal` constructor and `@SpartanBuildDsl`, which Gradle created in every component test. `customize` takes `Action<in @SpartanBuildDsl MavenPom>`, the marker of `build-base` also targeting types, so inside it a script reaches Gradle's model of the POM and none of the settings, and neither API dump changed. `SettingsBlocksIntegrationTest` showed a script opening every block by its name, with Gradle's own `licenses` and `developers` inside `customize`, and a block not opening inside another, and asserts the error of nine misplaced blocks, `license` and `developer` inside `customize` among them.",
            "state": "amended"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "A setting given in an `afterEvaluate` of the script counts as one given in its body",
            "why": "Before the revision of the plan after Quality Review 1, the one action after the script read the address and the organization before the script's own `afterEvaluate` actions ran; the revised plan, sections 5.4 and 5.16",
            "when": "Resolution of Quality Review 1: A library's own scripts"
          },
          {
            "what": "`SettingsBlocksIntegrationTest` asserts the error of seven misplaced blocks, and not four",
            "why": "Quality Review 2 found regressions the tests would still let pass; the revised plan's section 9 names the test as built",
            "when": "Resolution of Quality Review 2: Tests of when a value is set"
          },
          {
            "what": "`customize` takes `Action<in @SpartanBuildDsl MavenPom>`, and `SettingsBlocksIntegrationTest` asserts the error of nine misplaced blocks, and not seven",
            "why": "Inside `customize` the settings' own `license` and `developer` blocks were still in reach and set the settings rather than the POM; the revised plan, sections 5.5 and 9",
            "when": "Resolution of Quality Review 10: The receiver of customize"
          }
        ]
      }
    },
    {
      "id": "unsupported-modules",
      "group": "Code",
      "name": "The rejection of unsupported modules",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "A module the framework cannot publish fails nowhere. The base plugin applies to a module with no Kotlin plugin without failing, and the publishing tool's detection only logs a warning when it finds no platform.",
        "evidence": [
          "#6's `consequences.md:117-118` — in a module with no Kotlin plugin the base plugin applies, brings no detekt and does not fail, so this unit's error is the one a library sees",
          "#1's `research/publishing-plugin-shape.md:60` — the publishing tool only logs a warning where no plugin it knows is applied",
          "#1's `architecture.md:474-478` — a Kotlin/JVM module is the one supported at `1.0.0`"
        ],
        "source": "../architecture.md §6.5",
        "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
      },
      "options": [
        {
          "id": "reject-with-one-error",
          "name": "One clear error on any module but a Kotlin/JVM one",
          "summary": "The detection still recognises a multiplatform module and a Gradle plugin module, and rejects them, as it rejects a version catalog module.",
          "verdict": "accepted",
          "why": "What the plugin does on another kind of module is not frozen before a plugin that needs it has shown what it needs; support for each arrives later as an addition.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "support-every-kind",
          "name": "Multiplatform and Gradle plugin modules supported at `1.0.0`",
          "summary": "The platforms the detection recognises, all published.",
          "verdict": "declined",
          "why": "No convention and no test of the framework covers them yet, and the multiplatform module arrives with the multiplatform library plugin.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "three-actions",
          "name": "One `afterEvaluate` action for each step after the script",
          "summary": "The refusal, the source links and the publication each registered as an action of its own.",
          "verdict": "declined",
          "why": "Gradle runs every `afterEvaluate` action even after one has failed, so a refused module would show the errors of the later steps beside the refusal.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-when-the-settings-are-read"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A module that is not a Kotlin/JVM library fails with one message, which says what makes it another kind.",
            "ref": "plan.md#514-the-modules-it-refuses",
            "excerpt": {
              "ref": "plan.md#514-the-modules-it-refuses",
              "heading": "5.14 The modules it refuses",
              "paragraph": "Each is an `InvalidUserDataException` once the script has run. The base plugin does not fail on such a module, so this is the one error a library sees.",
              "hash": "90f86b40dc46"
            }
          },
          {
            "text": "The refusal comes once the script has run, as the first step of the plugin's one `afterEvaluate` action.",
            "ref": "plan.md#54-when-the-settings-are-read",
            "excerpt": {
              "ref": "plan.md#54-when-the-settings-are-read",
              "heading": "5.4 When the settings are read",
              "paragraph": "Nothing is read while the plugin is applied. Each value goes to the POM and to Dokka as a provider, with `convention`, and is read when a task needs it or when the configuration cache is stored. Four steps need the finished script. One `afterEvaluate` action takes the first two, and adds an action for the other two:",
              "hash": "52388be315f2"
            }
          },
          {
            "text": "A Dokka that does not see the module's Kotlin plugin fails with a message that names the lines for the root script.",
            "ref": "plan.md#514-the-modules-it-refuses",
            "excerpt": {
              "ref": "plan.md#514-the-modules-it-refuses",
              "heading": "5.14 The modules it refuses",
              "paragraph": "Each is an `InvalidUserDataException` once the script has run. The base plugin does not fail on such a module, so this is the one error a library sees.",
              "hash": "90f86b40dc46"
            }
          }
        ],
        "defense": "A module of another kind fails with one error once its script has run, so a Gradle plugin, a multiplatform module, a version catalog or a platform meets a clear refusal and no partial publication. The refusal is the first step of the plugin's one action after the script, as Gradle runs every such action even after one has failed; a Dokka that cannot see the module's Kotlin plugin, which would document nothing and only warn, is refused the same way, with the lines the root script needs.",
        "steps": [
          {
            "id": "refusals",
            "what": "Write the check of the module's kind and of the class loader Dokka sees.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt"
            ],
            "check": "`UnsupportedModuleComponentTest` and `KotlinPluginDeterministicTest` pass",
            "link": "plan.md#618-build-publishingsrcmainkotlincomspartanlabsbuildpublishingsupportedmodulekt"
          }
        ],
        "tests": [
          "component — `UnsupportedModuleComponentTest`, new: each of the four kinds refused whichever plugin comes first, a Gradle plugin written in Kotlin refused as a Gradle plugin, and a module without the Kotlin JVM plugin refused",
          "deterministic — `KotlinPluginDeterministicTest`, new: a class loader with the Kotlin plugin finds it, and one without does not"
        ],
        "risks": [
          "A root script that names this plugin alone, without the Kotlin plugin, fails with detekt's message, which does not say that the Kotlin plugin is missing there; the README has the rule.",
          "The refusal of a Dokka that does not see the Kotlin plugin, and the root scripts that pass and fail, were tried by hand only; the acceptance tests carry them."
        ],
        "source": "plan.md §5.4, §5.14",
        "link": "plan.md#514-the-modules-it-refuses"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`requireSupportedModule` refused a multiplatform, Gradle plugin, version catalog or platform module, or one without Kotlin/JVM, with one message naming the reason; `UnsupportedModuleComponentTest` passed.",
            "state": "as-planned"
          },
          {
            "text": "The refusal is the first step of the plugin's one `afterEvaluate` action, before the source links and the publication, so a refused module whose script also makes a publication `maven` of its own gets the one error on its kind, as `UnsupportedModuleComponentTest` shows.",
            "state": "as-planned"
          },
          {
            "text": "A Dokka whose class loader does not find the Kotlin plugin is refused with a message naming the `apply false` lines of the root script; `KotlinPluginDeterministicTest` passed.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "version-check",
      "group": "Code",
      "name": "The failure on another framework version",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "Only the JVM library plugin checks that it runs with a `build-base` of its own framework version. Its message names `build-jvm-library`, so the publishing plugin needs its own copy with its own name.",
        "evidence": [
          "`build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/FrameworkVersion.kt:14-24` — the check, its message naming `build-jvm-library` at `:20`",
          "#7's `consequences.md:122-126` — the publishing plugin has its own copy of the version check, with its own name in the message",
          "#1's `architecture.md:635-638` — a build that mixes framework versions fails with a clear message instead of running"
        ],
        "source": "../architecture.md §7.1",
        "link": "../architecture.md#71-in-this-repository"
      },
      "options": [
        {
          "id": "own-version-check",
          "name": "The publishing plugin's own check against the generated framework version",
          "summary": "It fails when it is applied beside a `build-base` of another framework version, naming both.",
          "verdict": "accepted",
          "why": "The target seam is Experimental, so two versions of the plugins are not interchangeable, and the error names the plugin that found the mismatch.",
          "source": "../architecture.md §7.1",
          "link": "../architecture.md#71-in-this-repository"
        },
        {
          "id": "shared-check-in-base",
          "name": "One version check in `build-base`, shared by the framework's plugins",
          "summary": "The comparison written once, in the base plugin's module.",
          "verdict": "declined",
          "why": "A check in `build-base` would be of the version it is there to check.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-version-check"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The version check is the first statement of the plugin, so a `build-base` of another framework version fails before anything else of it is called.",
            "ref": "plan.md#52-the-version-check",
            "excerpt": {
              "ref": "plan.md#52-the-version-check",
              "heading": "5.2 The version check",
              "paragraph": "`internal fun checkFrameworkVersion(buildBase: String, own: String = BuildVersions.FRAMEWORK): Result<Unit>` is the first statement of `apply`, unwrapped there with `getOrThrow()`. The failure is an `InvalidUserDataException`: \"build-publishing <own> cannot run with build-base <other>: the plugins of the build framework work together at one version only. Apply every one of them at the same version.\"",
              "hash": "a3cf4c9441ba"
            }
          },
          {
            "text": "The module has its own copy of the check, because one in `build-base` would be of the version it is there to check.",
            "ref": "plan.md#52-the-version-check",
            "excerpt": {
              "ref": "plan.md#52-the-version-check",
              "heading": "5.2 The version check",
              "paragraph": "`internal fun checkFrameworkVersion(buildBase: String, own: String = BuildVersions.FRAMEWORK): Result<Unit>` is the first statement of `apply`, unwrapped there with `getOrThrow()`. The failure is an `InvalidUserDataException`: \"build-publishing <own> cannot run with build-base <other>: the plugins of the build framework work together at one version only. Apply every one of them at the same version.\"",
              "hash": "a3cf4c9441ba"
            }
          }
        ],
        "defense": "Two versions of the framework's plugins are not interchangeable, so the plugin compares its own framework version with `build-base`'s before it calls anything else of it, and fails naming both. The module keeps its own copy of the check, as the JVM library plugin does, and the comparison is a pure function that returns a `Result`, unwrapped at Gradle's boundary.",
        "steps": [
          {
            "id": "version",
            "what": "Write the comparison of the two framework versions, and unwrap it as the first statement of `apply`.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/FrameworkVersion.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`FrameworkVersionDeterministicTest` and `FrameworkVersionIntegrationTest` pass",
            "link": "plan.md#68-build-publishingsrcmainkotlincomspartanlabsbuildpublishingframeworkversionkt"
          }
        ],
        "tests": [
          "deterministic — `FrameworkVersionDeterministicTest`, new: the same version passes, and an older, a newer, a snapshot or an empty one fails naming both",
          "integration — `FrameworkVersionIntegrationTest`, new: the plugin does not apply on a `build-base` of another framework version, before the base plugin logs anything",
          "gating — `BuildVersionsGatingTest`, new: the generated framework version is the version line of `gradle.properties`"
        ],
        "risks": [
          "A real resolution of two versions needs two published ones, so the integration test stands a one-class directory in for a `build-base` of another version; the acceptance tests take the real case."
        ],
        "source": "plan.md §5.2",
        "link": "plan.md#52-the-version-check"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`checkFrameworkVersion` is unwrapped as the first statement of `apply`; `FrameworkVersionIntegrationTest` passed, failing before the base plugin logged anything.",
            "state": "as-planned"
          },
          {
            "text": "The module has its own `checkFrameworkVersion`, a pure function returning a `Result`; `FrameworkVersionDeterministicTest` passed.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "module-wiring",
      "group": "Code",
      "name": "The module and its build",
      "where": "build-publishing/build.gradle.kts",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "There is no `build-publishing` module. The catalog already holds the two tools it carries, Dokka 2.3.0 and `com.vanniktech.maven.publish` 0.37.0, which only this repository's build logic uses.",
        "evidence": [
          "`settings.gradle.kts:24-26` — three modules included, none of them `build-publishing`",
          "`gradle/libs.versions.toml:7` and `:10` — Dokka 2.3.0 and `com.vanniktech.maven.publish` 0.37.0; their plugin entries at `:16` and `:19`",
          "#1's `architecture.md:624-630` — `build-publishing` depends on `build-base` and not on `build-jvm-library`"
        ],
        "source": "../architecture.md §7.1",
        "link": "../architecture.md#71-in-this-repository"
      },
      "options": [
        {
          "id": "binary-plugin-module",
          "name": "A binary plugin in its own module, depending on `build-base` at the same version",
          "summary": "Module `build-publishing`, plugin id `io.github.spartanlaboratories.build.publishing`, carrying Dokka and the publishing tool at the catalog's versions.",
          "verdict": "accepted",
          "why": "Published convention plugins are binary plugins, and the two plugin modules depend on the base and not on each other.",
          "source": "../architecture.md §6.5",
          "link": "../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing"
        },
        {
          "id": "precompiled-script",
          "name": "A precompiled script plugin",
          "summary": "The plugin written as a script, as every library's build logic is today.",
          "verdict": "declined",
          "why": "Gradle advises against publishing them, a script's id is tied to its package and file name, and every script would become a public plugin id.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "carry-kotlin-plugin",
          "name": "The publishing plugin carries and applies the Kotlin JVM plugin",
          "summary": "A library gets Kotlin/JVM from the publishing plugin as well.",
          "verdict": "declined",
          "why": "A library gets it from the JVM library plugin or applies it itself, and the framework's two plugins do not call each other.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-plugins-it-applies"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-publishing` is a binary plugin on `build-base`, with the four conventions of a plugin module.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-publishing/build.gradle.kts` is the whole script, built like the scripts of `build-base` and `build-jvm-library`. It applies the four conventions of a plugin module and registers one plugin, `gradlePlugin { plugins.register(\"buildPublishing\") { … } }`, which names the id and the class. The POM's name is `build-publishing`, and its description says what the plugin is. The dependencies:",
              "hash": "0454757054f0"
            }
          },
          {
            "text": "It carries Dokka and the Maven publish plugin at the catalog's versions.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-publishing/build.gradle.kts` is the whole script, built like the scripts of `build-base` and `build-jvm-library`. It applies the four conventions of a plugin module and registers one plugin, `gradlePlugin { plugins.register(\"buildPublishing\") { … } }`, which names the id and the class. The POM's name is `build-publishing`, and its description says what the plugin is. The dependencies:",
              "hash": "0454757054f0"
            }
          },
          {
            "text": "It carries no Kotlin plugin: a library has it from the JVM library plugin or applies it itself.",
            "ref": "plan.md#53-the-plugins-it-applies",
            "excerpt": {
              "ref": "plan.md#53-the-plugins-it-applies",
              "heading": "5.3 The plugins it applies",
              "paragraph": "In this order, by id: `io.github.spartanlaboratories.build.base`, `org.jetbrains.dokka`, `com.vanniktech.maven.publish.base`. Applying a plugin that is already there does nothing, so a library may apply them itself.",
              "hash": "b34b5b176f21"
            }
          },
          {
            "text": "`check` generates every POM and the API reference, so a missing value shows in an ordinary build and not at a release.",
            "ref": "plan.md#513-what-check-makes",
            "excerpt": {
              "ref": "plan.md#513-what-check-makes",
              "heading": "5.13 What check makes",
              "paragraph": "`check` depends on the task that generates each Maven publication's POM and on `dokkaGeneratePublicationHtml` (architecture 6.6). So a library that lacks a required value, documents a public class not at all, or links to nothing finds it in its ordinary build and not at its release. A second run finds the API reference up to date; Gradle generates a POM every time, which takes no time worth measuring. Both are joined when the Kotlin JVM plugin is applied, which brings `check`.",
              "hash": "3eca61786136"
            }
          }
        ],
        "defense": "A binary plugin in a module of its own, on `build-base` at the framework's version and built with the four conventions of a plugin module, as the other two are. It carries Dokka and the Maven publish plugin, so a library gets both at the catalog's versions, and no Kotlin plugin, which the library brings. `check` generates every POM and the API reference, so a missing value or an undocumented class shows in an ordinary build and not at a release.",
        "steps": [
          {
            "id": "root-files",
            "what": "Add the module to the settings and to the root API reference, with the two lists of the root files' gating test.",
            "files": [
              "settings.gradle.kts",
              "build.gradle.kts",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:check` passes",
            "link": "plan.md#stage-plugin"
          },
          {
            "id": "script",
            "what": "Write the module's build script: its dependencies, its generated constant, its four test sets and its test environment.",
            "files": [
              "build-publishing/build.gradle.kts"
            ],
            "check": "`PublishedPluginGatingTest` passes",
            "link": "plan.md#66-build-publishingbuildgradlekts"
          },
          {
            "id": "plugin",
            "what": "Write the plugin class: the version check, the three plugins by id, the blocks, the conventions and the one action after the script.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`AppliedPluginsComponentTest` and `PublicationComponentTest` pass",
            "link": "plan.md#67-build-publishingsrcmainkotlincomspartanlabsbuildpublishingbuildpublishingpluginkt"
          }
        ],
        "tests": [
          "gating — `PublishedPluginGatingTest`, new: the POM's name and description, its three dependencies at the catalog's versions with no Kotlin plugin, the carried plugins on the class path, and the plugin id naming its class",
          "component — `AppliedPluginsComponentTest`: the base plugin, Dokka and the base of the Maven publish plugin applied, and no Kotlin plugin",
          "component — `PublicationComponentTest`: `check` depends on the POM's task and on `dokkaGeneratePublicationHtml`",
          "integration — `BuildFeaturesIntegrationTest`, new: the plugin with isolated projects on, and the configuration cache reused"
        ],
        "risks": [
          "A root script that names one of the framework's plugins or Dokka must name both plugins of the framework with `apply false`; the README has the rule, and the plugin cannot check it.",
          "The plugin-test job grows by about a minute and a half; the pull request's first run settles whether it stays under 15 minutes."
        ],
        "source": "plan.md §5.1, §5.3, §5.13",
        "link": "plan.md#51-the-module-and-its-build-script"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`build-publishing` was added to the build as a binary plugin on `build-base`, with the four conventions of a plugin module, and joined the root API reference. It takes `build-base` as an `api` dependency, so its published POM names `build-base` in compile scope, as `PublishedPluginGatingTest` checks, and a convention plugin of a library's own compiles `spartanBuild { }` with this plugin's marker alone.",
            "state": "amended"
          },
          {
            "text": "Its script carries the markers of Dokka and of the Maven publish plugin as `implementation`, from the catalog; `PublishedPluginGatingTest` passed.",
            "state": "as-planned"
          },
          {
            "text": "The Kotlin JVM plugin is `compileOnly`, and only `KotlinVersions` names its types.",
            "state": "as-planned"
          },
          {
            "text": "Once the Kotlin JVM plugin is applied, `check` depends on every POM's task and on `dokkaGeneratePublicationHtml`, and the plugin's lookups of the Maven publish plugin's tasks create none: `BuildFeaturesIntegrationTest` showed a build that publishes to a directory creating each library's task of that publication and neither task of the upload to Maven Central.",
            "state": "amended"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "`build-base` is an `api` dependency of the module, and not `implementation`",
            "why": "Quality Review 1 found `build-base` published in runtime scope, so a convention plugin of a library's own could not compile the settings blocks; the revised plan, section 5.1",
            "when": "Resolution of Quality Review 1: A library's own scripts"
          },
          {
            "what": "A build that publishes to a directory is shown to create neither task of the upload to Maven Central",
            "why": "Quality Review 9 found the check of an upload creating the upload task in every build; the revised plan, sections 5.4 and 9",
            "when": "Resolution of Quality Review 9: The refusal creates no task"
          }
        ]
      }
    },
    {
      "id": "publishing-plugin-tests",
      "group": "Tests",
      "name": "The publishing plugin's tests",
      "where": "build-publishing/src/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "risk",
        "summary": "Three assumptions of the design rest on no build yet. The detection in both orders (A3), the publishing plugin's own blocks on `spartanBuild` (A4) and Dokka 2.3.0 on Kotlin 2.5.0 sources (A8) were read from sources and documentation, and nothing tests a publication of the framework.",
        "evidence": [
          "#1's `architecture.md:192-204` — nothing in the research ran a build, and A3, A4 and A8 are proved by this unit",
          "#1's `architecture.md:693-702` — integration tests in the plugin module on its injected class path, and a release-version publication signed with a throwaway key from the harness",
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ThrowawayPgpKey.kt:45` — the throwaway signing key"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-where-each-plugin-gets-tested"
      },
      "options": [
        {
          "id": "tests-by-set",
          "name": "Tests by set in the plugin module, one integration class per behaviour",
          "summary": "Gating, component and deterministic tests of the settings and defaults, and integration tests that start nested builds on the module's injected class path, among them the two application orders.",
          "verdict": "accepted",
          "why": "A change to one plugin runs that module's sets, and a test publication is never signed with a real key.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-where-each-plugin-gets-tested"
        },
        {
          "id": "copy-per-module",
          "name": "Each plugin module keeps its own copy of the two test helpers",
          "summary": "The in-memory project and the readers of the repository's files copied into this module as well.",
          "verdict": "declined",
          "why": "This module would hold the third copy; one home in `test-harness` serves every plugin module.",
          "source": "plan.md §5.17",
          "link": "plan.md#517-the-shared-test-helpers"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module has the gating, component, deterministic and integration sets, with one integration class for each behaviour.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "The rules.",
              "hash": "1918673ad3ce"
            }
          },
          {
            "text": "A release is signed in the tests with the harness's throwaway key.",
            "ref": "plan.md#integration-set",
            "excerpt": {
              "ref": "plan.md#integration-set",
              "heading": "Integration set",
              "paragraph": "Eight classes, 30 tests, 27 nested builds, all with `PluginSource.Injected`. They run through `./gradlew :build-publishing:integrationTest`, not on `check`, and took 1 minute 26 seconds in the trial builds. A class whose tests read the same build runs it once, in `@BeforeAll` with `@TestInstance(PER_CLASS)`. `FrameworkVersionIntegrationTest` is stage `plugin`, `ReleaseIntegrationTest` is stages `shared-deployment`, `upload-version`, `upload-version-tests`, `upload-repository` and `lazy-refusal`, `BuildFeaturesIntegrationTest` is stages `nested-builds` and `lazy-refusal`, …",
              "hash": "13c585571b56"
            }
          },
          {
            "text": "No test of the module can reach the machine's signing key, because its test JVMs get no `ORG_GRADLE_PROJECT_*` variable and a nested build has its own Gradle home.",
            "ref": "plan.md#51-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#51-the-module-and-its-build-script",
              "heading": "5.1 The module and its build script",
              "paragraph": "`build-publishing/build.gradle.kts` is the whole script, built like the scripts of `build-base` and `build-jvm-library`. It applies the four conventions of a plugin module and registers one plugin, `gradlePlugin { plugins.register(\"buildPublishing\") { … } }`, which names the id and the class. The POM's name is `build-publishing`, and its description says what the plugin is. The dependencies:",
              "hash": "0454757054f0"
            }
          },
          {
            "text": "`repositoryDirectory`, `catalogVersion` and `inMemoryProject` move to `test-harness`, and the plugin modules' own copies go.",
            "ref": "plan.md#517-the-shared-test-helpers",
            "excerpt": {
              "ref": "plan.md#517-the-shared-test-helpers",
              "heading": "5.17 The shared test helpers",
              "paragraph": "`build-base` and `build-jvm-library` each have a copy of two helpers, and this module would be the third. They move to `test-harness`, package `com.spartanlabs.testing.support.build`:",
              "hash": "9963b34785ac"
            }
          }
        ],
        "defense": "The module's tests sit in four sets: the gating, component and deterministic sets on `check`, and the integration set in nested builds of sample libraries on the injected class path, one class per behaviour. No test can reach the machine's signing key or a remote repository: the test JVMs get no `ORG_GRADLE_PROJECT_*` variable, each nested build has its own Gradle home, a release is signed with the harness's throwaway key and every publication goes to the test's own workspace. The two helpers every plugin module needs move to `test-harness`, so no module keeps a copy.",
        "steps": [
          {
            "id": "helpers",
            "what": "Move the in-memory project and the readers of the repository's files to `test-harness`, and point the landed modules' tests at them.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/RepositoryFiles.kt",
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/InMemoryProjects.kt"
            ],
            "check": "`./gradlew :test-harness:check :build-base:check :build-jvm-library:check` passes",
            "link": "plan.md#stage-helpers"
          },
          {
            "id": "tests",
            "what": "Write the support and the gating, component and deterministic tests, and the test of two framework versions.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/"
            ],
            "check": "`./gradlew :build-publishing:check` passes",
            "link": "plan.md#stage-plugin"
          },
          {
            "id": "nested-builds",
            "what": "Write the integration tests of the published files and their signatures, the API reference, the missing values, the blocks in a script and Gradle's build features.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/"
            ],
            "check": "`./gradlew :build-publishing:integrationTest` passes, 14 tests",
            "link": "plan.md#stage-nested-builds"
          }
        ],
        "tests": [
          "gating — four classes, new: 7 tests, among them `TestEnvironmentGatingTest`, no variable that sets a Gradle property reaching the test JVM, and `TestSetsGatingTest`, the set folders equal to the declared sets",
          "component — five classes, new: 32 tests on in-memory projects",
          "deterministic — three classes, new: 30 tests",
          "integration — seven classes, new: 14 tests in 11 nested builds",
          "component — `RepositoryFilesComponentTest` in `test-harness` and `InMemoryProjectsComponentTest` in `build-base`, new: the two shared helpers"
        ],
        "risks": [
          "The tests ran on Windows; the pull request's first run settles whether they pass on Linux and whether the plugin-test job stays under 15 minutes.",
          "An upload to Maven Central, the plugin taken from a repository and what GitHub answers for a `blob/HEAD` link are not tested here."
        ],
        "source": "plan.md §5.17, §9",
        "link": "plan.md#9-test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The module was built with the gating (8 classes, 16 tests), component (5 classes, 58 tests) and deterministic (6 classes, 61 tests) sets on `check`, which passed with 135 tests, and the integration set of eight classes, one per behaviour, whose 30 tests passed with 27 nested builds. `PluginAppliesGatingTest` evaluates an in-memory Kotlin/JVM library with the plugin, with no nested build, and finds each part of the plugin there, `UploadWithoutReleaseGatingTest` runs the decision on an upload beside a release before a commit, and `SettingsBlocksGatingTest` reads the type argument of `customize`, Gradle's `MavenPom`, with the Kotlin reflection that Gradle's API brings, and fails without the marker `SpartanBuildDsl` on it. `RefusalsGatingTest` checks six of the plugin's refusals, each with a fragment of its message: a module of another kind, a publication named `maven` that the script makes, a missing required setting, an API reference without a footer, an address that is not a repository's page and a `build-base` of another version; each of its tests fails where its refusal does nothing, and only that one. The refusal of a module whose Kotlin plugin Dokka cannot see has no gating test, as an in-memory library cannot make it. The whole build passed with 618 tests. `ReleaseIntegrationTest` holds the one upload of a build in eleven tests over twelve nested builds, all run with `--dry-run`, so no task ran and nothing was signed or uploaded; four of them are of a library in the root project with three libraries below it, `c`, whose publication is at a snapshot version and its upload at a release version, `d`, whose upload has no version, and `e`, whose version becomes a snapshot after its repository is chosen and a release again once the task graph is ready. The libraries below the root print their project's, publication's and upload's versions and the scheme of their repository's address, which the tests of `c`, `d` and `e` assert, and each of those tests asserts that no other library is refused. Two tests print when Gradle creates the Maven publish plugin's tasks: in `BuildFeaturesIntegrationTest` a build that publishes to a directory creates neither task of the upload, and in `ReleaseIntegrationTest` an upload without its release creates `:prepareMavenCentralPublishing` and not `:enableAutomaticMavenCentralPublishing`. `PublicationComponentTest` asserts that the Maven publish plugin has its two tasks under the internal constants `UPLOAD_TASK` and `RELEASE_TASK`, the names the check of an upload looks them up by.",
            "state": "amended"
          },
          {
            "text": "`SigningIntegrationTest` signed a release with a key `ThrowawayPgpKey` generated for the test, and every published file had its `.asc` signature; without a key nothing was published.",
            "state": "as-planned"
          },
          {
            "text": "The module's build script removes every `ORG_GRADLE_PROJECT_*` variable from its test JVMs at execution, which `TestEnvironmentGatingTest` checks, and the nested builds use the build's TestKit directory as their Gradle user home; every publication went to a folder of its test's own workspace.",
            "state": "as-planned"
          },
          {
            "text": "`inMemoryProject`, `repositoryDirectory` and `catalogVersion` moved to `test-harness`, and `build-base` and `build-jvm-library` keep no copy; the check of the three modules passed. `InMemoryProjectsGatingTest`, in the gating set of `build-base`, checks that an in-memory project has the plugin asked for, in the test's own directory, as the test JVMs of `test-harness` cannot run one; the KDoc of `BuildSupportGatingTest` points at it, and `build-base` passed with 9 gating tests. `catalogVersion` reads a catalog's key as it is written, one with a dot included, which `RepositoryFilesComponentTest` holds, and `test-harness` passed with 240 tests.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "41 component tests and 16 integration tests, and not 32 and 14",
            "why": "They assert what sections 5.4, 5.8, 5.11, 5.13 and 5.16 promise and no test of the plan held, the gap Quality Review 1 found on the tests",
            "when": "Resolution of Quality Review 1: Tests of what a script sets itself"
          },
          {
            "what": "49 component tests and 31 deterministic tests: five more in `PublicationComponentTest`, two in `PomComponentTest`, one in `ApiDocsComponentTest` and a fifth address case in `GitHubRepositoryDeterministicTest`, and `PublishedPluginGatingTest` expecting `build-base` in compile scope",
            "why": "The tests of the revised plan's section 9 for what a library's own scripts set: its own publication `maven`, settings given in an `afterEvaluate`, a source folder whose name has a letter outside ASCII, and the scope of `build-base`",
            "when": "Resolution of Quality Review 1: A library's own scripts"
          },
          {
            "what": "52 component tests, and not 49: one more each in `PublicationComponentTest`, `PomComponentTest` and `UnsupportedModuleComponentTest`, wider assertions in `PomComponentTest` and `ApiDocsComponentTest`, and seven misplaced blocks in `SettingsBlocksIntegrationTest`",
            "why": "Quality Review 2 found six regressions the tests would still let pass, most of them about when a value is set and which value wins; they cover what sections 5.4, 5.5, 5.8, 5.11 and 5.16 promise, and the revised plan's section 9 names them (its rows marked †)",
            "when": "Resolution of Quality Review 2: Tests of when a value is set"
          },
          {
            "what": "33 deterministic tests, and not 31: a sixth and a seventh address case in `GitHubRepositoryDeterministicTest`, an accent that is a character of its own and a character that takes two in UTF-16",
            "why": "They hold the address of a source link that the revised plan's section 5.12 gives, the gap Quality Review 2 found; the revised plan, section 9",
            "when": "Resolution of Quality Review 2: The address of a source link"
          },
          {
            "what": "53 component tests, 36 deterministic tests and 18 integration tests, and not 52, 33 and 16: one more in `PomComponentTest`, the new `RequiredSettingDeterministicTest` with three cases, and two more in `MissingSettingIntegrationTest`",
            "why": "Quality Review 3 found no nested build of a missing or invalid repository address, no test of an organization given only its address late, and no test of a required setting's message of its own; the revised plan's section 9 names them",
            "when": "Resolution of Quality Review 3: Tests of a missing or invalid address"
          },
          {
            "what": "8 gating tests, 54 component tests and 42 deterministic tests, and not 7, 53 and 36: the new `PluginAppliesGatingTest`, the test of a module outside the settings directory in `ApiDocsComponentTest` and the new `FilePathDeterministicTest` with six cases",
            "why": "Quality Review 3 found no test of a module whose sources are outside the settings directory and no gating test that evaluates a library with the plugin; the revised plan's section 9 names them",
            "when": "Resolution of Quality Review 3: A module outside the settings directory, and a gating check"
          },
          {
            "what": "56 component tests, and not 54: one more in `ApiDocsComponentTest`, files a script sets on Dokka before the plugin is applied coming beside the theme's, and one more in `PublicationComponentTest`, a sources jar the script asks Java for changing nothing in the publication",
            "why": "Quality Review 4 found two cases of what a script sets itself with no test; the revised plan's section 9 names them",
            "when": "Resolution of Quality Review 4: Tests of what a script sets on the theme and the sources jar"
          },
          {
            "what": "57 component tests and 48 deterministic tests, and not 56 and 42: one more in `PublicationComponentTest`, that no Gradle property makes an upload a release, and six more address cases in `GitHubRepositoryDeterministicTest`, three taken and three refused",
            "why": "Quality Review 4 found an upload that a Gradle property could make a release, and a repository address of `.` or `..` accepted; the revised plan's section 9 names the tests",
            "when": "Resolution of Quality Review 4: An upload that does not release, and the repository's address"
          },
          {
            "what": "24 integration tests in eight classes, and not 18 in seven: the new `ReleaseIntegrationTest`, six tests over eight dry-run builds; and the new `InMemoryProjectsGatingTest` in `build-base`, with a sentence of the KDoc of `BuildSupportGatingTest` pointing at it",
            "why": "Quality Review 5 found the one upload of a build without a test and the shared in-memory project helper without a gating check; the revised plan's section 9 names the tests",
            "when": "Resolution of Quality Review 5: One upload for the build, and the in-memory project's gating check"
          },
          {
            "what": "26 integration tests, and not 24: two more in `ReleaseIntegrationTest`, over a third workspace of a library in the root project with a library `c` below it whose publication is at a snapshot version and its project at a release version",
            "why": "Quality Review 6 found two paths of the check that refuses an upload beside another module's release with no integration test, a root library with a child project under isolated projects and the version that decides that an upload is a snapshot; the revised plan's section 9 names the tests",
            "when": "Resolution of Quality Review 6: The upload's own version"
          },
          {
            "what": "27 integration tests, and not 26: one more in `ReleaseIntegrationTest`, a library `d` whose upload has no version uploaded in a third dry run beside the root's release, and the test of `c` asserting the versions it prints before the refusal",
            "why": "Quality Review 7 found that the test of `c` did not check that its publication and its upload are at different versions, and no test of an upload without the version input; the revised plan's section 9 names the tests",
            "when": "Resolution of Quality Review 7: The tests of the upload's version"
          },
          {
            "what": "9 gating tests, 61 deterministic tests and 28 integration tests, and not 8, 48 and 27: the new `UploadWithoutReleaseGatingTest`, the new `UploadWithoutReleaseDeterministicTest` with 13 cases, and one more in `ReleaseIntegrationTest`, a library `e` whose version becomes a snapshot after its repository is chosen, with the tests of `c`, `d` and `e` asserting that no other library is refused",
            "why": "Quality Review 8 found the check's decision without a test that runs before a commit, the case of a version changed after the repository's choice without a test, and the refusal tests not showing that only the named library is refused; the revised plan's section 9 names the tests",
            "when": "Resolution of Quality Review 8: The upload's repository"
          },
          {
            "what": "30 integration tests, and not 28: one more each in `BuildFeaturesIntegrationTest` and `ReleaseIntegrationTest`, which print when Gradle creates the Maven publish plugin's tasks and assert which of them a build creates",
            "why": "Quality Review 9 found the check of an upload creating the upload task in every build; the revised plan's section 9 names the two tests that show it no longer does",
            "when": "Resolution of Quality Review 9: The refusal creates no task"
          },
          {
            "what": "58 component tests, and not 57: one more in `PublicationComponentTest`, which pins the names of the Maven publish plugin's two tasks that the check of an upload looks up",
            "why": "Quality Review 10 found one minor point on the tests, corrected on the spot: the check of an upload looks the two tasks up by their names, which a component test now holds. The module's check passes with 128 tests and the whole build with 610",
            "when": "Correction of Quality Review 10: The names of the upload's tasks pinned"
          },
          {
            "what": "`SettingsBlocksIntegrationTest`, its two tests amended: the first opens Gradle's own `licenses` and `developers` inside `customize`, and the second adds `license` and `developer` inside `customize` to its misplaced blocks",
            "why": "They hold that inside `customize` a script reaches Gradle's model of the POM and none of the settings; the revised plan's section 9 names them. The module's check passes with 128 tests, its nested builds with 30 and the whole build with 610",
            "when": "Resolution of Quality Review 10: The receiver of customize"
          },
          {
            "what": "10 gating tests, and not 9: the new `SettingsBlocksGatingTest`, which reads the marker on the type argument of `customize`; `PublicationComponentTest` asserting the task names through the internal constants `UPLOAD_TASK` and `RELEASE_TASK`; and `RepositoryFilesComponentTest` holding a catalog key read as it is written, one with a dot included",
            "why": "Quality Review 11 found that only the integration tests noticed the loss of the marker on the receiver of `customize`, and that the component test of the upload's tasks did not assert the names the plugin looks them up by; the revised plan names the tests. The module's check passes with 129 tests, `test-harness`'s with 240, its nested builds with 30 and the whole build with 612",
            "when": "Resolution of Quality Review 11: Exact tests"
          },
          {
            "what": "15 gating tests, and not 10: the new `RefusalsGatingTest`, a gating class the plan's test plan does not name, with one test for each of the plugin's five refusals",
            "why": "Quality Review 12 found that the gating tests reached each part of the plugin on its passing path alone, so the set did not fail where a refusal stops refusing. The module's check passes with 134 tests and the whole build with 617",
            "when": "Correction of Quality Review 12: The refusals checked before a commit"
          },
          {
            "what": "16 gating tests, and not 15: a sixth test in `RefusalsGatingTest`, the refusal of a publication named `maven` that the script makes",
            "why": "Quality Review 13 found one minor point, corrected on the spot: the gating tests of the refusals left that refusal out. The module's check passes with 135 tests and the whole build with 618",
            "when": "Correction of Quality Review 13: The refusal of a publication named maven checked before a commit"
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "The README and the CHANGELOG",
      "where": "README.md, CHANGELOG.md",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The README documents the base plugin and the JVM library plugin and says nothing of publication. The framework line's CHANGELOG has no entry for a publishing plugin under its unreleased section.",
        "evidence": [
          "`README.md:11` and `:53` — the sections of the base plugin and the JVM library plugin",
          "`CHANGELOG.md:9` — the `Unreleased` section",
          "#1's `architecture.md:929-931` — each unit adds its part to the README and its entry under `## [Unreleased]`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "readme-and-changelog",
          "name": "The unit's part in the README and its entry in the CHANGELOG",
          "summary": "How a library module applies the publishing plugin and sets its blocks, and an `Added` entry under `## [Unreleased]`.",
          "verdict": "accepted",
          "why": "What lands on the default branch is described where a reader looks first.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gets a section on the publishing plugin, with the three required settings and the one rule for a root script.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: every public and internal declaration carries KDoc, in the files above. The seven settings types say what each setting is for, what its default is and which settings are required, and that Gradle creates the instance. The internal functions carry `@param`, `@return` and `@throws` where they take, return or throw. · System integration: the KDoc of the plugin class says what it applies, that it reads no setting while it is applied, which values of a script win, and whose the publication `maven` is. The header of the module's script says what the …",
              "hash": "e4d257270edf"
            }
          },
          {
            "text": "The CHANGELOG gets an entry for `build-publishing` under `## [Unreleased]`.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Level 1, inline documentation. · API contracts: every public and internal declaration carries KDoc, in the files above. The seven settings types say what each setting is for, what its default is and which settings are required, and that Gradle creates the instance. The internal functions carry `@param`, `@return` and `@throws` where they take, return or throw. · System integration: the KDoc of the plugin class says what it applies, that it reads no setting while it is applied, which values of a script win, and whose the publication `maven` is. The header of the module's script says what the …",
              "hash": "e4d257270edf"
            }
          }
        ],
        "defense": "Docs only: what the unit adds is described where a reader looks first, the README's section on the plugin with its three required settings and the one rule for a root script, CONTRIBUTING's account of a plugin module and of the harness's helpers, and the CHANGELOG's entry under `## [Unreleased]`. The KDoc of the settings' root says that a block of another plugin can hold a required setting, with no change to its API.",
        "steps": [
          {
            "id": "prose",
            "what": "Write the README's, CONTRIBUTING's and the CHANGELOG's parts, and the KDoc of `SpartanBuildExtension`.",
            "files": [
              "README.md",
              "CONTRIBUTING.md",
              "CHANGELOG.md",
              "build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt"
            ],
            "check": "`./gradlew :build-base:compileKotlin :build-base:apiCheck` passes, and the prose's links resolve",
            "link": "plan.md#stage-prose"
          }
        ],
        "tests": [],
        "risks": [
          "The run times the README and CONTRIBUTING name for the nested-build sets hold only while the verification measures the same; the verification stage corrects them where it measures others."
        ],
        "source": "plan.md §8, §13",
        "link": "plan.md#8-documentation-impact"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The README gained the section \"The publishing plugin\", with its three required settings, `repository.url`, `pom.description` and `apiDocs.footer`, a table of every setting and its default, and the rule that a root script naming the plugin, or Dokka, names both plugins with `apply false`. The section also says what a script can still set, that the library's publication `maven` is the plugin's, and what a convention plugin of a library's own compiles; `CONTRIBUTING.md` says a plugin module takes `build-base` as `api`. Its bullet \"The API reference\" says that Dokka reads Java's own classes from the JDK that runs Gradle, so a library that uses the API of Java 21 needs Gradle on a JDK 21 or newer. Its bullet \"What is published\" says that `publishToMavenCentral` uploads and does not release, whatever Gradle property is set, and that `publishAndReleaseToMavenCentral` releases and waits until Central has validated the upload. The same bullet says that one build uploads all its modules as one deployment, which a release of any module releases whole, so a build that releases another module and uploads the library without its release fails before any task runs, and that with Gradle's isolated projects an upload without the release fails in any build of more than one project. The bullet \"The library's publication\" says that a module does not apply `com.vanniktech.maven.publish` as well, as the full plugin reads Gradle properties of its own.",
            "state": "amended"
          },
          {
            "text": "The CHANGELOG gained the entry for `build-publishing` under `## [Unreleased]`, which says that the plugin releases the library only with `publishAndReleaseToMavenCentral` and fails a build that could release it otherwise, and its `test-harness` entry names the two helpers that moved there.",
            "state": "amended"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "Two more bullets in the README's section on the publishing plugin, \"The library's publication\" and \"A convention of the library's own\", the first sentences of \"What a script can still set\", and a sentence in `CONTRIBUTING.md`",
            "why": "They document what the revised plan changed for a library's own scripts: the refusal of a script's own publication `maven` and `build-base` as `api`; the revised plan, section 8",
            "when": "Resolution of Quality Review 1: A library's own scripts"
          },
          {
            "what": "The README's bullet \"The API reference\" says which JDK Gradle has to run on",
            "why": "Quality Review 2 found that a library using a Java type newer than the JDK that runs Gradle compiles and then fails `check`, with nothing saying why, and Dokka has no setting for another JDK; the revised plan, section 8",
            "when": "Resolution of Quality Review 2: The address of a source link"
          },
          {
            "what": "The README's bullet \"What is published\" says that an upload does not release, and that a release waits for Central's validation",
            "why": "It documents the upload the revised plan changed after Quality Review 4; the revised plan, section 8",
            "when": "Resolution of Quality Review 4: An upload that does not release, and the repository's address"
          },
          {
            "what": "The README's bullet \"What is published\" gains the one upload of a build and when a build fails, the bullet \"The library's publication\" a paragraph on leaving out the Maven publish plugin's own id, and the CHANGELOG's entry for `build-publishing` says when the library is released",
            "why": "They document the one upload of a build that the revised plan added after Quality Review 5; the revised plan, section 8",
            "when": "Resolution of Quality Review 5: One upload for the build, and the in-memory project's gating check"
          }
        ]
      }
    },
    {
      "id": "published-output-checks",
      "group": "Left for later",
      "name": "The published-output checks",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The four checks of the design are not part of this unit. Only the checks block is attached here, as a shell; its settings, the checks and their wiring follow in #9.",
        "evidence": [
          "#1's `architecture.md:940-941` — this unit is the module without the checks, which the next unit adds",
          "#1's `consequences.md:163-164` — this unit attaches the checks block as a shell, and #9 fills it"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "checks-in-next-unit",
          "name": "The checks in the next unit, behind a shell block",
          "summary": "This unit leaves the checks out and attaches an empty checks block.",
          "verdict": "accepted",
          "why": "The block's shape is settled with the other three, and the checks land on their own with their tests.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The checks of the published output are left to the next unit, #9.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The checks of the published output ([#9][i9]). `checks` is a block without a setting. · Multiplatform modules ([#15][i15]), and Gradle plugin, version catalog and platform modules. They are refused (5.14). Support for each is an addition. · The root of a multi-module library ([#17][i17]): the aggregate API reference and its theme. The README has the one rule a root script needs. · A theme shipped with the framework ([#22][i22]), and values shared by a library's modules ([#21][i21]). Each module states the three required values, or a convention of the library's own does (5.1). · A library's …",
              "hash": "0c8469b29946"
            }
          }
        ],
        "defense": "The checks of the published output land with their own tests in the next unit. This unit creates the empty `checks` block and hands on what the checks need: the live collection of the publications, the library's publication made after the script, and the helpers that give a required setting its message.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md §4, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No check of the published output was built: `checks` was left a block of type `ChecksSettings` with no member, and the checks stay with #9, which is open.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin` and [#7][i7] `jvm-library-plugin` have landed, and this unit's seams with them are pinned to their code as built. What each later unit takes from this one is the parent's section 6; the values this unit fixes at each seam are in `plan.md` section 12.",
              "hash": "6bbb85738b12"
            }
          }
        ]
      }
    },
    {
      "id": "library-root-and-fixtures",
      "group": "Left for later",
      "name": "A library's root and its test fixtures",
      "where": "build-publishing/",
      "system": "publishing-plugin",
      "gap": {
        "kind": "missing",
        "summary": "The publishing plugin leaves out what a library's root builds and what it keeps from its publication. The root Dokka aggregate, its theme and the construction of an umbrella module stay in each library's root script, and nothing skips a module's test-fixtures variants from publication.",
        "evidence": [
          "#1's `architecture.md:224-226` — F3, the root of a multi-module library, which the plugins do not cover",
          "#1's `architecture.md:472-473` — the plugin does not own the root Dokka aggregate, nor a library's credentials and signing key",
          "#1's `consequences.md:171-176` — KotlinBottools#65 adds the skip of test-fixtures variants, which the publishing plugin has not"
        ],
        "source": "../architecture.md §4",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "leave-root-and-fixtures",
          "name": "Left to the libraries and their moves",
          "summary": "The root block a library writes is documented in the README; where the test-fixtures skip lives is settled in KotlinBottools' move.",
          "verdict": "accepted",
          "why": "The plugins configure one module each, and a setting for the skip can be added later without a break.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The root of a multi-module library, with its API reference and theme, is left to the library and to #17.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The checks of the published output ([#9][i9]). `checks` is a block without a setting. · Multiplatform modules ([#15][i15]), and Gradle plugin, version catalog and platform modules. They are refused (5.14). Support for each is an addition. · The root of a multi-module library ([#17][i17]): the aggregate API reference and its theme. The README has the one rule a root script needs. · A theme shipped with the framework ([#22][i22]), and values shared by a library's modules ([#21][i21]). Each module states the three required values, or a convention of the library's own does (5.1). · A library's …",
              "hash": "0c8469b29946"
            }
          },
          {
            "text": "A library that wants its test-fixtures variants kept out of its publication does so itself.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The checks of the published output ([#9][i9]). `checks` is a block without a setting. · Multiplatform modules ([#15][i15]), and Gradle plugin, version catalog and platform modules. They are refused (5.14). Support for each is an addition. · The root of a multi-module library ([#17][i17]): the aggregate API reference and its theme. The README has the one rule a root script needs. · A theme shipped with the framework ([#22][i22]), and values shared by a library's modules ([#21][i21]). Each module states the three required values, or a convention of the library's own does (5.1). · A library's …",
              "hash": "0c8469b29946"
            }
          }
        ],
        "defense": "The plugin configures one module at a time. The aggregate API reference of a multi-module library's root and its theme are #17's, and the README carries the one rule a root script needs. Test-fixtures variants are published where `java-test-fixtures` is applied, as the Maven publish plugin does, and a library that wants them skipped does so in its own move.",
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
            "text": "The plugin sets the theme and the footer on a module alone, and the root of a multi-module library stays with #17, which is open.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "Ten issues were opened from this unit's work. All but the eighth are for what it found outside its own scope: the first seven are among the issues below, the ninth is in section 6 and the last in section 7. The eighth is for one of this module's own tests, and is in section 8:",
              "hash": "e7320a269337"
            }
          },
          {
            "text": "No setting leaves a library's test-fixtures variants out: the publication keeps them where `java-test-fixtures` is applied, as the Maven publish plugin does.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "Ten issues were opened from this unit's work. All but the eighth are for what it found outside its own scope: the first seven are among the issues below, the ninth is in section 6 and the last in section 7. The eighth is for one of this module's own tests, and is in section 8:",
              "hash": "e7320a269337"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published: `build-publishing`, the framework's third published module, is built and tested here, and both version lines stay at `1.0.0-SNAPSHOT` until the first release. A library that applies the plugin publishes to Maven Central, signed, with its sources, its API reference and a POM from the settings, states three required values and drops its own two calls of the Maven publish plugin. The catalog moves to Dokka 2.3.1, and the two test helpers every plugin module needs move to `test-harness`.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`; the module's first release is #14's"
    },
    "downstream": [
      {
        "who": "`io.github.spartanlaboratories:build-publishing` and its plugin marker",
        "kind": "artifact",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "New, and not released before #14: Java 17 class files, a POM whose three runtime dependencies are `build-base` at the framework's version and the markers of Dokka 2.3.1 and of `com.vanniktech.maven.publish` 0.37.0, and a public API of seven settings types that a library can read and set and cannot create.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that applies the publishing plugin",
        "kind": "consumer",
        "system": "publishing-plugin",
        "effect": "additive",
        "summary": "Is published to Maven Central with every publication signed, a sources jar, Dokka's output as the javadoc jar and a POM from the settings, the same whichever plugin it applies first. Three settings are required, `check` generates the POM and the API reference, Dokka reads the sources at the Kotlin versions the library compiles at, and what its script sets in Dokka's, Gradle's or the Maven publish plugin's own block wins. Java's own classes Dokka takes from the JDK that runs Gradle, and not from the toolchain, so a type that JDK lacks fails the API reference and `check`. On a hit of the configuration cache the check of an upload without its release does not run again.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Anyone running the build",
        "kind": "operator",
        "system": "repository-build",
        "effect": "additive",
        "summary": "`./gradlew build` also compiles `build-publishing`, runs its gating, component and deterministic sets, 135 tests, its API check, the plugin's validation and detekt; `integrationTest` adds 30 tests in 27 nested builds, about a minute and a quarter, one of which fails at times (#40), and on the hosted runner the plugin-test job took 7 minutes 10 seconds where it took 5 minutes 32 seconds.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The version catalog and this repository's API reference",
        "kind": "system",
        "system": "version-catalog",
        "effect": "behaviour",
        "summary": "`gradle/libs.versions.toml` names Dokka 2.3.1 where it named 2.3.0, and `./gradlew dokkaGeneratePublicationHtml` renders pages for `build-base` and `build-publishing` with it.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`test-harness`",
        "kind": "system",
        "system": "test-harness",
        "effect": "additive",
        "summary": "Two new files in `com.spartanlabs.testing.support.build`: the repository's own files for a gating test, and `inMemoryProject`, which any module's tests may use.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-base` and `build-jvm-library`",
        "kind": "system",
        "system": "base-plugin",
        "effect": "none",
        "summary": "Their tests take the two helpers from the harness, and their own copies go; the KDoc of `SpartanBuildExtension` says that a block of another plugin can hold a required setting. The public API and its dump are the same.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#9 to #14, the later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The checks meet the empty `checks` block, the publications and the required-value helpers; the catalog's alias names this plugin; the acceptance tests take the cases tried by hand and a build that has no Kotlin Gradle plugin; the project site's index names `build-publishing`; and the first release freezes the plugin id, the four blocks with their settings and defaults, what `check` generates and the name of `dokkaGeneratePublicationHtml`.",
        "link": "consequences.md#4-sibling-units"
      }
    ],
    "adaptation": [
      {
        "who": "A library that moves onto the plugin",
        "system": "publishing-plugin",
        "need": "required",
        "compat": "notable",
        "summary": "It states the repository's address, the POM's description and the API reference's footer, and drops its own calls of `publishToMavenCentral()` and `signAllPublications()`, which now fail. Four things in its POM change, and the year it states stays only where it sets `pom.inceptionYear`.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A library's root script that names this plugin or Dokka",
        "system": "publishing-plugin",
        "need": "required",
        "compat": "notable",
        "summary": "It names both plugins of the framework beside them, with `apply false`; a root script that names this plugin alone fails with detekt's message.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A consumer whose list of allowed licences knows the long Apache name only",
        "system": null,
        "need": "required",
        "compat": "notable",
        "summary": "A library that moves publishes its licence as `Apache-2.0`; a list that compares names, not addresses, needs one more entry.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "MyGameServer",
        "system": null,
        "need": "required",
        "compat": "notable",
        "summary": "Its one module applies `kotlin-dsl`, which makes it a Gradle plugin module that the plugin refuses: the module drops `kotlin-dsl` before it applies the plugin.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "This repository's own modules",
        "system": "repository-build",
        "need": "none",
        "summary": "Nothing moves onto the plugin: `buildframework.publication` keeps publishing them, as a build cannot apply a plugin it is still building.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "The plugin id `io.github.spartanlaboratories.build.publishing`",
        "change": "added",
        "tier": "stable-core",
        "summary": "The id a library's build applies, frozen at the first release; the plugin class behind it is internal.",
        "system": "publishing-plugin",
        "link": "plan.md#519-stability-tiers"
      },
      {
        "surface": "The blocks `repository`, `pom`, `apiDocs` and `checks` of `spartanBuild`, and their seven settings types",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "The block names, the settings, their members and defaults, frozen at the first release; each type is an abstract class with an `internal` constructor, so a library reads and sets it and cannot create or subclass it.",
        "system": "publishing-plugin",
        "link": "plan.md#519-stability-tiers"
      },
      {
        "surface": "The task name `dokkaGeneratePublicationHtml`, and `check` generating the POM and the API reference",
        "change": "added",
        "tier": "stable-core",
        "summary": "Part of what the plugin does: taking either out, or adding a step that fails, is a change of the framework's surface.",
        "system": "publishing-plugin",
        "link": "plan.md#519-stability-tiers"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md",
    "changes": [
      {
        "what": "`integrationTest` runs this module's 30 tests in 27 nested builds, in about a minute and a quarter, where the plan counted 14 tests in 11 builds; a first run of the nested-build sets from an empty TestKit home takes five and a half to eleven minutes and fills about 1.3 GB, and the README and `CONTRIBUTING.md` give both numbers.",
        "why": "The integration set grew with the check of an upload without its release, its isolated-projects cases and its dry runs; the verification runs measured it.",
        "when": "At the landing, from the reconciled documents",
        "entry": "downstream.2",
        "system": "repository-build",
        "link": "final-implementation.md#verification"
      },
      {
        "what": "The plugin-test job took 7 minutes 10 seconds on the hosted runner with this module's sets, where about seven minutes were expected; the module's tests passed on Linux, and the job is not split.",
        "why": "The pull request's hosted run measured it and settled the plan's assumptions P2 and P3, both holding.",
        "when": "the pull request's hosted run",
        "entry": "downstream.2",
        "system": "repository-build",
        "link": "consequences.md#9-the-plans-assumptions"
      },
      {
        "what": "One of the module's integration tests, `BuildFeaturesIntegrationTest`'s `a build that does not upload to Maven Central creates neither task of the upload`, fails at times, and #40 follows it.",
        "why": "In one verification run from an empty TestKit home the class's first build printed none of the lines the test's premise reads; what keeps them out is not known.",
        "when": "At the landing, from the reconciled documents",
        "entry": "downstream.2",
        "system": "repository-build",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "what": "On a hit of the configuration cache the check of an upload without its release does not run again: the build reuses the task graph the check let through when the entry was stored.",
        "why": "No change has been found that alters what the check decides and still lets a build reuse that entry, and none is under test.",
        "when": "At the landing, from the reconciled documents",
        "entry": "downstream.1",
        "system": "publishing-plugin",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "what": "The acceptance tests (#12) also run the plugin in a build that has no Kotlin Gradle plugin, where it refuses the module with its own message.",
        "why": "No test of this module can show it: its test JVMs and its nested builds all have the Kotlin Gradle plugin on their class path.",
        "when": "At the landing, from the reconciled documents",
        "entry": "downstream.6",
        "link": "consequences.md#7-follow-ups-this-unit-leaves"
      }
    ],
    "dump": {
      "computed": {
        "base": "7e64a26",
        "merge": "007976c",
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
          "changed": true,
          "before": null,
          "after": {
            "lines": 43,
            "classes": 7,
            "members": 22
          },
          "classes": {
            "added": [
              "ApiDocsSettings",
              "ChecksSettings",
              "DeveloperSettings",
              "LicenseSettings",
              "OrganizationSettings",
              "PomSettings",
              "RepositorySettings"
            ],
            "removed": []
          },
          "members": {
            "added": 22,
            "removed": []
          },
          "addedKinds": {
            "abstract": 7
          },
          "seams": [
            {
              "name": "ApiDocsSettings",
              "kind": "abstract",
              "members": 3,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "ChecksSettings",
              "kind": "abstract",
              "members": 0,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "DeveloperSettings",
              "kind": "abstract",
              "members": 3,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "PomSettings.getDeveloper"
              ]
            },
            {
              "name": "LicenseSettings",
              "kind": "abstract",
              "members": 2,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "PomSettings.getLicense"
              ]
            },
            {
              "name": "OrganizationSettings",
              "kind": "abstract",
              "members": 2,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "PomSettings.getOrganization"
              ]
            },
            {
              "name": "PomSettings",
              "kind": "abstract",
              "members": 10,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            },
            {
              "name": "RepositorySettings",
              "kind": "abstract",
              "members": 2,
              "implementations": [],
              "takenBy": [],
              "returnedBy": []
            }
          ]
        }
      ]
    }
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-15T10:32:21Z",
    "added": [
      {
        "class": "InMemoryProjectsComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/InMemoryProjectsComponentTest.kt",
        "tests": 3,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 8,
          "at": "2026-12-15T06:30:19Z"
        }
      },
      {
        "class": "RepositoryFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/RepositoryFilesComponentTest.kt",
        "tests": 6,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "exact-tests",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 12,
          "at": "2026-12-15T10:09:49Z"
        }
      },
      {
        "class": "ApiDocsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
        "tests": 19,
        "rows": [
          "api-docs",
          "publishing-plugin-tests"
        ],
        "stage": "upload-and-address",
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "rows": [
          "settings-blocks",
          "publishing-plugin-tests"
        ],
        "stage": "plugin",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "PomComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PomComponentTest.kt",
        "tests": 14,
        "rows": [
          "pom",
          "publishing-plugin-tests"
        ],
        "stage": "outside-sources",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "PublicationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt",
        "tests": 15,
        "rows": [
          "publication",
          "platform-detection",
          "module-wiring",
          "publishing-plugin-tests"
        ],
        "stage": "exact-tests",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 12,
          "at": "2026-12-15T10:09:49Z"
        }
      },
      {
        "class": "UnsupportedModuleComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt",
        "tests": 7,
        "rows": [
          "unsupported-modules",
          "publishing-plugin-tests",
          "module-wiring"
        ],
        "stage": "source-address",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "FrameworkVersionDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/FrameworkVersionDeterministicTest.kt",
        "tests": 6,
        "rows": [
          "version-check",
          "publishing-plugin-tests"
        ],
        "stage": "plugin",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "GitHubRepositoryDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/GitHubRepositoryDeterministicTest.kt",
        "tests": 31,
        "rows": [
          "pom",
          "api-docs",
          "publishing-plugin-tests"
        ],
        "stage": "upload-and-address",
        "result": {
          "state": "passed",
          "passed": 31,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-15T04:37:16Z"
        }
      },
      {
        "class": "KotlinPluginDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/KotlinPluginDeterministicTest.kt",
        "tests": 2,
        "rows": [
          "unsupported-modules",
          "publishing-plugin-tests"
        ],
        "stage": "plugin",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/BuildVersionsGatingTest.kt",
        "tests": 1,
        "rows": [
          "version-check",
          "publishing-plugin-tests"
        ],
        "stage": "plugin",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt",
        "tests": 4,
        "rows": [
          "module-wiring",
          "publishing-plugin-tests"
        ],
        "stage": "library-scripts",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "TestEnvironmentGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestEnvironmentGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "plugin",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "plugin",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "FrameworkVersionIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/FrameworkVersionIntegrationTest.kt",
        "tests": 1,
        "rows": [
          "version-check",
          "publishing-plugin-tests"
        ],
        "stage": "plugin",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "ApiDocsIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ApiDocsIntegrationTest.kt",
        "tests": 3,
        "rows": [
          "api-docs",
          "publishing-plugin-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "api-docs",
          "publishing-plugin-tests",
          "module-wiring"
        ],
        "stage": "lazy-refusal",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 10,
          "at": "2026-12-15T08:15:01Z"
        }
      },
      {
        "class": "MissingSettingIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/MissingSettingIntegrationTest.kt",
        "tests": 4,
        "rows": [
          "settings-blocks",
          "pom",
          "api-docs",
          "publishing-plugin-tests"
        ],
        "stage": "outside-sources",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "PublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt",
        "tests": 3,
        "rows": [
          "publication",
          "platform-detection",
          "pom",
          "publishing-plugin-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "SettingsBlocksIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
        "tests": 2,
        "rows": [
          "settings-blocks",
          "publishing-plugin-tests"
        ],
        "stage": "customize-receiver",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 11,
          "at": "2026-12-15T09:07:36Z"
        }
      },
      {
        "class": "SigningIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SigningIntegrationTest.kt",
        "tests": 2,
        "rows": [
          "publication",
          "publishing-plugin-tests"
        ],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "RequiredSettingDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/RequiredSettingDeterministicTest.kt",
        "tests": 3,
        "rows": [
          "pom",
          "api-docs",
          "publishing-plugin-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        },
        "stage": "outside-sources"
      },
      {
        "class": "FilePathDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/FilePathDeterministicTest.kt",
        "tests": 6,
        "rows": [
          "api-docs",
          "publishing-plugin-tests"
        ],
        "stage": "outside-sources",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "PluginAppliesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "outside-sources",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 5,
          "at": "2026-12-15T02:53:12Z"
        }
      },
      {
        "class": "ReleaseIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt",
        "tests": 11,
        "rows": [
          "publication",
          "publishing-plugin-tests"
        ],
        "stage": "lazy-refusal",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 10,
          "at": "2026-12-15T08:15:01Z"
        }
      },
      {
        "class": "InMemoryProjectsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/InMemoryProjectsGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "shared-deployment",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 8,
          "at": "2026-12-15T06:30:19Z"
        }
      },
      {
        "class": "UploadWithoutReleaseDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UploadWithoutReleaseDeterministicTest.kt",
        "tests": 13,
        "rows": [
          "publication",
          "publishing-plugin-tests"
        ],
        "stage": "upload-repository",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 9,
          "at": "2026-12-15T07:26:33Z"
        }
      },
      {
        "class": "UploadWithoutReleaseGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/UploadWithoutReleaseGatingTest.kt",
        "tests": 1,
        "rows": [
          "publication",
          "publishing-plugin-tests"
        ],
        "stage": "upload-repository",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 9,
          "at": "2026-12-15T07:26:33Z"
        }
      },
      {
        "class": "SettingsBlocksGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/SettingsBlocksGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "exact-tests",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 12,
          "at": "2026-12-15T10:09:49Z"
        }
      },
      {
        "class": "RefusalsGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/RefusalsGatingTest.kt",
        "tests": 6,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "Quality Review 12 fixes",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 13,
          "at": "2026-12-15T10:30:37Z"
        }
      }
    ],
    "amended": [
      {
        "class": "DetektConventionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt",
        "tests": 13,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "SpartanBuildExtensionComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt",
        "tests": 9,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "TargetSeamComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt",
        "tests": 9,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "WriteDetektBaselineConfigComponentTest",
        "module": "build-base",
        "testSet": "component",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt",
        "tests": 2,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt",
        "tests": 4,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-base",
        "testSet": "gating",
        "path": "build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "ApiValidationComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt",
        "tests": 6,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "CompilerSettingsComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt",
        "tests": 17,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "TestSourceSetComponentTest",
        "module": "build-jvm-library",
        "testSet": "component",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt",
        "tests": 2,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "BuildVersionsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "PublishedPluginGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt",
        "tests": 4,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "TestSetsGatingTest",
        "module": "build-jvm-library",
        "testSet": "gating",
        "path": "build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "BuildLogicSourceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt",
        "tests": 6,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "BuildSupportGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
        "tests": 13,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "shared-deployment",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 6,
          "at": "2026-12-15T04:37:16Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "publishing-plugin-tests"
        ],
        "stage": "helpers"
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 15,
        "rows": [
          "module-wiring"
        ],
        "stage": "plugin"
      }
    ],
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-14",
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
  "notes": {},
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html",
    "4": "../4-test-harness/dashboard.html",
    "5": "../5-ci/dashboard.html",
    "6": "../6-base-plugin/dashboard.html",
    "7": "../7-jvm-library-plugin/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "publishing-plugin": "../../../dashboards/publishing-plugin/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html",
      "version-catalog": "../../../dashboards/version-catalog/index.html",
      "base-plugin": "../../../dashboards/base-plugin/index.html",
      "jvm-library-plugin": "../../../dashboards/jvm-library-plugin/index.html",
      "test-harness": "../../../dashboards/test-harness/index.html"
    }
  }
}
);
