/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 3,
  "slug": "3-repository-build",
  "folder": "docs/plans/1-jvm-build-framework/3-repository-build",
  "kind": "issue",
  "title": "The repository's own build",
  "issueTitle": "The repository's own build",
  "function": "Lays this repository's own Gradle build, which every later unit of #1 builds on: the Gradle 9.7.1 wrapper, the settings and root scripts, the two catalog files and an included, unpublished `build-logic` whose conventions for plugin modules, published modules and tests stand as separate plugins by concern. It declares the framework and markers version lines at `1.0.0-SNAPSHOT`, adds the root Dokka aggregate with the branding files, the licence, `CONTRIBUTING.md`, the root `CHANGELOG.md` and the README's first form, and publishes no module.",
  "status": "built",
  "sized": "2026-12-06T23:41:43Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-3-repository-build",
  "baseline": {
    "ref": "main",
    "sha": "94b440201a78ed71b0b494a1e8b4c3f5ac1b8d73",
    "date": "2026-12-06"
  },
  "asBuilt": {
    "sha": "bebeca74777aab6154a98a8f3538cf07c7affce2",
    "merge": "bebeca74777aab6154a98a8f3538cf07c7affce2",
    "pr": 24,
    "date": "2026-12-07",
    "at": "2026-12-07T18:31:43Z",
    "commits": [
      {
        "sha": "65c4a50",
        "at": "2026-12-07T00:26:37Z",
        "step": "research"
      },
      {
        "sha": "2bed2f1",
        "at": "2026-12-07T00:50:12Z",
        "step": "research"
      },
      {
        "sha": "82a30fb",
        "at": "2026-12-07T01:12:38Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "94b4402",
        "merge": "bebeca7",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 67,
        "add": 36012,
        "del": 768,
        "byKind": {
          "tests": {
            "files": 17,
            "add": 1803,
            "del": 0
          },
          "build": {
            "files": 23,
            "add": 1294,
            "del": 0
          },
          "documents": {
            "files": 14,
            "add": 2971,
            "del": 1
          },
          "boards": {
            "files": 13,
            "add": 29944,
            "del": 767
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 23,
          "add": 32602,
          "del": 768,
          "kinds": {
            "documents": 2659,
            "boards": 30711
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 17,
              "add": 32231,
              "del": 673,
              "kinds": {
                "documents": 2413,
                "boards": 30491
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 14,
                  "add": 28827,
                  "del": 559,
                  "kinds": {
                    "documents": 2413,
                    "boards": 26973
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 9,
                      "add": 21578,
                      "del": 0,
                      "kinds": {
                        "documents": 2402,
                        "boards": 19176
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dokka/",
              "files": 1,
              "add": 246,
              "del": 0,
              "kinds": {
                "documents": 246
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dokka/styles/",
                  "files": 1,
                  "add": 246,
                  "del": 0,
                  "kinds": {
                    "documents": 246
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 125,
              "del": 95,
              "kinds": {
                "boards": 220
              },
              "system": null
            },
            {
              "path": "docs/brand/",
              "files": 1,
              "add": 0,
              "del": 0,
              "kinds": {
                "documents": 0
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 29,
          "add": 2601,
          "del": 0,
          "kinds": {
            "tests": 1803,
            "build": 798
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 27,
              "add": 2403,
              "del": 0,
              "kinds": {
                "tests": 1803,
                "build": 600
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 17,
                  "add": 1803,
                  "del": 0,
                  "kinds": {
                    "tests": 1803
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 17,
                      "add": 1803,
                      "del": 0,
                      "kinds": {
                        "tests": 1803
                      },
                      "system": "repository-build"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 10,
                  "add": 600,
                  "del": 0,
                  "kinds": {
                    "build": 600
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 10,
                      "add": 600,
                      "del": 0,
                      "kinds": {
                        "build": 600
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
          "files": 4,
          "add": 41,
          "del": 0,
          "kinds": {
            "build": 41
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "gradle/wrapper/",
              "files": 2,
              "add": 10,
              "del": 0,
              "kinds": {
                "build": 10
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/dashboard.html",
          "add": 9935,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/plan.js",
          "add": 4622,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/plan.json",
          "add": 4619,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 2493,
          "del": 242,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 2373,
          "del": 158,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 2373,
          "del": 158,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 1154,
          "del": 52,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 1125,
          "del": 31,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 1125,
          "del": 31,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/plan.md",
          "add": 804,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/superseded/plan-2026-12-06.md",
          "add": 764,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
          "add": 316,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/research/projectbuilder-convention-tests.md",
          "add": 281,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "gradlew",
          "add": 248,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "docs/dokka/styles/dokka-styles.css",
          "add": 246,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
          "add": 241,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/final-implementation.md",
          "add": 229,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "LICENSE",
          "add": 202,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 179,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "add": 164,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/research/README.md",
          "add": 164,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 89,
          "del": 72,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/consequences.md",
          "add": 160,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
          "add": 149,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/NestedBuildTestsConventionComponentTest.kt",
          "add": 116,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
          "add": 110,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
          "add": 109,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
          "add": 108,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSetsExtension.kt",
          "add": 96,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetDeterministicTest.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionProjects.kt",
          "add": 90,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "gradlew.bat",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/KotlinJvmConventionComponentTest.kt",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts",
          "add": 66,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
          "add": 60,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/CatalogFile.kt",
          "add": 60,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSet.kt",
          "add": 59,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestKitHomeLock.kt",
          "add": 55,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetSelectionDeterministicTest.kt",
          "add": 54,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt",
          "add": 54,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": ".gitignore",
          "add": 43,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts",
          "add": 42,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryFiles.kt",
          "add": 30,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "repository-build"
        },
        {
          "path": "gradle.properties",
          "add": 29,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build.gradle.kts",
          "add": 28,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "repository-build"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 16,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 25,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 17,
        "add": 214,
        "del": 13
      }
    }
  },
  "systems": [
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
    "since": "2026-12-07T18:32:30Z",
    "updated": "2026-12-07T18:32:30Z",
    "detail": "Landed in PR #24.",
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
      "since": "2026-12-07T03:00:16Z"
    },
    "stages": [
      {
        "id": "repository-files",
        "name": "Repository files",
        "state": "done",
        "rows": [
          "wrapper",
          "settings-and-root",
          "catalogs",
          "version-lines"
        ],
        "brief": "The wrapper, the ignore and attribute rules, the root properties and the two catalogs are in place.",
        "kind": "work",
        "steps": [
          {
            "id": "wrapper",
            "name": "Copy the wrapper",
            "state": "done",
            "finished": "2026-12-07T02:09:29Z"
          },
          {
            "id": "ignore-rules",
            "name": "Write .gitignore and .gitattributes",
            "state": "done",
            "finished": "2026-12-07T02:09:53Z"
          },
          {
            "id": "properties",
            "name": "Write gradle.properties",
            "state": "done",
            "finished": "2026-12-07T02:10:07Z"
          },
          {
            "id": "catalogs",
            "name": "Write the two catalog files",
            "state": "done",
            "finished": "2026-12-07T02:10:20Z"
          }
        ],
        "started": "2026-12-07T02:07:38Z",
        "finished": "2026-12-07T02:10:33Z",
        "report": "The Gradle 9.7.1 wrapper is copied byte for byte from KotlinBottools with its distribution checksum; .gitignore keeps the build-output and editor blocks; gradle.properties declares group, the framework and markers version lines at 1.0.0-SNAPSHOT and the build switches, each commented; libs.versions.toml and build.versions.toml hold the pinned entries."
      },
      {
        "id": "build-skeleton",
        "name": "Build skeleton",
        "state": "done",
        "rows": [
          "settings-and-root",
          "build-logic",
          "dokka-aggregate"
        ],
        "brief": "The settings, the root script with the Dokka aggregate, and build-logic's build script with its generated constants exist.",
        "kind": "work",
        "steps": [
          {
            "id": "branding",
            "name": "Copy the branding files",
            "state": "done",
            "finished": "2026-12-07T02:10:56Z"
          },
          {
            "id": "settings",
            "name": "Write the two settings scripts",
            "state": "done",
            "finished": "2026-12-07T02:11:57Z"
          },
          {
            "id": "build-logic-build",
            "name": "Write build-logic's build script",
            "state": "done",
            "finished": "2026-12-07T02:13:05Z"
          },
          {
            "id": "root-build",
            "name": "Write the root build script",
            "state": "done",
            "finished": "2026-12-07T02:13:16Z"
          }
        ],
        "started": "2026-12-07T02:10:33Z",
        "finished": "2026-12-07T02:14:02Z",
        "report": "The branding files are in place with the stylesheet header naming this API reference; the root settings resolve from Maven Central alone with FAIL_ON_PROJECT_REPOS and include build-logic; build-logic's script carries the five plugin markers from the catalog, generates BuildVersions from the catalog entries and registers its gating, component and deterministic test tasks; the root script holds the Dokka aggregate with no module version and makes check run build-logic's check. ./gradlew help runs."
      },
      {
        "id": "spike",
        "name": "Spike",
        "state": "done",
        "rows": [
          "build-logic"
        ],
        "brief": "One in-memory project applies the carried plugins and evaluates, and the outcome fixes which assertions the convention tests keep.",
        "kind": "check",
        "steps": [
          {
            "id": "first-run",
            "name": "Run the skeleton build",
            "state": "done",
            "finished": "2026-12-07T02:14:51Z"
          },
          {
            "id": "spike-test",
            "name": "Apply the six plugins to one project and evaluate it",
            "state": "done",
            "finished": "2026-12-07T02:15:56Z"
          },
          {
            "id": "record",
            "name": "Note the task names and the outcomes",
            "state": "done",
            "finished": "2026-12-07T02:16:10Z"
          }
        ],
        "started": "2026-12-07T02:14:02Z",
        "finished": "2026-12-07T02:16:16Z",
        "report": "build-logic compiles with all five carried plugins resolved from Maven Central. One in-memory project applied a script plugin by id, java-gradle-plugin, the Kotlin JVM plugin, the publishing plugin's base plugin, Dokka with no plugin-mode property, detekt and the validator, took the Gradle-plugin platform, Maven Central and signing, and evaluated; the four internal reads all work. Assumptions U1, U2, U5, U6 and U9 hold, so no fallback is needed. The sources jar is sourcesJar, the javadoc jar dokkaJavadocJar and a signing task sign<Publication>Publication.",
        "result": "passed"
      },
      {
        "id": "helpers",
        "name": "Helpers",
        "state": "done",
        "rows": [
          "build-logic",
          "test-conventions",
          "catalogs",
          "version-lines"
        ],
        "brief": "The test-set, lock and publication helpers exist with their gating and deterministic tests.",
        "kind": "work",
        "steps": [
          {
            "id": "repository-build-constants",
            "name": "Write RepositoryBuild",
            "state": "done",
            "finished": "2026-12-07T02:18:45Z"
          },
          {
            "id": "test-set",
            "name": "Write TestSet and its tests",
            "state": "done",
            "finished": "2026-12-07T02:20:02Z"
          },
          {
            "id": "extension",
            "name": "Write TestSetsExtension",
            "state": "done",
            "finished": "2026-12-07T02:20:27Z"
          },
          {
            "id": "lock",
            "name": "Write the lock and the nested-build configuration",
            "state": "done",
            "finished": "2026-12-07T02:20:48Z"
          },
          {
            "id": "publication-defaults",
            "name": "Write the POM, Dokka and repository helpers",
            "state": "done",
            "finished": "2026-12-07T02:21:38Z"
          },
          {
            "id": "gating-tests",
            "name": "Write the catalog, root-file, branding and test-environment gating tests",
            "state": "done",
            "finished": "2026-12-07T02:23:16Z"
          }
        ],
        "ref": "plan.md#helpers-stage-helpers-package-comspartanlabsbuildlogic-under-build-logicsrcmainkotlincomspartanlabsbuildlogic",
        "started": "2026-12-07T02:16:16Z",
        "finished": "2026-12-07T02:23:22Z",
        "report": "The helpers in com.spartanlabs.buildlogic are written: RepositoryBuild's constants, the TestSet enum with selectedByTest, the testSets extension that registers a task per declared set and narrows test to the gated sets, the single-permit TestKit lock with the nested-build task configuration, and the POM, Dokka-theme and test-repository helpers. The gating set checks the catalogs, the root files and the branding, and the deterministic set checks the test sets and their selection; both pass."
      },
      {
        "id": "conventions",
        "name": "Conventions",
        "state": "done",
        "rows": [
          "build-logic",
          "plugin-module-convention",
          "published-module-convention",
          "test-conventions"
        ],
        "brief": "The five conventions exist, each with a component test class, and a gating test applies them together.",
        "kind": "work",
        "steps": [
          {
            "id": "kotlin-jvm",
            "name": "Write the Kotlin/JVM convention and its test",
            "state": "done",
            "finished": "2026-12-07T02:25:23Z"
          },
          {
            "id": "test-sets",
            "name": "Write the test-set convention and its test",
            "state": "done",
            "finished": "2026-12-07T02:26:30Z"
          },
          {
            "id": "nested-build-tests",
            "name": "Write the nested-build convention and its test",
            "state": "done",
            "finished": "2026-12-07T02:27:27Z"
          },
          {
            "id": "plugin-module",
            "name": "Write the plugin-module convention and its test",
            "state": "done",
            "finished": "2026-12-07T02:28:57Z"
          },
          {
            "id": "publication",
            "name": "Write the publication convention and its test",
            "state": "done",
            "finished": "2026-12-07T02:30:51Z"
          },
          {
            "id": "ids-gating",
            "name": "Write the convention-id gating test",
            "state": "done",
            "finished": "2026-12-07T02:32:08Z"
          },
          {
            "id": "apply-gating",
            "name": "Write the gating test of the conventions applied together"
          }
        ],
        "started": "2026-12-07T02:23:22Z",
        "finished": "2026-12-07T02:32:14Z",
        "report": "The five conventions are in build-logic: buildframework.kotlin-jvm, buildframework.test-sets, buildframework.nested-build-tests, buildframework.plugin-module and buildframework.publication, each applied by id in its own component test class on an in-memory project; the plugin-module project and the plugin-kind publication project are evaluated. The convention-id gating test pins the five ids, no group and no catalog read. build-logic's check passes with all gating, component and deterministic tests green; the throwaway spike test is deleted."
      },
      {
        "id": "prose",
        "name": "Prose",
        "state": "done",
        "rows": [
          "licence-changelog-readme",
          "version-lines"
        ],
        "brief": "The licence, the README, CONTRIBUTING and the changelog are written.",
        "kind": "work",
        "steps": [
          {
            "id": "licence",
            "name": "Add LICENSE",
            "state": "done",
            "finished": "2026-12-07T02:32:39Z"
          },
          {
            "id": "readme",
            "name": "Write the README's first form",
            "state": "done",
            "finished": "2026-12-07T02:33:20Z"
          },
          {
            "id": "contributing",
            "name": "Write CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-07T02:33:47Z"
          },
          {
            "id": "changelog",
            "name": "Write CHANGELOG.md",
            "state": "done",
            "finished": "2026-12-07T02:33:57Z"
          }
        ],
        "ref": "plan.md#prose-stage-prose",
        "started": "2026-12-07T02:32:14Z",
        "finished": "2026-12-07T02:34:08Z",
        "report": "LICENSE is the organization's Apache 2.0 text with the 2026 Spartan Laboratories copyright. The README gains its purpose, status, building and licence sections around the unchanged Documentation section; CONTRIBUTING.md gives the coding rules, the commands, the five conventions, the two catalogs, the commit scopes and the two version lines; CHANGELOG.md opens with an Unreleased Added entry for the repository's build."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "settings-and-root",
          "dokka-aggregate"
        ],
        "brief": "The build, its cache reuse, build-logic's check and the Dokka aggregate have been run and their outcomes recorded.",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "Run ./gradlew build",
            "state": "done",
            "finished": "2026-12-07T02:34:59Z"
          },
          {
            "id": "reuse",
            "name": "Run it again and see the configuration cache reused",
            "state": "done",
            "finished": "2026-12-07T02:35:14Z"
          },
          {
            "id": "build-logic-check",
            "name": "Run ./gradlew :build-logic:check",
            "state": "done",
            "finished": "2026-12-07T02:35:31Z"
          },
          {
            "id": "environment",
            "name": "Run it with an ORG_GRADLE_PROJECT_ variable changed and see the cache reused",
            "state": "done",
            "finished": "2026-12-07T02:36:11Z"
          },
          {
            "id": "dokka",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
            "state": "done",
            "finished": "2026-12-07T02:36:52Z"
          }
        ],
        "started": "2026-12-07T02:34:08Z",
        "finished": "2026-12-07T02:37:41Z",
        "report": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 2,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "Minor fixes",
          "state": "done",
          "finished": "2026-12-07T03:49:12Z",
          "report": "The test-set declaration snippet now carries its TestSet import, and build-logic's tests also cover the source link in a subproject, the declared sets' order, JUnit Platform on any Test task, a Kotlin module with no kind plugin, the environment filter in the component set's JVM, each test set's task and selection, and the .gitattributes rules and buildLibs import; ./gradlew build passes with 100 tests (gating 33, component 57, deterministic 10)."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-07T18:32:30Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-06T23:41:43Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-06T23:41:43Z",
          "ended": "2026-12-07T00:15:01Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-06T23:41:43Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-06T23:41:43Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-06T23:41:43Z"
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
              "text": "How far should this unit test its own build-logic conventions, given that no module applies them yet?",
              "options": [
                "Plain helpers only: the set names and selector, and the version-line readers",
                "The helpers plus one component test per convention on an in-memory project, with no nested build",
                "The above plus one nested-build integration test per convention over a sample project"
              ],
              "answer": null,
              "asked": "2026-12-07T00:15:01Z",
              "answered": "2026-12-07T00:19:34Z"
            },
            {
              "text": "Where is each version line's single declaration?",
              "options": [
                "Two entries in the root gradle.properties",
                "Two constants in one Kotlin file in build-logic"
              ],
              "answer": null,
              "asked": "2026-12-07T00:15:01Z",
              "answered": "2026-12-07T00:19:34Z"
            }
          ]
        },
        {
          "since": "2026-12-07T00:19:34Z",
          "ended": "2026-12-07T00:25:29Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-07T00:19:34Z"
          },
          "detail": "Resumed at the plan.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-06T23:41:43Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-06T23:41:43Z"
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
          "since": "2026-12-07T01:12:15Z",
          "ended": "2026-12-07T01:50:21Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-07T01:47:52Z"
          },
          "detail": "consequences.md records that nothing is published, the new build files and commands, the values this build fixes for each later unit, two neighbouring issues and seven follow-ups, and leaves the outcome of each assumption to be recorded when the build ends.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-06T23:41:43Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-06T23:41:43Z",
                "finished": "2026-12-07T01:16:18Z",
                "report": "The re-validation found the baseline unchanged and no sibling unit landed, so the plan is drafted against the parent architecture's contracts for every later unit."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-07T01:16:18Z",
                "finished": "2026-12-07T01:31:43Z",
                "report": "The draft lays out five conventions by concern in the included build logic, the wrapper, the two catalogs, the root scripts and documents, with a component test per convention and seven build stages ending in a check."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-07T01:31:43Z",
                "finished": "2026-12-07T01:43:53Z",
                "report": "The plan meets the parent design and every sibling unit at its seams; the check corrected a branch note, an error-handling reading and three seam descriptions in place, and turned the included-build assumption into a fact read from Gradle's own source.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-07T01:43:53Z",
                "finished": "2026-12-07T01:47:52Z",
                "report": "consequences.md records that nothing is published, the new build files and commands, the values this build fixes for each later unit, two neighbouring issues and seven follow-ups, and leaves the outcome of each assumption to be recorded when the build ends."
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-07T01:47:52Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Should the parent design's layout section get a dated note that the root build also applies the base plugin and its check runs build-logic's check, written when the plan documents are brought in line with the build?",
              "answer": null,
              "asked": "2026-12-07T01:50:21Z",
              "answered": "2026-12-07T02:05:13Z"
            }
          ]
        },
        {
          "since": "2026-12-07T02:05:13Z",
          "ended": "2026-12-07T02:05:13Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-12-07T02:05:13Z"
          },
          "detail": "Resumed at the plan.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-06T23:41:43Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-06T23:41:43Z",
                "finished": "2026-12-07T01:16:18Z",
                "report": "The re-validation found the baseline unchanged and no sibling unit landed, so the plan is drafted against the parent architecture's contracts for every later unit."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-07T01:16:18Z",
                "finished": "2026-12-07T01:31:43Z",
                "report": "The draft lays out five conventions by concern in the included build logic, the wrapper, the two catalogs, the root scripts and documents, with a component test per convention and seven build stages ending in a check."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-07T01:31:43Z",
                "finished": "2026-12-07T01:43:53Z",
                "report": "The plan meets the parent design and every sibling unit at its seams; the check corrected a branch note, an error-handling reading and three seam descriptions in place, and turned the included-build assumption into a fact read from Gradle's own source.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-07T01:43:53Z",
                "finished": "2026-12-07T01:47:52Z",
                "report": "consequences.md records that nothing is published, the new build files and commands, the values this build fixes for each later unit, two neighbouring issues and seven follow-ups, and leaves the outcome of each assumption to be recorded when the build ends."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-07T01:47:52Z",
                "finished": "2026-12-07T02:05:13Z",
                "report": "The plan for the repository build is accepted, with its five conventions, their component tests and both version lines in the root properties file."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-07T00:25:29Z",
          "ended": "2026-12-07T01:12:15Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-07T00:49:22Z"
          },
          "detail": "Research: verifying 1 finding.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-07T00:25:29Z",
              "research": "2026-12-07T00:26:10Z",
              "verification": "2026-12-07T00:49:22Z",
              "complete": "2026-12-07T01:12:15Z"
            }
          },
          "questions": [
            {
              "question": "projectbuilder-convention-tests",
              "rows": [
                "build-logic",
                "plugin-module-convention",
                "published-module-convention",
                "test-conventions"
              ],
              "findings": "research/projectbuilder-convention-tests.md",
              "state": "complete",
              "started": "2026-12-07T00:26:10Z",
              "returned": "2026-12-07T00:48:14Z"
            }
          ]
        }
      ],
      "branch": [
        {
          "since": "2026-12-07T02:05:13Z",
          "ended": "2026-12-07T02:07:38Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-07T02:05:13Z"
          },
          "detail": "The plan for the repository build is accepted, with its five conventions, their component tests and both version lines in the root properties file.",
          "branch": "feat/issue-3-repository-build"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-07T02:07:38Z",
          "ended": "2026-12-07T02:38:27Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-07T02:37:41Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
          "stages": [
            {
              "id": "repository-files",
              "name": "Repository files",
              "state": "done",
              "rows": [
                "wrapper",
                "settings-and-root",
                "catalogs",
                "version-lines"
              ],
              "brief": "The wrapper, the ignore and attribute rules, the root properties and the two catalogs are in place.",
              "kind": "work",
              "steps": [
                {
                  "id": "wrapper",
                  "name": "Copy the wrapper",
                  "state": "done",
                  "finished": "2026-12-07T02:09:29Z"
                },
                {
                  "id": "ignore-rules",
                  "name": "Write .gitignore and .gitattributes",
                  "state": "done",
                  "finished": "2026-12-07T02:09:53Z"
                },
                {
                  "id": "properties",
                  "name": "Write gradle.properties",
                  "state": "done",
                  "finished": "2026-12-07T02:10:07Z"
                },
                {
                  "id": "catalogs",
                  "name": "Write the two catalog files",
                  "state": "done",
                  "finished": "2026-12-07T02:10:20Z"
                }
              ],
              "started": "2026-12-07T02:07:38Z",
              "finished": "2026-12-07T02:10:33Z",
              "report": "The Gradle 9.7.1 wrapper is copied byte for byte from KotlinBottools with its distribution checksum; .gitignore keeps the build-output and editor blocks; gradle.properties declares group, the framework and markers version lines at 1.0.0-SNAPSHOT and the build switches, each commented; libs.versions.toml and build.versions.toml hold the pinned entries."
            },
            {
              "id": "build-skeleton",
              "name": "Build skeleton",
              "state": "done",
              "rows": [
                "settings-and-root",
                "build-logic",
                "dokka-aggregate"
              ],
              "brief": "The settings, the root script with the Dokka aggregate, and build-logic's build script with its generated constants exist.",
              "kind": "work",
              "steps": [
                {
                  "id": "branding",
                  "name": "Copy the branding files",
                  "state": "done",
                  "finished": "2026-12-07T02:10:56Z"
                },
                {
                  "id": "settings",
                  "name": "Write the two settings scripts",
                  "state": "done",
                  "finished": "2026-12-07T02:11:57Z"
                },
                {
                  "id": "build-logic-build",
                  "name": "Write build-logic's build script",
                  "state": "done",
                  "finished": "2026-12-07T02:13:05Z"
                },
                {
                  "id": "root-build",
                  "name": "Write the root build script",
                  "state": "done",
                  "finished": "2026-12-07T02:13:16Z"
                }
              ],
              "started": "2026-12-07T02:10:33Z",
              "finished": "2026-12-07T02:14:02Z",
              "report": "The branding files are in place with the stylesheet header naming this API reference; the root settings resolve from Maven Central alone with FAIL_ON_PROJECT_REPOS and include build-logic; build-logic's script carries the five plugin markers from the catalog, generates BuildVersions from the catalog entries and registers its gating, component and deterministic test tasks; the root script holds the Dokka aggregate with no module version and makes check run build-logic's check. ./gradlew help runs."
            },
            {
              "id": "spike",
              "name": "Spike",
              "state": "done",
              "rows": [
                "build-logic"
              ],
              "brief": "One in-memory project applies the carried plugins and evaluates, and the outcome fixes which assertions the convention tests keep.",
              "kind": "check",
              "steps": [
                {
                  "id": "first-run",
                  "name": "Run the skeleton build",
                  "state": "done",
                  "finished": "2026-12-07T02:14:51Z"
                },
                {
                  "id": "spike-test",
                  "name": "Apply the six plugins to one project and evaluate it",
                  "state": "done",
                  "finished": "2026-12-07T02:15:56Z"
                },
                {
                  "id": "record",
                  "name": "Note the task names and the outcomes",
                  "state": "done",
                  "finished": "2026-12-07T02:16:10Z"
                }
              ],
              "started": "2026-12-07T02:14:02Z",
              "finished": "2026-12-07T02:16:16Z",
              "report": "build-logic compiles with all five carried plugins resolved from Maven Central. One in-memory project applied a script plugin by id, java-gradle-plugin, the Kotlin JVM plugin, the publishing plugin's base plugin, Dokka with no plugin-mode property, detekt and the validator, took the Gradle-plugin platform, Maven Central and signing, and evaluated; the four internal reads all work. Assumptions U1, U2, U5, U6 and U9 hold, so no fallback is needed. The sources jar is sourcesJar, the javadoc jar dokkaJavadocJar and a signing task sign<Publication>Publication.",
              "result": "passed"
            },
            {
              "id": "helpers",
              "name": "Helpers",
              "state": "done",
              "rows": [
                "build-logic",
                "test-conventions",
                "catalogs",
                "version-lines"
              ],
              "brief": "The test-set, lock and publication helpers exist with their gating and deterministic tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "repository-build-constants",
                  "name": "Write RepositoryBuild",
                  "state": "done",
                  "finished": "2026-12-07T02:18:45Z"
                },
                {
                  "id": "test-set",
                  "name": "Write TestSet and its tests",
                  "state": "done",
                  "finished": "2026-12-07T02:20:02Z"
                },
                {
                  "id": "extension",
                  "name": "Write TestSetsExtension",
                  "state": "done",
                  "finished": "2026-12-07T02:20:27Z"
                },
                {
                  "id": "lock",
                  "name": "Write the lock and the nested-build configuration",
                  "state": "done",
                  "finished": "2026-12-07T02:20:48Z"
                },
                {
                  "id": "publication-defaults",
                  "name": "Write the POM, Dokka and repository helpers",
                  "state": "done",
                  "finished": "2026-12-07T02:21:38Z"
                },
                {
                  "id": "gating-tests",
                  "name": "Write the catalog, root-file and branding gating tests",
                  "state": "done",
                  "finished": "2026-12-07T02:23:16Z"
                }
              ],
              "ref": "plan.md#helpers-stage-helpers-package-comspartanlabsbuildlogic-under-build-logicsrcmainkotlincomspartanlabsbuildlogic",
              "started": "2026-12-07T02:16:16Z",
              "finished": "2026-12-07T02:23:22Z",
              "report": "The helpers in com.spartanlabs.buildlogic are written: RepositoryBuild's constants, the TestSet enum with selectedByTest, the testSets extension that registers a task per declared set and narrows test to the gated sets, the single-permit TestKit lock with the nested-build task configuration, and the POM, Dokka-theme and test-repository helpers. The gating set checks the catalogs, the root files and the branding, and the deterministic set checks the test sets and their selection; both pass."
            },
            {
              "id": "conventions",
              "name": "Conventions",
              "state": "done",
              "rows": [
                "build-logic",
                "plugin-module-convention",
                "published-module-convention",
                "test-conventions"
              ],
              "brief": "The five conventions exist, each with a component test class.",
              "kind": "work",
              "steps": [
                {
                  "id": "kotlin-jvm",
                  "name": "Write the Kotlin/JVM convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:25:23Z"
                },
                {
                  "id": "test-sets",
                  "name": "Write the test-set convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:26:30Z"
                },
                {
                  "id": "nested-build-tests",
                  "name": "Write the nested-build convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:27:27Z"
                },
                {
                  "id": "plugin-module",
                  "name": "Write the plugin-module convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:28:57Z"
                },
                {
                  "id": "publication",
                  "name": "Write the publication convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:30:51Z"
                },
                {
                  "id": "ids-gating",
                  "name": "Write the convention-id gating test",
                  "state": "done",
                  "finished": "2026-12-07T02:32:08Z"
                }
              ],
              "started": "2026-12-07T02:23:22Z",
              "finished": "2026-12-07T02:32:14Z",
              "report": "The five conventions are in build-logic: buildframework.kotlin-jvm, buildframework.test-sets, buildframework.nested-build-tests, buildframework.plugin-module and buildframework.publication, each applied by id in its own component test class on an in-memory project; the plugin-module project and the plugin-kind publication project are evaluated. The convention-id gating test pins the five ids, no group and no catalog read. build-logic's check passes with all gating, component and deterministic tests green; the throwaway spike test is deleted."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "licence-changelog-readme",
                "version-lines"
              ],
              "brief": "The licence, the README, CONTRIBUTING and the changelog are written.",
              "kind": "work",
              "steps": [
                {
                  "id": "licence",
                  "name": "Add LICENSE",
                  "state": "done",
                  "finished": "2026-12-07T02:32:39Z"
                },
                {
                  "id": "readme",
                  "name": "Write the README's first form",
                  "state": "done",
                  "finished": "2026-12-07T02:33:20Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-07T02:33:47Z"
                },
                {
                  "id": "changelog",
                  "name": "Write CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-07T02:33:57Z"
                }
              ],
              "ref": "plan.md#prose-stage-prose",
              "started": "2026-12-07T02:32:14Z",
              "finished": "2026-12-07T02:34:08Z",
              "report": "LICENSE is the organization's Apache 2.0 text with the 2026 Spartan Laboratories copyright. The README gains its purpose, status, building and licence sections around the unchanged Documentation section; CONTRIBUTING.md gives the coding rules, the commands, the five conventions, the two catalogs, the commit scopes and the two version lines; CHANGELOG.md opens with an Unreleased Added entry for the repository's build."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "settings-and-root",
                "dokka-aggregate"
              ],
              "brief": "The build, its cache reuse, build-logic's check and the Dokka aggregate have been run and their outcomes recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-07T02:34:59Z"
                },
                {
                  "id": "reuse",
                  "name": "Run it again and see the configuration cache reused",
                  "state": "done",
                  "finished": "2026-12-07T02:35:14Z"
                },
                {
                  "id": "build-logic-check",
                  "name": "Run ./gradlew :build-logic:check",
                  "state": "done",
                  "finished": "2026-12-07T02:35:31Z"
                },
                {
                  "id": "environment",
                  "name": "Run it with an ORG_GRADLE_PROJECT_ variable changed and see the cache reused",
                  "state": "done",
                  "finished": "2026-12-07T02:36:11Z"
                },
                {
                  "id": "dokka",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                  "state": "done",
                  "finished": "2026-12-07T02:36:52Z"
                }
              ],
              "started": "2026-12-07T02:34:08Z",
              "finished": "2026-12-07T02:37:41Z",
              "report": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
              "result": "passed"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "The plan's log line for a declared test set names the project path, but the extension's pinned constructor cannot read it. How is the gap closed?",
              "options": [
                "Revise the plan: add the project path to the extension's constructor and log it",
                "Accept the shorter log line that names the set only, recorded as a deviation"
              ],
              "answer": null,
              "asked": "2026-12-07T02:38:27Z",
              "answered": "2026-12-07T02:41:26Z"
            }
          ]
        },
        {
          "since": "2026-12-07T02:41:26Z",
          "ended": "2026-12-07T02:48:26Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-07T02:48:07Z",
            "note": "conventions reported done; Quality Review next"
          },
          "detail": "The testSets extension now takes the project's path, which buildframework.test-sets passes in, and each declared test set is logged with that path; ./gradlew build and ./gradlew :build-logic:check pass with all gating, component and deterministic tests green.",
          "stages": [
            {
              "id": "repository-files",
              "name": "Repository files",
              "state": "done",
              "rows": [
                "wrapper",
                "settings-and-root",
                "catalogs",
                "version-lines"
              ],
              "brief": "The wrapper, the ignore and attribute rules, the root properties and the two catalogs are in place.",
              "kind": "work",
              "steps": [
                {
                  "id": "wrapper",
                  "name": "Copy the wrapper",
                  "state": "done",
                  "finished": "2026-12-07T02:09:29Z"
                },
                {
                  "id": "ignore-rules",
                  "name": "Write .gitignore and .gitattributes",
                  "state": "done",
                  "finished": "2026-12-07T02:09:53Z"
                },
                {
                  "id": "properties",
                  "name": "Write gradle.properties",
                  "state": "done",
                  "finished": "2026-12-07T02:10:07Z"
                },
                {
                  "id": "catalogs",
                  "name": "Write the two catalog files",
                  "state": "done",
                  "finished": "2026-12-07T02:10:20Z"
                }
              ],
              "started": "2026-12-07T02:07:38Z",
              "finished": "2026-12-07T02:10:33Z",
              "report": "The Gradle 9.7.1 wrapper is copied byte for byte from KotlinBottools with its distribution checksum; .gitignore keeps the build-output and editor blocks; gradle.properties declares group, the framework and markers version lines at 1.0.0-SNAPSHOT and the build switches, each commented; libs.versions.toml and build.versions.toml hold the pinned entries."
            },
            {
              "id": "build-skeleton",
              "name": "Build skeleton",
              "state": "done",
              "rows": [
                "settings-and-root",
                "build-logic",
                "dokka-aggregate"
              ],
              "brief": "The settings, the root script with the Dokka aggregate, and build-logic's build script with its generated constants exist.",
              "kind": "work",
              "steps": [
                {
                  "id": "branding",
                  "name": "Copy the branding files",
                  "state": "done",
                  "finished": "2026-12-07T02:10:56Z"
                },
                {
                  "id": "settings",
                  "name": "Write the two settings scripts",
                  "state": "done",
                  "finished": "2026-12-07T02:11:57Z"
                },
                {
                  "id": "build-logic-build",
                  "name": "Write build-logic's build script",
                  "state": "done",
                  "finished": "2026-12-07T02:13:05Z"
                },
                {
                  "id": "root-build",
                  "name": "Write the root build script",
                  "state": "done",
                  "finished": "2026-12-07T02:13:16Z"
                }
              ],
              "started": "2026-12-07T02:10:33Z",
              "finished": "2026-12-07T02:14:02Z",
              "report": "The branding files are in place with the stylesheet header naming this API reference; the root settings resolve from Maven Central alone with FAIL_ON_PROJECT_REPOS and include build-logic; build-logic's script carries the five plugin markers from the catalog, generates BuildVersions from the catalog entries and registers its gating, component and deterministic test tasks; the root script holds the Dokka aggregate with no module version and makes check run build-logic's check. ./gradlew help runs."
            },
            {
              "id": "spike",
              "name": "Spike",
              "state": "done",
              "rows": [
                "build-logic"
              ],
              "brief": "One in-memory project applies the carried plugins and evaluates, and the outcome fixes which assertions the convention tests keep.",
              "kind": "check",
              "steps": [
                {
                  "id": "first-run",
                  "name": "Run the skeleton build",
                  "state": "done",
                  "finished": "2026-12-07T02:14:51Z"
                },
                {
                  "id": "spike-test",
                  "name": "Apply the six plugins to one project and evaluate it",
                  "state": "done",
                  "finished": "2026-12-07T02:15:56Z"
                },
                {
                  "id": "record",
                  "name": "Note the task names and the outcomes",
                  "state": "done",
                  "finished": "2026-12-07T02:16:10Z"
                }
              ],
              "started": "2026-12-07T02:14:02Z",
              "finished": "2026-12-07T02:16:16Z",
              "report": "build-logic compiles with all five carried plugins resolved from Maven Central. One in-memory project applied a script plugin by id, java-gradle-plugin, the Kotlin JVM plugin, the publishing plugin's base plugin, Dokka with no plugin-mode property, detekt and the validator, took the Gradle-plugin platform, Maven Central and signing, and evaluated; the four internal reads all work. Assumptions U1, U2, U5, U6 and U9 hold, so no fallback is needed. The sources jar is sourcesJar, the javadoc jar dokkaJavadocJar and a signing task sign<Publication>Publication.",
              "result": "passed"
            },
            {
              "id": "helpers",
              "name": "Helpers",
              "state": "done",
              "rows": [
                "build-logic",
                "test-conventions",
                "catalogs",
                "version-lines"
              ],
              "brief": "The test-set, lock and publication helpers exist with their gating and deterministic tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "repository-build-constants",
                  "name": "Write RepositoryBuild",
                  "state": "done",
                  "finished": "2026-12-07T02:18:45Z"
                },
                {
                  "id": "test-set",
                  "name": "Write TestSet and its tests",
                  "state": "done",
                  "finished": "2026-12-07T02:20:02Z"
                },
                {
                  "id": "extension",
                  "name": "Write TestSetsExtension",
                  "state": "done",
                  "finished": "2026-12-07T02:20:27Z"
                },
                {
                  "id": "lock",
                  "name": "Write the lock and the nested-build configuration",
                  "state": "done",
                  "finished": "2026-12-07T02:20:48Z"
                },
                {
                  "id": "publication-defaults",
                  "name": "Write the POM, Dokka and repository helpers",
                  "state": "done",
                  "finished": "2026-12-07T02:21:38Z"
                },
                {
                  "id": "gating-tests",
                  "name": "Write the catalog, root-file and branding gating tests",
                  "state": "done",
                  "finished": "2026-12-07T02:23:16Z"
                }
              ],
              "ref": "plan.md#helpers-stage-helpers-package-comspartanlabsbuildlogic-under-build-logicsrcmainkotlincomspartanlabsbuildlogic",
              "started": "2026-12-07T02:16:16Z",
              "finished": "2026-12-07T02:23:22Z",
              "report": "The helpers in com.spartanlabs.buildlogic are written: RepositoryBuild's constants, the TestSet enum with selectedByTest, the testSets extension that registers a task per declared set and narrows test to the gated sets, the single-permit TestKit lock with the nested-build task configuration, and the POM, Dokka-theme and test-repository helpers. The gating set checks the catalogs, the root files and the branding, and the deterministic set checks the test sets and their selection; both pass."
            },
            {
              "id": "conventions",
              "name": "Conventions",
              "state": "done",
              "rows": [
                "build-logic",
                "plugin-module-convention",
                "published-module-convention",
                "test-conventions"
              ],
              "brief": "The five conventions exist, each with a component test class.",
              "kind": "work",
              "steps": [
                {
                  "id": "kotlin-jvm",
                  "name": "Write the Kotlin/JVM convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:25:23Z"
                },
                {
                  "id": "test-sets",
                  "name": "Write the test-set convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:26:30Z"
                },
                {
                  "id": "nested-build-tests",
                  "name": "Write the nested-build convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:27:27Z"
                },
                {
                  "id": "plugin-module",
                  "name": "Write the plugin-module convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:28:57Z"
                },
                {
                  "id": "publication",
                  "name": "Write the publication convention and its test",
                  "state": "done",
                  "finished": "2026-12-07T02:30:51Z"
                },
                {
                  "id": "ids-gating",
                  "name": "Write the convention-id gating test",
                  "state": "done",
                  "finished": "2026-12-07T02:32:08Z"
                }
              ],
              "started": "2026-12-07T02:23:22Z",
              "finished": "2026-12-07T02:32:14Z",
              "report": "The five conventions are in build-logic: buildframework.kotlin-jvm, buildframework.test-sets, buildframework.nested-build-tests, buildframework.plugin-module and buildframework.publication, each applied by id in its own component test class on an in-memory project; the plugin-module project and the plugin-kind publication project are evaluated. The convention-id gating test pins the five ids, no group and no catalog read. build-logic's check passes with all gating, component and deterministic tests green; the throwaway spike test is deleted."
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "licence-changelog-readme",
                "version-lines"
              ],
              "brief": "The licence, the README, CONTRIBUTING and the changelog are written.",
              "kind": "work",
              "steps": [
                {
                  "id": "licence",
                  "name": "Add LICENSE",
                  "state": "done",
                  "finished": "2026-12-07T02:32:39Z"
                },
                {
                  "id": "readme",
                  "name": "Write the README's first form",
                  "state": "done",
                  "finished": "2026-12-07T02:33:20Z"
                },
                {
                  "id": "contributing",
                  "name": "Write CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-07T02:33:47Z"
                },
                {
                  "id": "changelog",
                  "name": "Write CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-07T02:33:57Z"
                }
              ],
              "ref": "plan.md#prose-stage-prose",
              "started": "2026-12-07T02:32:14Z",
              "finished": "2026-12-07T02:34:08Z",
              "report": "LICENSE is the organization's Apache 2.0 text with the 2026 Spartan Laboratories copyright. The README gains its purpose, status, building and licence sections around the unchanged Documentation section; CONTRIBUTING.md gives the coding rules, the commands, the five conventions, the two catalogs, the commit scopes and the two version lines; CHANGELOG.md opens with an Unreleased Added entry for the repository's build."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "settings-and-root",
                "dokka-aggregate"
              ],
              "brief": "The build, its cache reuse, build-logic's check and the Dokka aggregate have been run and their outcomes recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-07T02:34:59Z"
                },
                {
                  "id": "reuse",
                  "name": "Run it again and see the configuration cache reused",
                  "state": "done",
                  "finished": "2026-12-07T02:35:14Z"
                },
                {
                  "id": "build-logic-check",
                  "name": "Run ./gradlew :build-logic:check",
                  "state": "done",
                  "finished": "2026-12-07T02:35:31Z"
                },
                {
                  "id": "environment",
                  "name": "Run it with an ORG_GRADLE_PROJECT_ variable changed and see the cache reused",
                  "state": "done",
                  "finished": "2026-12-07T02:36:11Z"
                },
                {
                  "id": "dokka",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                  "state": "done",
                  "finished": "2026-12-07T02:36:52Z"
                }
              ],
              "started": "2026-12-07T02:34:08Z",
              "finished": "2026-12-07T02:37:41Z",
              "report": "./gradlew build passes from a clean build-logic, its root check running build-logic's gating, component and deterministic sets, all green; the second run reuses the configuration cache, as do two runs with different ORG_GRADLE_PROJECT_ values; ./gradlew :build-logic:check passes; ./gradlew dokkaGeneratePublicationHtml runs with no member module and no module version and writes an empty aggregate. Every assumption holds; the JDK 21 found here was auto-provisioned earlier, which Gradle 9.7.1 reports as deprecated.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-07T02:48:26Z",
          "ended": "2026-12-07T03:00:16Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-07T02:48:26Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-07",
              "at": "2026-12-07T03:00:16Z",
              "findings": {
                "test": 11,
                "code": 2
              },
              "severity": {
                "minor": 9,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/3-repository-build/ca070e8d/tests/index.html",
              "note": "Changes requested on 13 findings, 11 on the tests and 2 on the code, 9 of them minor. They touch eight Rows: the conventions for tests, the published-module and plugin-module conventions, the included build logic, the settings and root scripts, the Dokka aggregate, the two version lines, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 73 passed (21 gating, 42 component, 10 deterministic). The plan is re-passed first, then the fixes, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-07T03:34:18Z",
          "ended": "2026-12-07T03:46:38Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-07T03:34:18Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-07",
              "at": "2026-12-07T03:46:38Z",
              "findings": {
                "test": 7,
                "code": 1
              },
              "severity": {
                "minor": 8,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/3-repository-build/949b5d33/tests/index.html",
              "note": "Changes requested on 8 findings, 7 on the tests and 1 on the code, all of them minor. They touch seven Rows: the Gradle wrapper, the settings and root scripts, the included build logic, the convention for a published module, the conventions for tests, the Dokka aggregate, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 91 passed (30 gating, 51 component, 10 deterministic). The minor fixes are made on the spot, then the Document step, with no additional review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-07T03:00:16Z",
          "ended": "2026-12-07T03:34:18Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-07T03:33:41Z",
            "note": "3 of 3 sub-steps done"
          },
          "detail": "Every Dokka source set now links the module's src directory to its folder on GitHub, build-logic's test tasks plant an ORG_GRADLE_PROJECT_ canary before their environment filter and a marker after it, and two new gating tests check the test JVMs' environment and apply the conventions together in the three module shapes; ./gradlew build passes with 91 tests (gating 30, component 51, deterministic 10).",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Test and documentation fixes",
                "state": "done",
                "finished": "2026-12-07T03:07:47Z",
                "report": "The review's test and documentation fixes are in: the declaration's documentation matches the plan, and the component, gating and deterministic tests cover the source links, the root-relative paths, the root build files and every task description."
              },
              {
                "name": "Plan re-pass",
                "state": "done",
                "started": "2026-12-07T03:07:47Z",
                "finished": "2026-12-07T03:33:41Z",
                "report": "Every Dokka source set now links the module's src directory to its folder on GitHub, build-logic's test tasks plant an ORG_GRADLE_PROJECT_ canary before their environment filter and a marker after it, and two new gating tests check the test JVMs' environment and apply the conventions together in the three module shapes; ./gradlew build passes with 91 tests (gating 30, component 51, deterministic 10)."
              },
              {
                "name": "Build the re-passed plan",
                "state": "done",
                "finished": "2026-12-07T03:33:41Z",
                "report": "Every Dokka source set now links the module's src directory to its folder on GitHub, build-logic's test tasks plant an ORG_GRADLE_PROJECT_ canary before their environment filter and a marker after it, and two new gating tests check the test JVMs' environment and apply the conventions together in the three module shapes; ./gradlew build passes with 91 tests (gating 30, component 51, deterministic 10)."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-07",
              "at": "2026-12-07T03:00:16Z",
              "findings": {
                "test": 11,
                "code": 2
              },
              "severity": {
                "minor": 9,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/3-repository-build/ca070e8d/tests/index.html",
              "note": "Changes requested on 13 findings, 11 on the tests and 2 on the code, 9 of them minor. They touch eight Rows: the conventions for tests, the published-module and plugin-module conventions, the included build logic, the settings and root scripts, the Dokka aggregate, the two version lines, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 73 passed (21 gating, 42 component, 10 deterministic). The plan is re-passed first, then the fixes, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-07T03:46:38Z",
          "ended": "2026-12-07T03:50:42Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-07T03:49:12Z",
            "note": "1 of 1 sub-step done"
          },
          "detail": "The test-set declaration snippet now carries its TestSet import, and build-logic's tests also cover the source link in a subproject, the declared sets' order, JUnit Platform on any Test task, a Kotlin module with no kind plugin, the environment filter in the component set's JVM, each test set's task and selection, and the .gitattributes rules and buildLibs import; ./gradlew build passes with 100 tests (gating 33, component 57, deterministic 10).",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Minor fixes",
                "state": "done",
                "finished": "2026-12-07T03:49:12Z",
                "report": "The test-set declaration snippet now carries its TestSet import, and build-logic's tests also cover the source link in a subproject, the declared sets' order, JUnit Platform on any Test task, a Kotlin module with no kind plugin, the environment filter in the component set's JVM, each test set's task and selection, and the .gitattributes rules and buildLibs import; ./gradlew build passes with 100 tests (gating 33, component 57, deterministic 10)."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-07",
              "at": "2026-12-07T03:46:38Z",
              "findings": {
                "test": 7,
                "code": 1
              },
              "severity": {
                "minor": 8,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/3-repository-build/949b5d33/tests/index.html",
              "note": "Changes requested on 8 findings, 7 on the tests and 1 on the code, all of them minor. They touch seven Rows: the Gradle wrapper, the settings and root scripts, the included build logic, the convention for a published module, the conventions for tests, the Dokka aggregate, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 91 passed (30 gating, 51 component, 10 deterministic). The minor fixes are made on the spot, then the Document step, with no additional review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-07T03:50:42Z",
          "ended": "2026-12-07T18:30:58Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-07T18:25:47Z",
            "note": "7 of 7 tasks done"
          },
          "detail": "Document: 7 of 7 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-07T03:52:26Z",
                "finished": "2026-12-07T04:13:12Z",
                "report": "The documentation check found twelve gaps, all in the code's comments and KDoc and none in the Dokka configuration; they are being applied."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-07T04:13:12Z",
                "finished": "2026-12-07T04:40:44Z",
                "report": "The comments and KDoc now match the code: every gap found in them is closed, with no executable line changed, and the same 100 tests pass. The API reference build is being checked."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-07T04:40:44Z",
                "finished": "2026-12-07T04:42:20Z",
                "report": "The API reference task, dokkaGeneratePublicationHtml, completes with no warning; the aggregate has no module yet, so it writes no page. The plan documents are being brought in line with the build."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-07T04:42:20Z",
                "finished": "2026-12-07T05:00:04Z",
                "report": "The plan documents now match the build: the as-built record states the final build with its seven departures from the plan, the consequences name two known gaps more and what the later units must keep to, and the parent design carries its dated correction. The README and the CHANGELOG are being checked against the build."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-07T05:00:04Z",
                "finished": "2026-12-07T05:05:06Z",
                "report": "The README now says the API reference command writes no page until a module is in the build, and the CHANGELOG entry names the README's new parts; both changes are recorded in the as-built record as departures from the plan."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-07T05:05:40Z",
                "finished": "2026-12-07T18:22:28Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-07T18:22:28Z",
                "finished": "2026-12-07T18:25:47Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-07T18:30:58Z",
          "ended": "2026-12-07T18:31:28Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-07T18:30:58Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-07T18:31:28Z",
          "ended": "2026-12-07T18:32:30Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-07T18:32:20Z"
          },
          "detail": "Landed in PR #24."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-07",
        "at": "2026-12-07T03:00:16Z",
        "findings": {
          "test": 11,
          "code": 2
        },
        "severity": {
          "minor": 9,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/3-repository-build/ca070e8d/tests/index.html",
        "note": "Changes requested on 13 findings, 11 on the tests and 2 on the code, 9 of them minor. They touch eight Rows: the conventions for tests, the published-module and plugin-module conventions, the included build logic, the settings and root scripts, the Dokka aggregate, the two version lines, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 73 passed (21 gating, 42 component, 10 deterministic). The plan is re-passed first, then the fixes, then Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-07",
        "at": "2026-12-07T03:46:38Z",
        "findings": {
          "test": 7,
          "code": 1
        },
        "severity": {
          "minor": 8,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/3-repository-build/949b5d33/tests/index.html",
        "note": "Changes requested on 8 findings, 7 on the tests and 1 on the code, all of them minor. They touch seven Rows: the Gradle wrapper, the settings and root scripts, the included build logic, the convention for a published module, the conventions for tests, the Dokka aggregate, and the licence, CHANGELOG and README. The test check ran every test of the build logic and all 91 passed (30 gating, 51 component, 10 deterministic). The minor fixes are made on the spot, then the Document step, with no additional review."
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
        "text": "How far should this unit test its own build-logic conventions, given that no module applies them yet?",
        "options": [
          "Plain helpers only: the set names and selector, and the version-line readers",
          "The helpers plus one component test per convention on an in-memory project, with no nested build",
          "The above plus one nested-build integration test per convention over a sample project"
        ],
        "answer": null,
        "asked": "2026-12-07T00:15:01Z",
        "answered": "2026-12-07T00:19:34Z"
      },
      {
        "step": "plan",
        "text": "Where is each version line's single declaration?",
        "options": [
          "Two entries in the root gradle.properties",
          "Two constants in one Kotlin file in build-logic"
        ],
        "answer": null,
        "asked": "2026-12-07T00:15:01Z",
        "answered": "2026-12-07T00:19:34Z"
      },
      {
        "step": "plan",
        "text": "Should the parent design's layout section get a dated note that the root build also applies the base plugin and its check runs build-logic's check, written when the plan documents are brought in line with the build?",
        "answer": null,
        "asked": "2026-12-07T01:50:21Z",
        "answered": "2026-12-07T02:05:13Z"
      },
      {
        "step": "implementation",
        "text": "The plan's log line for a declared test set names the project path, but the extension's pinned constructor cannot read it. How is the gap closed?",
        "options": [
          "Revise the plan: add the project path to the extension's constructor and log it",
          "Accept the shorter log line that names the set only, recorded as a deviation"
        ],
        "answer": null,
        "asked": "2026-12-07T02:38:27Z",
        "answered": "2026-12-07T02:41:26Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-07T00:15:01Z",
        "ended": "2026-12-07T00:19:34Z",
        "by": "halted"
      },
      {
        "step": "plan",
        "since": "2026-12-07T01:50:21Z",
        "ended": "2026-12-07T02:05:13Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-12-07T02:38:27Z",
        "ended": "2026-12-07T02:41:26Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-07T03:52:26Z",
          "finished": "2026-12-07T04:13:12Z",
          "report": "The documentation check found twelve gaps, all in the code's comments and KDoc and none in the Dokka configuration; they are being applied."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-07T04:13:12Z",
          "finished": "2026-12-07T04:40:44Z",
          "report": "The comments and KDoc now match the code: every gap found in them is closed, with no executable line changed, and the same 100 tests pass. The API reference build is being checked."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-07T04:40:44Z",
          "finished": "2026-12-07T04:42:20Z",
          "report": "The API reference task, dokkaGeneratePublicationHtml, completes with no warning; the aggregate has no module yet, so it writes no page. The plan documents are being brought in line with the build."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-07T04:42:20Z",
          "finished": "2026-12-07T05:00:04Z",
          "report": "The plan documents now match the build: the as-built record states the final build with its seven departures from the plan, the consequences name two known gaps more and what the later units must keep to, and the parent design carries its dated correction. The README and the CHANGELOG are being checked against the build."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-07T05:00:04Z",
          "finished": "2026-12-07T05:05:06Z",
          "report": "The README now says the API reference command writes no page until a module is in the build, and the CHANGELOG entry names the README's new parts; both changes are recorded in the as-built record as departures from the plan."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-07T05:05:40Z",
          "finished": "2026-12-07T18:22:28Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-07T18:22:28Z",
          "finished": "2026-12-07T18:25:47Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-07",
      "ref": "research/README.md#verification-results",
      "note": "This unit's own research, on testing each of `build-logic`'s conventions by applying it by id to an in-memory project: one component test class per convention, evaluating the project only for a plugin module's publication and one test of the late hooks, with no convention reading a version catalog from the project. 28 of its 29 sourced claims held in full or in part; every other point stands on the parent's research."
    },
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-06",
      "ref": "../architecture.md#2-current-state",
      "note": "The parent's verified research and its architecture's current state: at the baseline the repository holds a README and its boards, and nothing is built."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit first in the landing order, its scope, the layout of the repository build and the alternatives it weighed for it."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-07",
      "ref": "plan.md",
      "note": "The plan for the repository's own build: the wrapper, the settings and the two catalog files, five conventions in `build-logic`, each with a component test on an in-memory project, the Dokka aggregate, both version lines in the root properties file, and the first prose. No module is published."
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-07",
      "ref": "plan.md",
      "note": "The plan and this unit's research add options to five Rows: how the conventions are tested, where the repositories are declared, which publishing plugin the convention applies, how detekt reads the framework's baseline, and where the version lines are declared."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-07",
      "ref": "PR #24",
      "note": "merged as bebeca7"
    }
  ],
  "trail": [
    {
      "date": "2026-12-06",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (the answers to two questions on how far the build's own conventions are tested and where the two version lines are declared)"
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research started: `projectbuilder-convention-tests`"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research returned: `projectbuilder-convention-tests`",
      "ref": "research/projectbuilder-convention-tests.md"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Verification started: 1 finding"
    },
    {
      "date": "2026-12-07",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The re-validation found the baseline unchanged and no sibling unit landed, so the plan is drafted against the parent architecture's contracts for every later unit."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft lays out five conventions by concern in the included build logic, the wrapper, the two catalogs, the root scripts and documents, with a component test per convention and seven build stages ending in a check."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan meets the parent design and every sibling unit at its seams; the check corrected a branch note, an error-handling reading and three seam descriptions in place, and turned the included-build assumption into a fact read from Gradle's own source."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records that nothing is published, the new build files and commands, the values this build fixes for each later unit, two neighbouring issues and seven follow-ups, and leaves the outcome of each assumption to be recorded when the build ends."
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (a decision on a dated note in the parent design's layout section about the root build's check)"
    },
    {
      "date": "2026-12-07",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Branch `feat/issue-3-repository-build` cut; implementation starts at repository-files"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "repository-files done; build-skeleton current: Build skeleton"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "build-skeleton done; spike current: Spike"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "spike done; helpers current: Helpers"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "helpers done; conventions current: Conventions"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "conventions done; prose current: Prose"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "prose done; verification current: Verification"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Halted at implementation: waiting on you (a decision on the test-set declaration's log line, which the plan says names the project path while the pinned constructor gives no way to read it)"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Quality Review 1: changes requested, 13 findings (9 minor, 4 other; 11 test, 2 code)"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Resolution: 1 sub-step done; Plan re-pass current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Resolution: 3 sub-steps done; every sub-step done"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Quality Review 2: changes requested, 8 findings (8 minor; 7 test, 1 code)"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 sub-step done; every sub-step done"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: 0 of 7 tasks done"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: 5 of 7 tasks done"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-07",
      "column": "built",
      "label": "Landed in PR #24, merge bebeca7",
      "ref": "PR #24"
    }
  ],
  "rows": [
    {
      "id": "wrapper",
      "group": "Code",
      "name": "The Gradle wrapper",
      "system": "repository-build",
      "where": "gradlew, gradle/wrapper/",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no Gradle wrapper, so nothing in it can be built. The framework's plugins are meant to work on Gradle 9.7.1, the version the organization's libraries build with, and every later unit runs its build and tests on the wrapper this unit lays.",
        "evidence": [
          "`README.md:1-6` — the baseline's only file outside `docs/`: a title and the two board pointers; no `gradlew`, `gradlew.bat` or `gradle/wrapper/`",
          "#1's `architecture.md:63-64` — the plugins work on Gradle 9.7.1, which KotlinBottools, WebTools, MyGameTools and MyGameServer build with, and are tested on it",
          "#1's `architecture.md:906` — unit 1's scope opens with the Gradle 9.7.1 wrapper"
        ],
        "source": "../architecture.md §1, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "gradle-9-7-1",
          "name": "The Gradle 9.7.1 wrapper",
          "summary": "The wrapper pins the Gradle the plugins are built and tested on; later 9.x releases are meant to work and are not refused.",
          "verdict": "accepted",
          "why": "It is the Gradle the organization's libraries build with, and the Kotlin Gradle plugin 2.5.0 the plugins carry documents support for Gradle 8.14 to 9.8.1.",
          "source": "../architecture.md §1, §2",
          "link": "../architecture.md#1-requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The repository builds on the Gradle 9.7.1 wrapper, copied byte for byte from KotlinBottools with its distribution checksum.",
            "ref": "plan.md#build-files-stage-repository-files-and-build-skeleton",
            "excerpt": {
              "ref": "plan.md#build-files-stage-repository-files-and-build-skeleton",
              "heading": "Build files (stage `repository-files` and `build-skeleton`)",
              "paragraph": "",
              "hash": "54548a2d9058"
            }
          },
          {
            "text": "`.gitattributes` keeps `gradlew` at LF line endings and `gradlew.bat` at CRLF.",
            "ref": "plan.md#build-files-stage-repository-files-and-build-skeleton",
            "excerpt": {
              "ref": "plan.md#build-files-stage-repository-files-and-build-skeleton",
              "heading": "Build files (stage `repository-files` and `build-skeleton`)",
              "paragraph": "",
              "hash": "54548a2d9058"
            }
          }
        ],
        "defense": "Build files only. The wrapper is copied, not written, so the repository runs the same Gradle 9.7.1 with the same distribution checksum as the library it comes from. The line endings are pinned so that both scripts still run after a checkout on Windows.",
        "steps": [
          {
            "id": "repository-files",
            "what": "Copy the wrapper byte for byte from KotlinBottools, and write `.gitattributes` and `.gitignore`.",
            "files": [
              "gradlew",
              "gradlew.bat",
              "gradle/wrapper/gradle-wrapper.properties",
              "gradle/wrapper/gradle-wrapper.jar",
              ".gitattributes",
              ".gitignore"
            ],
            "check": "`./gradlew help` starts the build",
            "link": "plan.md#build-files-stage-repository-files-and-build-skeleton"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`: the wrapper properties name Gradle 9.7.1 and a distribution checksum"
        ],
        "risks": [
          "A copy made on Windows loses `gradlew`'s execute bit; it is set in the index when committed."
        ],
        "source": "plan.md §1, §6, §9",
        "link": "plan.md#build-files-stage-repository-files-and-build-skeleton"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The Gradle 9.7.1 wrapper is KotlinBottools' at `84ed6ea`, byte for byte, with the distribution checksum the plan names; `gradle-wrapper.jar` has the plan's SHA-256.",
            "state": "as-planned",
            "ref": "final-implementation.md#repository-files",
            "excerpt": {
              "ref": "final-implementation.md#repository-files",
              "heading": "Repository files",
              "paragraph": "The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names. · `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks, with two comments of its own in the first (deviation 7): one above `!gradle/wrapper/gradle-wrapper.jar`, saying the wrapper's jar is not ignored where a wider rule ignores jars, and one above the negations under `src/main` and `src/test`, saying a directory named `build`, `out` or `bin` there is a source package, not …",
              "hash": "5297f7a7d3d0"
            }
          },
          {
            "text": "`.gitattributes` holds the plan's five lines, `gradlew text eol=lf` and `*.bat text eol=crlf` among them.",
            "state": "as-planned",
            "ref": "final-implementation.md#repository-files",
            "excerpt": {
              "ref": "final-implementation.md#repository-files",
              "heading": "Repository files",
              "paragraph": "The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names. · `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks, with two comments of its own in the first (deviation 7): one above `!gradle/wrapper/gradle-wrapper.jar`, saying the wrapper's jar is not ignored where a wider rule ignores jars, and one above the negations under `src/main` and `src/test`, saying a directory named `build`, `out` or `bin` there is a source package, not …",
              "hash": "5297f7a7d3d0"
            }
          }
        ],
        "files": [
          "gradlew",
          "gradlew.bat",
          "gradle/wrapper/gradle-wrapper.properties",
          "gradle/wrapper/gradle-wrapper.jar",
          ".gitattributes",
          ".gitignore"
        ]
      }
    },
    {
      "id": "settings-and-root",
      "group": "Code",
      "name": "The settings and root scripts",
      "system": "repository-build",
      "where": "settings.gradle.kts, build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "There is no settings script and no root build script. Nothing includes `build-logic` or the modules, no repository is declared, and there is no root project to hold the Dokka aggregate and the plugin classpath.",
        "evidence": [
          "`README.md:1-6` — the baseline holds no `settings.gradle.kts` and no `build.gradle.kts`",
          "#1's `architecture.md:239-240` — the settings include `build-logic` and the modules, with Maven Central only; the root holds the Dokka aggregate and the plugin classpath, nothing else",
          "#1's `architecture.md:258-259` — every published module is a project of the root build, because a release names its modules as `:module:task` in one invocation of the root build"
        ],
        "source": "../architecture.md §5",
        "link": "../architecture.md#5-the-repositorys-layout",
        "detail": "This unit's own research checked on 2026-12-07 that Maven Central serves the plugin markers of the five plugins the build carries, at the catalog's versions, so the root build resolves its plugins from Maven Central alone ([where the plugins resolve from](research/README.md#what-the-organizations-repositories-already-do))."
      },
      "options": [
        {
          "id": "root-build-projects",
          "name": "Every module a project of the root build",
          "summary": "The settings include `build-logic` as an included build and every module as a project of the root build, resolving from Maven Central only.",
          "verdict": "accepted",
          "why": "A release names its modules as `:module:task` in one invocation of the root build, which an included build's modules cannot be.",
          "source": "../architecture.md §5",
          "link": "../architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "project-repositories",
          "name": "Repositories declared in each project",
          "summary": "Each project, or a convention, declares `mavenCentral()` itself, as KotlinBottools' conventions do.",
          "verdict": "declined",
          "why": "Maven Central is the only repository this build may resolve from; `FAIL_ON_PROJECT_REPOS` turns a repository added in a project into a failure instead of a second source of artifacts.",
          "wins": "Where a plugin adds a project repository of its own, as the Kotlin plugin's JavaScript target does for Node and Yarn.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Plugins and dependencies resolve from Maven Central alone.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "A repository declared in a project fails the build.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The root settings include `build-logic` as a plugin build, and no module yet.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The root `check` also runs `build-logic`'s `check`.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The configuration cache is on.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The JDK 21 toolchain is found on the machine, with no download.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          }
        ],
        "defense": "The settings make Maven Central the build's one source and turn a repository declared in a project into a failure, so no convention or module adds a second source by habit. The root project holds the Dokka aggregate and the plugin classpath, and its `check` reaches `build-logic`'s tests through the included build.",
        "steps": [
          {
            "id": "repository-files",
            "what": "Write the root `gradle.properties`, each entry commented: the configuration cache on and no toolchain download.",
            "files": [
              "gradle.properties"
            ],
            "check": "`RootBuildFilesGatingTest`",
            "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
          },
          {
            "id": "build-skeleton",
            "what": "Write the root `settings.gradle.kts` and `build.gradle.kts`: Maven Central alone, `FAIL_ON_PROJECT_REPOS`, `build-logic` as a plugin build, and the root `check` depending on `build-logic`'s.",
            "files": [
              "settings.gradle.kts",
              "build.gradle.kts"
            ],
            "check": "`./gradlew help`",
            "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
          },
          {
            "id": "verification",
            "what": "Run `./gradlew build` twice and see the configuration cache reused, then once more with an `ORG_GRADLE_PROJECT_` variable changed.",
            "check": "the later runs report the cache entry reused",
            "link": "plan.md#order"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`: the root settings include exactly `build-logic`, name the root project and name no Plugin Portal; the properties turn the configuration cache on and the toolchain download off"
        ],
        "risks": [
          "`FAIL_ON_PROJECT_REPOS` fails any module that declares a repository; the Kotlin plugin's JavaScript target in the markers module is the known case, which that unit settles.",
          "Assumption U8: the filter on `ORG_GRADLE_PROJECT_*`, applied when a test task runs, keeps the cache entry independent of the environment; the verification stage checks it.",
          "Assumption U4: a JDK 21 must be on the machine, as nothing downloads one."
        ],
        "source": "plan.md §5.3, §9, §10",
        "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "Each entry of the root `gradle.properties` carries a comment written for this repository.",
            "why": "The plan had the entries commented as KotlinBottools' file is, but that file at `84ed6ea` has no comments to copy.",
            "when": "Repository files stage"
          }
        ],
        "statements": [
          {
            "text": "The root settings resolve plugins and dependencies from Maven Central alone, and the gating test checks that they name no Gradle Plugin Portal.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "The root settings set `FAIL_ON_PROJECT_REPOS`, so a repository declared in a project fails the build.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "The root settings include `build-logic` as a plugin build in `pluginManagement`, with no `include`, and import `gradle/build.versions.toml` as `buildLibs`, which `RootBuildFilesGatingTest` checks.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "The root `check` depends on `build-logic`'s `check`, which the gating test pins: `./gradlew build` passes with its 100 tests, gating 33, component 57 and deterministic 10, and its plugin validation.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Each run is of the build as it stands.",
              "hash": "56e00eb90cc8"
            }
          },
          {
            "text": "`gradle.properties` turns the configuration cache on, and a second `./gradlew build`, like two runs with different `ORG_GRADLE_PROJECT_` values, reuses its entry; each of the file's entries carries a comment written for this repository, since KotlinBottools' file had none to copy.",
            "state": "amended",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Each run is of the build as it stands.",
              "hash": "56e00eb90cc8"
            }
          },
          {
            "text": "`gradle.properties` turns the toolchain download off, and toolchain detection finds a JDK 21 on the machine; the one found here had been auto-provisioned earlier, a use Gradle 9.7.1 reports as deprecated.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Each run is of the build as it stands.",
              "hash": "56e00eb90cc8"
            }
          }
        ],
        "files": [
          "settings.gradle.kts",
          "build.gradle.kts",
          "gradle.properties"
        ]
      }
    },
    {
      "id": "catalogs",
      "group": "Code",
      "name": "The two catalog files",
      "system": "repository-build",
      "where": "gradle/libs.versions.toml, the second catalog file",
      "gap": {
        "kind": "missing",
        "summary": "No version catalog exists, so there is no one source for the versions the conventions use. The published catalog's source and the versions only this build needs must stay apart, since publishing from a file publishes every entry in it.",
        "evidence": [
          "`README.md:1-6` — the baseline holds no `gradle/` folder",
          "#1's `architecture.md:242-243` — `gradle/libs.versions.toml` is the published catalog's source, with the conventions' versions and nothing else, beside a second catalog file",
          "#1's `architecture.md:360-364` — the one file has three readers, and an entry only this build needs lives in the second file, because publishing from the file publishes every entry"
        ],
        "source": "../architecture.md §5, §6.2",
        "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
      },
      "options": [
        {
          "id": "two-catalog-files",
          "name": "`gradle/libs.versions.toml` and a second catalog file",
          "summary": "One file holds the versions the conventions use, read as `libs` by `build-logic` and the plugin modules and later published by `build-catalog`; the second holds what only this build needs.",
          "verdict": "accepted",
          "why": "The baseline file and the catalog are shared, not copied, and keeping build-only entries apart keeps them out of the published catalog.",
          "source": "../architecture.md §6.2",
          "link": "../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog"
        },
        {
          "id": "generated-catalog",
          "name": "A catalog generated from code",
          "summary": "A catalog declared in code with the file generated from it, or versions kept in the plugins with the catalog generated from them.",
          "verdict": "declined",
          "why": "The same build cannot import a generated file in its settings, and the catalog module would have to read other projects' state, which isolated projects forbid.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`gradle/libs.versions.toml` holds exactly the published catalog's entries: five plugins and three libraries at their pinned versions.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "`gradle/build.versions.toml`, imported as `buildLibs`, holds only what this build needs: JUnit Jupiter and the platform launcher, versionless under the JUnit BOM.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "A gating test holds both files to exactly these entries.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "Tests follow R-12 and run on JUnit 5 (R-1162); as in KotlinBottools' tests, assertions come from `kotlin.test` and the JUnit annotation is imported as `JUnitTest`. Packages are `com.spartanlabs.testing.<set>.buildlogic`; support code is in `com.spartanlabs.testing.support.buildlogic`. Paths are under `build-logic/src/test/kotlin/com/spartanlabs/testing/`.",
              "hash": "867c385006d3"
            }
          }
        ],
        "defense": "Two files keep the published catalog's source apart from what only this build needs, because publishing from a file publishes every entry in it. A gating test pins both files to their entries, so an entry added by habit fails before it can be published.",
        "steps": [
          {
            "id": "repository-files",
            "what": "Write `gradle/libs.versions.toml` with the five plugins and three libraries, and `gradle/build.versions.toml` with the two versionless JUnit libraries.",
            "files": [
              "gradle/libs.versions.toml",
              "gradle/build.versions.toml"
            ],
            "check": "`CatalogsGatingTest`",
            "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
          }
        ],
        "tests": [
          "gating — `CatalogsGatingTest`: both files hold exactly their entries, with no MockK, and the generated constants equal the catalog's"
        ],
        "risks": [
          "Every alias of `libs` is a Stable Core name from `1.0.0`, so an alias chosen here is kept once released."
        ],
        "source": "plan.md §5.3, §9",
        "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`gradle/libs.versions.toml` holds the five plugins and the three libraries of plan section 5.3 at their pinned versions, under a header comment.",
            "state": "as-planned",
            "ref": "final-implementation.md#repository-files",
            "excerpt": {
              "ref": "final-implementation.md#repository-files",
              "heading": "Repository files",
              "paragraph": "The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names. · `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks, with two comments of its own in the first (deviation 7): one above `!gradle/wrapper/gradle-wrapper.jar`, saying the wrapper's jar is not ignored where a wider rule ignores jars, and one above the negations under `src/main` and `src/test`, saying a directory named `build`, `out` or `bin` there is a source package, not …",
              "hash": "5297f7a7d3d0"
            }
          },
          {
            "text": "`gradle/build.versions.toml`, imported as `buildLibs` by both settings scripts, holds `junit-jupiter` and `junit-platform-launcher` with no version, under the JUnit BOM of `libs`.",
            "state": "as-planned",
            "ref": "final-implementation.md#repository-files",
            "excerpt": {
              "ref": "final-implementation.md#repository-files",
              "heading": "Repository files",
              "paragraph": "The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names. · `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks, with two comments of its own in the first (deviation 7): one above `!gradle/wrapper/gradle-wrapper.jar`, saying the wrapper's jar is not ignored where a wider rule ignores jars, and one above the negations under `src/main` and `src/test`, saying a directory named `build`, `out` or `bin` there is a source package, not …",
              "hash": "5297f7a7d3d0"
            }
          },
          {
            "text": "`CatalogsGatingTest` holds both files to exactly these entries, and the generated `BuildVersions` constants to the catalogs' versions; it passes.",
            "state": "as-planned",
            "ref": "final-implementation.md#helpers",
            "excerpt": {
              "ref": "final-implementation.md#helpers",
              "heading": "Helpers",
              "paragraph": "Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:",
              "hash": "da5c5608f834"
            }
          }
        ],
        "files": [
          "gradle/libs.versions.toml",
          "gradle/build.versions.toml",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/CatalogFile.kt"
        ]
      }
    },
    {
      "id": "build-logic",
      "group": "Code",
      "name": "The included build logic, laid out by concern",
      "system": "repository-build",
      "where": "build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "There is no build logic, and the framework's plugins cannot build the modules that produce them. A build cannot apply a plugin it produces to its own modules, and the catalog and the multiplatform markers are kinds no plugin of the design supports, so the repository needs conventions of its own.",
        "evidence": [
          "#1's `architecture.md:145-148` — a build cannot apply a plugin it produces to its own modules; in an included build the plugin modules still could not",
          "#1's `architecture.md:266-271` — a plugin module cannot apply the plugins this build produces, in any layout, and neither the catalog nor the markers fits the plugins",
          "#1's `architecture.md:311-314` — a module never takes the same convention from a release and from `build-logic`, so `build-logic` lays its conventions out as separate plugins"
        ],
        "source": "../architecture.md §2, §5, §6.1",
        "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
        "detail": "This unit's own research adds what testing the conventions asks of `build-logic`. An in-memory project has no settings phase, so a convention that reads a version catalog from the project cannot be applied there, and the conventions take their versions from `build-logic`'s own build instead. It also found that `org.gradle.kotlin.kotlin-dsl`, which `build-logic` applies, is served by the Gradle Plugin Portal and not by Maven Central, so `build-logic`'s settings name the Portal for plugins ([the summary](research/README.md#component-tests-of-the-conventions), [where the plugins resolve from](research/README.md#what-the-organizations-repositories-already-do))."
      },
      "options": [
        {
          "id": "own-build-logic",
          "name": "An included, unpublished `build-logic`",
          "summary": "Precompiled script plugins in an included build, laid out by concern, configure the framework's modules from one catalog file; the framework's plugins built from source reach a build only inside the tests.",
          "verdict": "accepted",
          "why": "It is the only layout in which every module of the first release has conventions, and laid out by concern it lets a module later take one concern from a release without a convention applied twice.",
          "source": "../architecture.md §5, §6.1",
          "link": "../architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "plugins-in-included-build",
          "name": "The plugin modules in an included build",
          "summary": "The plugin modules in an included build, so the catalog and the markers apply the framework's plugins.",
          "verdict": "declined",
          "why": "The plugin modules would still need conventions of their own, the catalog and the multiplatform markers are the two kinds of module the plugins do not support, a markers release would be built by unreleased plugin code, and a release could not name the plugin modules from the root build.",
          "wins": "If the plugins supported a Gradle plugin module, a catalog and a multiplatform module, and releases were cut per build.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "evaluate-every-project",
          "name": "Evaluating each test project before asserting",
          "summary": "Apply the convention, evaluate the in-memory project, then assert on what the plugins configure late.",
          "verdict": "partial",
          "why": "Taken in two places only, where the configuration exists only after evaluation: a plugin module's publication, and one test of the plugin-module convention's late hooks. Everywhere else the tests assert without evaluating.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#component-tests-of-the-conventions"
        },
        {
          "id": "plain-functions-tested-apart",
          "name": "The wiring in plain Kotlin functions, tested apart",
          "summary": "The scripts call plain functions, each tested on a project that carries only the plugins it configures.",
          "verdict": "partial",
          "why": "Taken for the pure helpers, which keep their gating and deterministic tests. Not the main approach: it tests a helper on a project with no plugin, not the convention as a module applies it.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#component-tests-of-the-conventions"
        },
        {
          "id": "nested-build-test-per-convention",
          "name": "A nested-build test per convention over a sample project",
          "verdict": "declined",
          "why": "No nested build runs in this unit. What an in-memory project cannot show (configuration-cache reuse, task execution, resolution, the published markers) goes to the nested-build tests, from the TestKit harness of #4 on.",
          "source": "plan.md §9; consequences.md §6",
          "link": "consequences.md#6-follow-ups-this-unit-leaves"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-logic` is an included, unpublished build of precompiled script plugins, one plugin per concern.",
            "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
            "excerpt": {
              "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
              "heading": "5.1 The pieces and how versions reach them",
              "paragraph": "Versions never come from a catalog on the project. A `ProjectBuilder` project has no catalog, so no convention reads `libs` or `buildLibs`. `build-logic`'s own build reads both files and hands the conventions what they need in two ways: the carried plugins are `implementation` dependencies on their marker coordinates, each built from `libs.plugins.*` (`<id>:<id>.gradle.plugin:<version>`), so the scripts apply them by id with no version and every carried version is the catalog's; and the versions the conventions add to a module at run time (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`, …",
              "hash": "7ee74cf3afc8"
            }
          },
          {
            "text": "Each convention's id starts with `buildframework.`.",
            "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
            "excerpt": {
              "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
              "heading": "5.1 The pieces and how versions reach them",
              "paragraph": "Versions never come from a catalog on the project. A `ProjectBuilder` project has no catalog, so no convention reads `libs` or `buildLibs`. `build-logic`'s own build reads both files and hands the conventions what they need in two ways: the carried plugins are `implementation` dependencies on their marker coordinates, each built from `libs.plugins.*` (`<id>:<id>.gradle.plugin:<version>`), so the scripts apply them by id with no version and every carried version is the catalog's; and the versions the conventions add to a module at run time (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`, …",
              "hash": "7ee74cf3afc8"
            }
          },
          {
            "text": "`build-logic` sets no group, so no included build carries the framework's coordinates.",
            "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
            "excerpt": {
              "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
              "heading": "5.1 The pieces and how versions reach them",
              "paragraph": "Versions never come from a catalog on the project. A `ProjectBuilder` project has no catalog, so no convention reads `libs` or `buildLibs`. `build-logic`'s own build reads both files and hands the conventions what they need in two ways: the carried plugins are `implementation` dependencies on their marker coordinates, each built from `libs.plugins.*` (`<id>:<id>.gradle.plugin:<version>`), so the scripts apply them by id with no version and every carried version is the catalog's; and the versions the conventions add to a module at run time (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`, …",
              "hash": "7ee74cf3afc8"
            }
          },
          {
            "text": "No convention reads a version catalog from the project.",
            "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
            "excerpt": {
              "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
              "heading": "5.1 The pieces and how versions reach them",
              "paragraph": "Versions never come from a catalog on the project. A `ProjectBuilder` project has no catalog, so no convention reads `libs` or `buildLibs`. `build-logic`'s own build reads both files and hands the conventions what they need in two ways: the carried plugins are `implementation` dependencies on their marker coordinates, each built from `libs.plugins.*` (`<id>:<id>.gradle.plugin:<version>`), so the scripts apply them by id with no version and every carried version is the catalog's; and the versions the conventions add to a module at run time (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`, …",
              "hash": "7ee74cf3afc8"
            }
          },
          {
            "text": "The carried plugins are dependencies of `build-logic` on their plugin markers, at the catalog's versions.",
            "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
            "excerpt": {
              "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
              "heading": "5.1 The pieces and how versions reach them",
              "paragraph": "Versions never come from a catalog on the project. A `ProjectBuilder` project has no catalog, so no convention reads `libs` or `buildLibs`. `build-logic`'s own build reads both files and hands the conventions what they need in two ways: the carried plugins are `implementation` dependencies on their marker coordinates, each built from `libs.plugins.*` (`<id>:<id>.gradle.plugin:<version>`), so the scripts apply them by id with no version and every carried version is the catalog's; and the versions the conventions add to a module at run time (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`, …",
              "hash": "7ee74cf3afc8"
            }
          },
          {
            "text": "The versions the conventions add to a module come from constants generated from the catalogs.",
            "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
            "excerpt": {
              "ref": "plan.md#51-the-pieces-and-how-versions-reach-them",
              "heading": "5.1 The pieces and how versions reach them",
              "paragraph": "Versions never come from a catalog on the project. A `ProjectBuilder` project has no catalog, so no convention reads `libs` or `buildLibs`. `build-logic`'s own build reads both files and hands the conventions what they need in two ways: the carried plugins are `implementation` dependencies on their marker coordinates, each built from `libs.plugins.*` (`<id>:<id>.gradle.plugin:<version>`), so the scripts apply them by id with no version and every carried version is the catalog's; and the versions the conventions add to a module at run time (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`, …",
              "hash": "7ee74cf3afc8"
            }
          },
          {
            "text": "Each convention has one component test class that applies it to an in-memory project, with no nested build.",
            "ref": "plan.md#56-the-tests-of-the-conventions",
            "excerpt": {
              "ref": "plan.md#56-the-tests-of-the-conventions",
              "heading": "5.6 The tests of the conventions",
              "paragraph": "The fixture is `ProjectBuilder.builder().withName(..).withProjectDir(@TempDir).withGradleUserHomeDir(@TempDir).build()`, a fresh pair of directories per test method. The expected values are written out in each test, never imported from the production constants (so a renamed id or task name fails a test). The first test written is the spike (stage `spike`): all six plugins applied to one in-memory project and evaluated, whose outcome decides the fallbacks of assumptions U1, U2, U5 and U9.",
              "hash": "b71eab2c2dd1"
            }
          },
          {
            "text": "The helpers and the repository's build files have gating and deterministic tests.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "Tests follow R-12 and run on JUnit 5 (R-1162); as in KotlinBottools' tests, assertions come from `kotlin.test` and the JUnit annotation is imported as `JUnitTest`. Packages are `com.spartanlabs.testing.<set>.buildlogic`; support code is in `com.spartanlabs.testing.support.buildlogic`. Paths are under `build-logic/src/test/kotlin/com/spartanlabs/testing/`.",
              "hash": "867c385006d3"
            }
          }
        ],
        "defense": "One included, unpublished build configures every module of the repository, one concern per plugin, so a module can later take one concern from a release without a convention applied twice. The versions reach the conventions through marker dependencies and generated constants, never through a catalog on the project, which is what lets each convention be tested on an in-memory project.",
        "steps": [
          {
            "id": "build-skeleton",
            "what": "Write `build-logic`'s settings and build script: the five marker dependencies, the generated `BuildVersions` constants and its own test tasks.",
            "files": [
              "build-logic/settings.gradle.kts",
              "build-logic/build.gradle.kts"
            ],
            "check": "`./gradlew help`",
            "link": "plan.md#51-the-pieces-and-how-versions-reach-them"
          },
          {
            "id": "spike",
            "what": "Apply the six plugins to one in-memory project and evaluate it, settling assumptions U1, U2, U5 and U9 before the conventions' tests are written.",
            "check": "the outcome and the task names recorded; the throwaway test is not committed",
            "link": "plan.md#order"
          },
          {
            "id": "helpers",
            "what": "Write the helpers in `com.spartanlabs.buildlogic` with their gating and deterministic tests.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/"
            ],
            "check": "`./gradlew :build-logic:check`",
            "link": "plan.md#54-error-handling-mutability-and-concurrency-of-the-helpers"
          },
          {
            "id": "conventions",
            "what": "Write `buildframework.kotlin-jvm` with its component test, and the convention-id gating test.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.kotlin-jvm.gradle.kts"
            ],
            "check": "`KotlinJvmConventionComponentTest` and `ConventionIdsGatingTest`",
            "link": "plan.md#52-the-five-conventions"
          }
        ],
        "tests": [
          "gating — `ConventionIdsGatingTest`: exactly the five ids, each under `buildframework.`, no group, and no script reading a catalog",
          "component — `KotlinJvmConventionComponentTest`: the Kotlin plugin, the JDK 21 toolchain and the standard library on `implementation`, with no detekt, validator or explicit API mode"
        ],
        "risks": [
          "Four reads of Gradle's internal API in the tests have no compatibility promise (assumption U9); each sits in one support function, so a wrapper bump breaks one file.",
          "`ProjectBuilder` cleanup on Windows has no precedent in the organization; a handle leak is fixed in the support function that creates the project.",
          "Assumption U10: `kotlin-test-junit5` 2.5.0 under the Kotlin that `kotlin-dsl` embeds; if not, `build-logic`'s own tests take it at the embedded version."
        ],
        "source": "plan.md §5.1, §5.4 to §5.6, §9, §10",
        "link": "plan.md#51-the-pieces-and-how-versions-reach-them"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`build-logic` is an included build, never published, of five precompiled script plugins, one per concern (`kotlin-jvm`, `test-sets`, `nested-build-tests`, `plugin-module` and `publication`), with the helpers they share in `com.spartanlabs.buildlogic`.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "Each of the five ids starts with `buildframework.` and none with the framework's own prefix; `ConventionIdsGatingTest` pins the five ids.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "`build-logic` sets no group, which the gating test checks as a top-level `group =` line, since a task's indented `group = \"verification\"` is no project group.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "No convention script reads a version catalog, which the same gating test checks.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "`build-logic/build.gradle.kts` puts the five carried plugins on its implementation classpath as marker dependencies built from the catalog's `libs.plugins.*`, so the conventions apply them by id with no version.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "The cacheable `generateBuildVersions` task writes `BuildVersions` from the two catalog files, four constants each holding its entry's full notation, and `buildframework.test-sets` adds the JUnit dependencies from it.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "Each convention has one component test class, five in all, applying it by id to an in-memory project; only the plugin-module test and the plugin-kind publication test evaluate their project, and none starts a nested build. The classes assert more than the plan's test plan lists: the behaviours the conventions' design specifies, among them the declaration's failures and order, the JUnit Platform on any `Test` task, the Dokka source links, language and API versions, the full POM, the theme, source-link and baseline paths in a subproject, and a Kotlin module with no kind plugin. A sixth component class, `TestEnvironmentComponentTest`, checks the environment filter in the component set's JVM.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`RepositoryBuild.NESTED_BUILD_TIMEOUT` is a `val` of type `java.time.Duration`, not a `const val` (plan section 5.4, \"Mutability: constants are `const val`\"). A `Duration` cannot be a compile-time constant; the value is immutable. The 30-minute timeout is KotlinBottools' (research, \"What the organization's repositories already do\"). · `gradle.properties`' comments are new text (plan section 5.3, \"Each entry commented, as KotlinBottools' is\"). KotlinBottools' `gradle.properties` at `84ed6ea` has no comments, so there was none to copy; each entry carries a comment written for this repository. …",
              "hash": "50a64d4405e9"
            }
          },
          {
            "text": "The helpers have the deterministic `TestSetDeterministicTest` and `TestSetSelectionDeterministicTest`, and the build files the gating `CatalogsGatingTest`, `RootBuildFilesGatingTest` and `BrandingGatingTest`; `RootBuildFilesGatingTest` also checks the root `check`, the aggregate, the repositories mode, `.gitignore`'s negations, `.gitattributes`' rules and the root settings' `buildLibs` import, so the gating task and `test` declare `.gitignore` and `.gitattributes` as inputs too, and `ConventionIdsGatingTest` checks each test set's task and its selection by `test`. Two more gating tests check the build itself: `TestEnvironmentGatingTest` finds no `ORG_GRADLE_PROJECT_` variable in the test JVM, the canary each test task adds before its filter included, and the marker it adds after it, and `ConventionsApplyGatingTest` applies and evaluates the conventions together in the three module shapes the later units write. `build-logic`'s `check` passes with all 100 tests green: gating 33, component 57 and deterministic 10.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`RepositoryBuild.NESTED_BUILD_TIMEOUT` is a `val` of type `java.time.Duration`, not a `const val` (plan section 5.4, \"Mutability: constants are `const val`\"). A `Duration` cannot be a compile-time constant; the value is immutable. The 30-minute timeout is KotlinBottools' (research, \"What the organization's repositories already do\"). · `gradle.properties`' comments are new text (plan section 5.3, \"Each entry commented, as KotlinBottools' is\"). KotlinBottools' `gradle.properties` at `84ed6ea` has no comments, so there was none to copy; each entry carries a comment written for this repository. …",
              "hash": "50a64d4405e9"
            }
          }
        ],
        "files": [
          "build-logic/settings.gradle.kts",
          "build-logic/build.gradle.kts",
          "build-logic/src/main/kotlin/buildframework.kotlin-jvm.gradle.kts",
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/KotlinJvmConventionComponentTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionProjects.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryFiles.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/TestEnvironmentGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestEnvironmentComponentTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt"
        ],
        "changes": [
          {
            "what": "build-logic's gating task and `test` also declare `.gitignore` as an input.",
            "why": "The plan listed the files they read without it, and `RootBuildFilesGatingTest` now reads `.gitignore` for its negations, so a change to it reruns the tests.",
            "when": "Quality Review 1 remediation: test and documentation fixes"
          },
          {
            "what": "The test classes assert more than the plan's test plan lists.",
            "why": "The additions cover behaviours the conventions' design specifies and no test checked: the declaration's failures, the Dokka source links, language and API versions and `reportUndocumented` on every source set, the full POM, the test repository's deletion, the theme and baseline paths in a subproject, the root script's `check` and aggregate, the repositories mode and the `.gitignore` negations.",
            "when": "Quality Review 1 remediation: test and documentation fixes"
          },
          {
            "what": "Two gating tests are added: `TestEnvironmentGatingTest`, on the test JVMs' environment, and `ConventionsApplyGatingTest`, on the conventions applied together; the test tasks' environment filter adds a canary before it and a marker after it for the first to read.",
            "why": "The filter of the test JVMs' environment had no test, and no test applied the conventions together in the shapes the later modules take; the re-passed plan added both, and the gating set now reads the build's own test tasks and conventions as well as the repository's files.",
            "when": "Quality Review 1 remediation: plan re-pass and its build"
          },
          {
            "what": "build-logic's gating task and `test` also declare `.gitattributes` as an input.",
            "why": "`RootBuildFilesGatingTest` now reads `.gitattributes` for its line-ending and binary rules, so a change to it reruns the tests; the plan listed the files they read without it.",
            "when": "Correction of Quality Review 2: minor fixes"
          },
          {
            "what": "The test classes assert further behaviours, and the component set has a sixth class, `TestEnvironmentComponentTest`.",
            "why": "Behaviours the conventions' design specifies still had no test: the source links in a subproject, `declared`'s order, the JUnit Platform on a `Test` task another plugin registers, a Kotlin module with no kind plugin, each test set's task and its selection by `test`, `.gitattributes`' rules and the root settings' `buildLibs`; and the environment filter was checked only in the gating set's JVM.",
            "when": "Correction of Quality Review 2: minor fixes"
          }
        ]
      }
    },
    {
      "id": "plugin-module-convention",
      "group": "Code",
      "name": "The convention for a plugin module",
      "system": "repository-build",
      "where": "build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "No convention builds a Gradle plugin module. The published plugins must be binary plugins whose metadata the Kotlin compiler embedded in Gradle 9.7.1 can read, on Java 17, and nothing in the repository sets that up.",
        "evidence": [
          "#1's `architecture.md:140-144` — published convention plugins are binary plugins, and Gradle 9.7.1 compiles a library's scripts with its embedded Kotlin 2.4.0, which reads metadata up to 2.5.0",
          "#1's `architecture.md:325-327` — the plugin-module convention: the Kotlin Gradle plugin 2.5.0 with `java-gradle-plugin`, not `kotlin-dsl`, language and API version 2.4, Java 17, explicit API mode, a binary-compatibility check and detekt",
          "#1's `architecture.md:344-348` — why 2.4 and Java 17: a margin under what Gradle's embedded Kotlin reads, and Gradle 9 runs on Java 17 or newer"
        ],
        "source": "../architecture.md §2, §6.1",
        "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
        "detail": "This unit's own research found that every value this convention sets explicitly can be read back from an in-memory project as soon as the convention is applied, while reading a value left to the Kotlin Gradle plugin's default looks up a toolchain. The late checks of `java-gradle-plugin`, the validator and the Kotlin Gradle plugin run only when the project is evaluated ([the summary](research/README.md#component-tests-of-the-conventions))."
      },
      "options": [
        {
          "id": "binary-plugin-convention",
          "name": "The Kotlin Gradle plugin with `java-gradle-plugin`",
          "summary": "Binary plugins at language and API version 2.4, Java 17 bytecode and `org.gradle.jvm.version` 17, with explicit API mode, a binary-compatibility check over the public API and detekt with the framework's baseline.",
          "verdict": "accepted",
          "why": "A library's scripts compile against the settings types with Gradle's embedded Kotlin, which reads metadata up to 2.5.0, so 2.4 leaves a margin; Gradle 9 runs on Java 17 or newer, and two carried plugins are Java 17 bytecode themselves.",
          "source": "../architecture.md §6.1",
          "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
        },
        {
          "id": "precompiled-script-plugins",
          "name": "Precompiled script plugins for the published plugins",
          "verdict": "declined",
          "why": "Gradle advises against publishing them, a script's id is tied to its package and file name, so the ids could not sit under `io.github.spartanlaboratories.build` with the code in `com.spartanlabs.build`, and every script would become a public plugin id. They stay the form of the unpublished `build-logic`.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "detekt-findings-baseline",
          "name": "detekt's findings `baseline` property",
          "verdict": "declined",
          "why": "The framework's baseline is a configuration file, one rule override, so it is read through `detekt.config`; the `baseline` property takes a list of accepted findings.",
          "source": "plan.md §2",
          "link": "plan.md#2-current-state"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`buildframework.plugin-module` builds a Gradle plugin module with `java-gradle-plugin` and the Kotlin Gradle plugin 2.5.0.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "A plugin module compiles at language and API version 2.4.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "A plugin module emits Java 17 bytecode, built on the JDK 21 toolchain.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "Explicit API mode is strict.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "The binary-compatibility validator checks the public API on `check`.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "detekt analyses every compilation on `check`, with the framework's baseline as its configuration file.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "The standard library is `compileOnly`, at Gradle's embedded Kotlin version.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          }
        ],
        "defense": "A plugin module must compile to metadata the Kotlin embedded in Gradle reads, and to class files that run on Java 17, the oldest Java Gradle 9 runs on; so the convention fixes language and API version 2.4 and Java 17 bytecode. Explicit API mode, the binary-compatibility validator and detekt hold the published plugins' surface from the first module on.",
        "steps": [
          {
            "id": "conventions",
            "what": "Write `buildframework.plugin-module` with its component test.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts"
            ],
            "check": "`PluginModuleConventionComponentTest`",
            "link": "plan.md#52-the-five-conventions"
          }
        ],
        "tests": [
          "component — `PluginModuleConventionComponentTest`: the four plugins, the compiler options, Java 17, explicit API mode, the validator's tasks on `check`, detekt's configuration file and per-compilation tasks, the `compileOnly` standard library, and one evaluation without failure"
        ],
        "risks": [
          "detekt fails a run on a listed file that is missing, so nothing applies this convention until the base plugin's module creates the baseline file.",
          "The base plugin's module edits this convention to add its opt-in marker to the validator's non-public markers."
        ],
        "source": "plan.md §5.2, §9, §12",
        "link": "plan.md#52-the-five-conventions"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`buildframework.plugin-module` applies `java-gradle-plugin`, the Kotlin JVM plugin at the catalog's 2.5.0, the binary-compatibility validator and detekt, and not `buildframework.kotlin-jvm`. With `buildframework.test-sets`, `buildframework.nested-build-tests` and `buildframework.publication` and one declared plugin, a Gradle plugin module applies and evaluates, which `ConventionsApplyGatingTest` checks.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "Every compilation's language and API version are 2.4.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "It compiles on the JDK 21 toolchain for Java 17: `jvmTarget` 17 with `-Xjdk-release=17` and `-Xsam-conversions=class`, and Java source and target compatibility 17, each read from `RepositoryBuild`'s constants.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "Explicit API mode is strict.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "The validator's API check exists and is on `check`.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "detekt builds upon its default configuration with the framework's baseline file, `build-base`'s `detekt-baseline.yml`, and each compilation's type-resolving detekt task is on `check`.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "The standard library is `compileOnly` at Gradle's embedded Kotlin version and on no other configuration; the convention's ten component tests pass, one of them evaluating the project and one finding the detekt baseline under the root project directory in a subproject.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          }
        ],
        "files": [
          "build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt"
        ],
        "changes": []
      }
    },
    {
      "id": "published-module-convention",
      "group": "Code",
      "name": "The convention for a published module",
      "system": "repository-build",
      "where": "build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "No convention publishes a module. The tests resolve the framework from a file repository the build publishes to first, and the organization's release process recognises a published module by `com.vanniktech.maven.publish` with its `coordinates(...)` declared.",
        "evidence": [
          "#1's `architecture.md:328-331` — the published-module convention: `com.vanniktech.maven.publish`, the Dokka javadoc jar and the sources jar, signing, the organization's POM, a file repository inside the build directory, and `coordinates(...)` at the line's version",
          "#1's `research/README.md:863-864` — every test of being a consumer uses a file repository the build publishes to first, which also publishes the plugin markers",
          "#1's `architecture.md:181-184` — a release is cut as one Gradle invocation over every module whose version moved"
        ],
        "source": "../architecture.md §6.1; ../research/README.md, Testing the plugins",
        "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files",
        "detail": "This unit's own research found that on a `java-gradle-plugin` module the publication and the plugin markers exist only once the project is evaluated, because Gradle creates them in `afterEvaluate`, and that `com.vanniktech.maven.publish` 0.37.0 has no evidence of being applied to an in-memory project: whether it can be stays open until the first test runs. `ORG_GRADLE_PROJECT_*` environment variables, such as a signing key a release exports, reach such a project too ([the summary](research/README.md#component-tests-of-the-conventions), [the gaps it leaves](research/projectbuilder-convention-tests.md#8-gaps))."
      },
      "options": [
        {
          "id": "vanniktech-convention",
          "name": "`com.vanniktech.maven.publish` with `coordinates(...)`",
          "summary": "Each published module declares its coordinates at its version line's version, publishes with the Dokka javadoc jar, the sources jar, signing and the organization's POM, and to a file repository inside the build directory.",
          "verdict": "accepted",
          "why": "Declaring `coordinates(...)` is how the organization's release process recognises a published module and its version, and the file repository is what the tests resolve from.",
          "source": "../architecture.md §6.1",
          "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
        },
        {
          "id": "own-checks-on-own-modules",
          "name": "The framework's own checks on its modules",
          "summary": "The framework's published-output checks applied to the framework's own modules.",
          "verdict": "declined",
          "why": "Not possible in a build that produces them; the acceptance tests assert the same facts from the published files.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "full-publish-plugin",
          "name": "The full `com.vanniktech.maven.publish` plugin with its detection",
          "summary": "The full plugin picks the platform in `afterEvaluate` from the plugins applied by then.",
          "verdict": "declined",
          "why": "Its detection, incubating, makes the platform depend on every plugin being applied by then, and calls `publishToMavenCentral()` and `signAllPublications()` only on Gradle properties; the base plugin leaves both to the convention.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-five-conventions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`buildframework.publication` applies the base plugin of `com.vanniktech.maven.publish` and makes every choice explicit.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "The platform follows the module's kind in either order of application: a Gradle plugin with the Dokka javadoc jar and the sources jar, or a version catalog.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "Modules publish to Maven Central.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "A publication needs a signature only at a release version.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "The POM carries the organization's URL, licence, developer and SCM, and each module sets its own name and description.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "The coordinates are the project's group, name and version, read when the convention is applied.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "Each published module also publishes to a `test` file repository in its build directory, emptied before each publication.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "A Kotlin module gets Dokka with the organization's theme, `failOnWarning` and `reportUndocumented`.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          }
        ],
        "defense": "The base plugin with every choice explicit makes the publication independent of the order in which a module applies its plugins, and declaring `coordinates(...)` is how the organization's release process recognises a published module. The `test` file repository, emptied before each publication, is what the tests resolve the framework from.",
        "steps": [
          {
            "id": "conventions",
            "what": "Write `buildframework.publication` with its component test.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "`PublicationConventionComponentTest`",
            "link": "plan.md#52-the-five-conventions"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`: the version-catalog kind; the plugin kind, applied in either order and evaluated; the POM; signing required at a release version only; the `test` repository and its deletion task; Dokka's theme"
        ],
        "risks": [
          "Assumption U1: `com.vanniktech.maven.publish` 0.37.0 and the validator are unproven under `ProjectBuilder`; what fails moves to the first nested-build tests.",
          "A module that applies neither kind plugin has no publication and no error; the acceptance tests assert every framework module's published files.",
          "`coordinates(...)` reads the version once, when the convention is applied, so the markers' script sets its version first."
        ],
        "source": "plan.md §5.2, §9, §10",
        "link": "plan.md#52-the-five-conventions"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`buildframework.publication` applies `com.vanniktech.maven.publish.base` and makes each choice itself: `publishToMavenCentral()`, `signAllPublications()`, `coordinates(...)` and the organization's POM.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "`plugins.withId` hooks set the platform whenever the kind plugin is applied, `GradlePlugin` with the Dokka javadoc jar and the sources jar for `java-gradle-plugin` and `VersionCatalog` for `version-catalog`; applied before or after `java-gradle-plugin`, the convention gives the same publications.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "Modules publish to Maven Central through `publishToMavenCentral()`.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "Every publication has a signing task; signing is required at a release version and not at a snapshot.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "`organizationDefaults` gives the POM the repository's URL, the inception year 2026, the Apache 2.0 licence, the developer `SpaSinghOut` and the SCM entries, and leaves the name and description to each module.",
            "state": "as-planned",
            "ref": "final-implementation.md#helpers",
            "excerpt": {
              "ref": "final-implementation.md#helpers",
              "heading": "Helpers",
              "paragraph": "Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:",
              "hash": "da5c5608f834"
            }
          },
          {
            "text": "The coordinates are the project's group, name and version, read once when the convention is applied; on a plugin module `pluginMaven` carries them with the POM, and the marker publication keeps the plugin id as its group. `ConventionsApplyGatingTest` finds them on `pluginMaven` in a Gradle plugin module and on `maven` in a version catalog module, each applied with its other conventions.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "`addTestRepository` adds the `test` file repository at the module's `build/test-repo`, and every task that publishes to it depends on `deleteTestRepository`.",
            "state": "as-planned",
            "ref": "final-implementation.md#helpers",
            "excerpt": {
              "ref": "final-implementation.md#helpers",
              "heading": "Helpers",
              "paragraph": "Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:",
              "hash": "da5c5608f834"
            }
          },
          {
            "text": "A Kotlin JVM module gets Dokka, themed from the root project directory's stylesheet, logo and footer, with `failOnWarning` on every publication, `reportUndocumented` on every source set and one source link on every source set, `javaMain` and `javaTest` among them, from the module's `src` directory to its folder on GitHub, in a subproject too; a catalog module gets no Dokka and no javadoc or sources jar, and a Kotlin module with neither kind plugin gets Dokka and no publication.",
            "state": "amended",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          }
        ],
        "files": [
          "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt"
        ],
        "changes": [
          {
            "what": "Every Dokka source set has one source link, from the module's `src` directory to `<module>/src` on GitHub, where the plan first linked each set to `src/<set>/kotlin`.",
            "why": "Dokka also registers `javaMain` and `javaTest`, whose sources sit under `src/main/java` and `src/test/java`, so a link named after the set pointed at no directory; one link from `src` gives every declaration its own file's path, whatever its set is named.",
            "when": "Quality Review 1 remediation: plan re-pass and its build"
          }
        ]
      }
    },
    {
      "id": "test-conventions",
      "group": "Code",
      "name": "The conventions for tests",
      "system": "repository-build",
      "where": "build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "No convention registers the test sets or supports tests that start nested builds. The plugins' integration, end-to-end and nonfunctional tests each start a nested Gradle build, and those builds must share one TestKit home behind a single-permit lock.",
        "evidence": [
          "#1's `architecture.md:333-334` — the test conventions: one task per test set that has tests, failing on an empty run, and the support for tasks that start nested builds",
          "#1's `architecture.md:670-671` — every nested-build task shares one TestKit home behind one single-permit lock",
          "#1's `research/README.md:886-887` — one TestKit home is shared and serialised by a build service, with the projects under the build directory"
        ],
        "source": "../architecture.md §6.1, §7.3",
        "link": "../architecture.md#73-where-each-plugin-gets-tested",
        "detail": "This unit's own research found that a test-set task registered when the module declares its set, not in `afterEvaluate`, is seen on an in-memory project without evaluating it, and that a nested-build task's use of the single-permit service is read through one internal Gradle method, `TaskInternal.requiredServices` ([the summary](research/README.md#component-tests-of-the-conventions))."
      },
      "options": [
        {
          "id": "test-set-and-nested-build-conventions",
          "name": "Test-set tasks and nested-build support",
          "summary": "One task per test set that has tests, failing on an empty run, and for tasks that start nested builds one TestKit home, one single-permit lock and the project directories.",
          "verdict": "accepted",
          "why": "Every unit whose tests start a nested build takes this support, and one shared, serialised TestKit home keeps those builds from colliding.",
          "source": "../architecture.md §6.1, §7.3",
          "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "There are six test sets: gating, component, integration, deterministic, end-to-end and nonfunctional.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "A module declares the sets it has, and only a declared set gets its `Test` task.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "A set's task selects `com.spartanlabs.testing.<set>.*` and fails on an empty run.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "`test`, on `check`, runs the declared gating, component and deterministic sets.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "The integration, end-to-end and nonfunctional tasks stay off `check`.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "The integration, end-to-end and nonfunctional tasks share one TestKit home behind a single-permit lock.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "Each task that starts nested builds times out after 30 minutes.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          },
          {
            "text": "A set declared twice fails the build with a message that names it.",
            "ref": "plan.md#52-the-five-conventions",
            "excerpt": {
              "ref": "plan.md#52-the-five-conventions",
              "heading": "5.2 The five conventions",
              "paragraph": "`buildframework.kotlin-jvm`. `plugins { id(\"org.jetbrains.kotlin.jvm\") }`; `kotlin { jvmToolchain(21) }`; `dependencies { implementation(kotlin(\"stdlib\")) }`. No detekt, no explicit API mode, no validator: an unpublished module gains detekt when the JVM library plugin builds it (follow-up F10).",
              "hash": "dcd3cb4edf68"
            }
          }
        ],
        "defense": "A module gets a task only for each set it declares, so a set's task can fail on an empty run without failing a module that has no such tests. The sets that start nested builds stay off `check` and share one TestKit home behind one permit, so their builds never collide.",
        "steps": [
          {
            "id": "helpers",
            "what": "Write `TestSet`, `TestSetsExtension` and the lock with the nested-build configuration, with their deterministic tests.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSet.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSetsExtension.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestKitHomeLock.kt"
            ],
            "check": "`TestSetDeterministicTest` and `TestSetSelectionDeterministicTest`",
            "link": "plan.md#54-error-handling-mutability-and-concurrency-of-the-helpers"
          },
          {
            "id": "conventions",
            "what": "Write `buildframework.test-sets` and `buildframework.nested-build-tests` with their component tests.",
            "files": [
              "build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts",
              "build-logic/src/main/kotlin/buildframework.nested-build-tests.gradle.kts"
            ],
            "check": "`TestSetsConventionComponentTest` and `NestedBuildTestsConventionComponentTest`",
            "link": "plan.md#52-the-five-conventions"
          }
        ],
        "tests": [
          "deterministic — `TestSetDeterministicTest`: the six sets, their names and patterns, and which start nested builds",
          "deterministic — `TestSetSelectionDeterministicTest`: what `test` selects for any declared sets",
          "component — `TestSetsConventionComponentTest`: a task per declared set only, `test`'s selection, a set declared twice, the JUnit dependencies",
          "component — `NestedBuildTestsConventionComponentTest`: the lock, the two TestKit properties and the timeout on the three nested-build tasks only"
        ],
        "risks": [
          "A declared set with no test sources is skipped as `NO-SOURCE` before its empty-run guard can fire; a module declares only the sets it has.",
          "A module that declares no gating, component or deterministic set runs nothing under `test`, skipped rather than failed; its first execution test is a nested-build test."
        ],
        "source": "plan.md §5.2, §5.4, §9, §10",
        "link": "plan.md#52-the-five-conventions"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "`RepositoryBuild.NESTED_BUILD_TIMEOUT` is an immutable `val` of type `java.time.Duration`, not a `const val`.",
            "why": "A `Duration` cannot be a compile-time constant, where the plan made every constant of `RepositoryBuild` a `const val`.",
            "when": "Helpers stage"
          }
        ],
        "statements": [
          {
            "text": "`TestSet` holds the six sets, gating, component, integration, deterministic, end-to-end and nonfunctional, each with its id, task name, package pattern and whether it starts nested builds.",
            "state": "as-planned",
            "ref": "final-implementation.md#helpers",
            "excerpt": {
              "ref": "final-implementation.md#helpers",
              "heading": "Helpers",
              "paragraph": "Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:",
              "hash": "da5c5608f834"
            }
          },
          {
            "text": "`buildframework.test-sets` creates the `testSets` extension with the project's path, and its `declare` registers a `Test` task for each declared set only, none before a declaration, logging each declared set with that path; `declared` lists the sets in declaration order across calls. The declaration snippet in `CONTRIBUTING.md`, in the extension's KDoc and in the script's header comment carries the `TestSet` import it needs to compile in a module script.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "Each set's task selects `com.spartanlabs.testing.<set>.*` and fails on an empty run; `ConventionIdsGatingTest` checks that every set folder under `testing` has its task in `build-logic`'s build script and is selected by `test`.",
            "state": "as-planned",
            "ref": "final-implementation.md#helpers",
            "excerpt": {
              "ref": "final-implementation.md#helpers",
              "heading": "Helpers",
              "paragraph": "Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:",
              "hash": "da5c5608f834"
            }
          },
          {
            "text": "`test` runs the declared gating, component and deterministic sets and fails on an empty run; a module that declares none of them keeps `test` from running through an `onlyIf` on its empty filter. Every `Test` task runs on the JUnit Platform, one another plugin registers included.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "The integration, end-to-end and nonfunctional tasks are not on `check`, and `test` never selects them.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "`buildframework.nested-build-tests` has `integrationTest`, `e2eTest` and `nonfunctionalTest`, whichever plugin registers them, use the build's one single-permit TestKit lock, with the TestKit home and projects directories as system properties. `ConventionsApplyGatingTest` finds the TestKit home property on `integrationTest` in an unpublished Kotlin module and in a Gradle plugin module, each applied with its other conventions.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          },
          {
            "text": "Each of those tasks times out after 30 minutes, from `RepositoryBuild.NESTED_BUILD_TIMEOUT`, an immutable `java.time.Duration` `val` where the plan made every constant a `const val`.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "`RepositoryBuild.NESTED_BUILD_TIMEOUT` is a `val` of type `java.time.Duration`, not a `const val` (plan section 5.4, \"Mutability: constants are `const val`\"). A `Duration` cannot be a compile-time constant; the value is immutable. The 30-minute timeout is KotlinBottools' (research, \"What the organization's repositories already do\"). · `gradle.properties`' comments are new text (plan section 5.3, \"Each entry commented, as KotlinBottools' is\"). KotlinBottools' `gradle.properties` at `84ed6ea` has no comments, so there was none to copy; each entry carries a comment written for this repository. …",
              "hash": "50a64d4405e9"
            }
          },
          {
            "text": "A set declared twice, in two calls or in one, fails with a message that names it, and the failing call registers nothing; a set whose task name another plugin already took fails with Gradle's own `InvalidUserDataException`.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          }
        ],
        "files": [
          "build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts",
          "build-logic/src/main/kotlin/buildframework.nested-build-tests.gradle.kts",
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSet.kt",
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSetsExtension.kt",
          "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestKitHomeLock.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetDeterministicTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetSelectionDeterministicTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/NestedBuildTestsConventionComponentTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt"
        ]
      }
    },
    {
      "id": "dokka-aggregate",
      "group": "Code",
      "name": "The root Dokka aggregate and the branding files",
      "system": "repository-build",
      "where": "build.gradle.kts, docs/brand/, docs/dokka/styles/",
      "gap": {
        "kind": "missing",
        "summary": "There is no root Dokka aggregate and no branding files. The API reference is aggregated at the root over the published Kotlin modules with the organization's theme, and every module's Dokka configuration reads the branding files.",
        "evidence": [
          "#1's `architecture.md:341-342` — the root project holds the Dokka aggregate over the published Kotlin modules, with the theme, and the Kotlin and Dokka plugins on the root classpath",
          "#1's `architecture.md:548-549` — the branding files are added by the repository build, because every module's Dokka configuration reads them",
          "`README.md:1-6` — the baseline holds no `docs/brand/` or `docs/dokka/styles/`"
        ],
        "source": "../architecture.md §6.1, §6.11",
        "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
      },
      "options": [
        {
          "id": "root-aggregate-with-branding",
          "name": "The aggregate in the root project, the branding files here",
          "summary": "The root project aggregates the published Kotlin modules' API documentation with the organization's theme; the branding files come with it, ahead of the project site.",
          "verdict": "accepted",
          "why": "The aggregate is the root project's, not the site's, and the branding files must exist before any module's Dokka configuration reads them.",
          "source": "../architecture.md §6.1, §6.11",
          "link": "../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The root project holds the Dokka aggregate, named `SpartanLabsBuildFramework`.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The aggregate shows no module version, since it spans two version lines.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The aggregate carries the organization's theme and footer.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The aggregate fails on a warning.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The aggregate is not on `check`; continuous integration runs it as a job of its own.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The logo and the stylesheet are copied from KotlinBottools into `docs/brand/` and `docs/dokka/styles/`.",
            "ref": "plan.md#build-files-stage-repository-files-and-build-skeleton",
            "excerpt": {
              "ref": "plan.md#build-files-stage-repository-files-and-build-skeleton",
              "heading": "Build files (stage `repository-files` and `build-skeleton`)",
              "paragraph": "",
              "hash": "54548a2d9058"
            }
          }
        ],
        "defense": "The aggregate belongs to the root project, which spans both version lines, so it shows no module version; it fails on a warning and stays off `check`. The branding files come first because every module's Dokka configuration reads them.",
        "steps": [
          {
            "id": "build-skeleton",
            "what": "Copy the logo and the stylesheet, rewriting the stylesheet's header, and configure the aggregate in the root `build.gradle.kts`.",
            "files": [
              "docs/brand/spartan-laboratories-logo.png",
              "docs/dokka/styles/dokka-styles.css",
              "build.gradle.kts"
            ],
            "check": "`BrandingGatingTest`",
            "link": "plan.md#build-files-stage-repository-files-and-build-skeleton"
          },
          {
            "id": "verification",
            "what": "Run `./gradlew dokkaGeneratePublicationHtml` once, with no member module.",
            "check": "its outcome recorded in `consequences.md`",
            "link": "plan.md#order"
          }
        ],
        "tests": [
          "gating — `BrandingGatingTest`: both files at their paths, the logo a PNG, and the stylesheet's header naming this repository and not the library it came from"
        ],
        "risks": [
          "Assumption U3: whether the aggregate runs with no member module decides whether continuous integration lands before the base plugin; the outcome is recorded, not fixed here.",
          "Assumption U7: if `unsetConvention()` cannot leave the version out, the aggregate shows the framework line's, and the project site decides how to name both lines."
        ],
        "source": "plan.md §5.3, §6, §13",
        "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The root project holds the Dokka aggregate, named `SpartanLabsBuildFramework`, with no member module yet; `./gradlew dokkaGeneratePublicationHtml` passes and writes an empty aggregate.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Each run is of the build as it stands.",
              "hash": "56e00eb90cc8"
            }
          },
          {
            "text": "The aggregate has no module version: Dokka runs with `moduleVersion=null`, and the page that shows it is first rendered when a module joins.",
            "state": "as-planned",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Each run is of the build as it stands.",
              "hash": "56e00eb90cc8"
            }
          },
          {
            "text": "The aggregate carries the organization's stylesheet, logo and footer.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "Every publication of the aggregate fails on a warning.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "`dokkaGeneratePublicationHtml` is not on `check`; its job in continuous integration comes with the `ci` unit.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          },
          {
            "text": "The logo is KotlinBottools' file and the stylesheet its file with the header rewritten to name this API reference and `buildframework.publication`; `BrandingGatingTest` holds both.",
            "state": "as-planned",
            "ref": "final-implementation.md#build-skeleton",
            "excerpt": {
              "ref": "final-implementation.md#build-skeleton",
              "heading": "Build skeleton",
              "paragraph": "`docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and `buildframework.publication`. · `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central; `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`. · `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and `buildLibs` from the two catalog …",
              "hash": "b22b80af68b4"
            }
          }
        ],
        "files": [
          "build.gradle.kts",
          "docs/brand/spartan-laboratories-logo.png",
          "docs/dokka/styles/dokka-styles.css",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt"
        ]
      }
    },
    {
      "id": "licence-changelog-readme",
      "group": "Documents",
      "name": "The licence, the root CHANGELOG and the README",
      "system": "repository-build",
      "where": "CHANGELOG.md, README.md, the licence",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no licence and no `CHANGELOG.md`, and its README names only its boards. Every later unit adds its entry under the framework line's `Unreleased` section and its part to the README, so both must exist first.",
        "evidence": [
          "`README.md:1-6` — a title and the two board pointers; no account of the framework",
          "#1's `architecture.md:60-61` — each version line keeps its own CHANGELOG: the root `CHANGELOG.md` for the framework line",
          "#1's `architecture.md:900-902` — each unit adds its part to the README and its entry under `## [Unreleased]` in its version line's CHANGELOG"
        ],
        "source": "../architecture.md §1, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "changelog-per-line",
          "name": "One CHANGELOG per version line",
          "summary": "The root `CHANGELOG.md` records the framework line, opened with its `Unreleased` section; the markers' file comes with the markers module.",
          "verdict": "accepted",
          "why": "The two lines are released apart, so each keeps its own record, and the root file names each markers release with a link.",
          "source": "../architecture.md §1",
          "link": "../architecture.md#1-requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`LICENSE` is the Apache 2.0 licence, copyright 2026 Spartan Laboratories.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "README, first form. In this order: the title; one paragraph on what the repository is for (the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers, built here and published to Maven Central under `io.github.spartanlaboratories`); Status: nothing is published yet and no library can apply it, since Maven Central takes no `-SNAPSHOT`; Building: JDK 21 on the machine (no toolchain download), `./gradlew build` (which also runs build-logic's tests), `./gradlew dokkaGeneratePublicationHtml` for the API reference, a pointer to …",
              "hash": "5865058744a7"
            }
          },
          {
            "text": "The root `CHANGELOG.md` records the framework line, starting with an `Unreleased` section and an Added entry for this build.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "README, first form. In this order: the title; one paragraph on what the repository is for (the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers, built here and published to Maven Central under `io.github.spartanlaboratories`); Status: nothing is published yet and no library can apply it, since Maven Central takes no `-SNAPSHOT`; Building: JDK 21 on the machine (no toolchain download), `./gradlew build` (which also runs build-logic's tests), `./gradlew dokkaGeneratePublicationHtml` for the API reference, a pointer to …",
              "hash": "5865058744a7"
            }
          },
          {
            "text": "The README gets its first form: purpose, status, building and licence, with its documentation section kept as it is.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "README, first form. In this order: the title; one paragraph on what the repository is for (the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers, built here and published to Maven Central under `io.github.spartanlaboratories`); Status: nothing is published yet and no library can apply it, since Maven Central takes no `-SNAPSHOT`; Building: JDK 21 on the machine (no toolchain download), `./gradlew build` (which also runs build-logic's tests), `./gradlew dokkaGeneratePublicationHtml` for the API reference, a pointer to …",
              "hash": "5865058744a7"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gives the coding rules, the build and test commands, the conventions, the catalogs, the commit scopes and the versioning.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "README, first form. In this order: the title; one paragraph on what the repository is for (the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers, built here and published to Maven Central under `io.github.spartanlaboratories`); Status: nothing is published yet and no library can apply it, since Maven Central takes no `-SNAPSHOT`; Building: JDK 21 on the machine (no toolchain download), `./gradlew build` (which also runs build-logic's tests), `./gradlew dokkaGeneratePublicationHtml` for the API reference, a pointer to …",
              "hash": "5865058744a7"
            }
          }
        ],
        "defense": "Documents only. Every later unit adds its entry under the framework line's `Unreleased` section and its part of the README, so both exist first, beside the licence and the contributor's guide.",
        "steps": [
          {
            "id": "prose",
            "what": "Add `LICENSE`, the README's first form, `CONTRIBUTING.md` and `CHANGELOG.md`.",
            "files": [
              "LICENSE",
              "README.md",
              "CONTRIBUTING.md",
              "CHANGELOG.md"
            ],
            "check": "the README's `## Documentation` section unchanged",
            "link": "plan.md#prose-stage-prose"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md §6, §8",
        "link": "plan.md#prose-stage-prose"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`LICENSE` is KotlinBottools' Apache 2.0 text, whose appendix reads \"Copyright 2026 Spartan Laboratories\".",
            "state": "as-planned",
            "ref": "final-implementation.md#prose",
            "excerpt": {
              "ref": "final-implementation.md#prose",
              "heading": "Prose",
              "paragraph": "`LICENSE`: KotlinBottools' blob, whose appendix already reads \"Copyright 2026 Spartan Laboratories\". · `README.md`: its title and its `## Documentation` section as they were, with the purpose paragraph, Status, Building and Licence added. Building says that `./gradlew dokkaGeneratePublicationHtml` renders the API reference into `build/dokka/html` and, while no module is in the build, writes no page (deviation 8). · `CONTRIBUTING.md`: coding rules, build and test commands, `build-logic`'s five conventions, the catalogs, commit scopes and versioning. · `CHANGELOG.md`: KotlinBottools' Keep a …",
              "hash": "8a91d1f065c8"
            }
          },
          {
            "text": "`CHANGELOG.md` opens with the Keep a Changelog header and the organization's versioning standard, then `## [Unreleased]` with one Added entry for the repository's build.",
            "state": "as-planned",
            "ref": "final-implementation.md#prose",
            "excerpt": {
              "ref": "final-implementation.md#prose",
              "heading": "Prose",
              "paragraph": "`LICENSE`: KotlinBottools' blob, whose appendix already reads \"Copyright 2026 Spartan Laboratories\". · `README.md`: its title and its `## Documentation` section as they were, with the purpose paragraph, Status, Building and Licence added. Building says that `./gradlew dokkaGeneratePublicationHtml` renders the API reference into `build/dokka/html` and, while no module is in the build, writes no page (deviation 8). · `CONTRIBUTING.md`: coding rules, build and test commands, `build-logic`'s five conventions, the catalogs, commit scopes and versioning. · `CHANGELOG.md`: KotlinBottools' Keep a …",
              "hash": "8a91d1f065c8"
            }
          },
          {
            "text": "The README gains its purpose paragraph and its Status, Building and Licence sections around the Documentation section, kept unchanged.",
            "state": "as-planned",
            "ref": "final-implementation.md#prose",
            "excerpt": {
              "ref": "final-implementation.md#prose",
              "heading": "Prose",
              "paragraph": "`LICENSE`: KotlinBottools' blob, whose appendix already reads \"Copyright 2026 Spartan Laboratories\". · `README.md`: its title and its `## Documentation` section as they were, with the purpose paragraph, Status, Building and Licence added. Building says that `./gradlew dokkaGeneratePublicationHtml` renders the API reference into `build/dokka/html` and, while no module is in the build, writes no page (deviation 8). · `CONTRIBUTING.md`: coding rules, build and test commands, `build-logic`'s five conventions, the catalogs, commit scopes and versioning. · `CHANGELOG.md`: KotlinBottools' Keep a …",
              "hash": "8a91d1f065c8"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gives the coding rules, the build and test commands, `build-logic`'s five conventions, the catalogs, the commit scopes and the versioning.",
            "state": "as-planned",
            "ref": "final-implementation.md#prose",
            "excerpt": {
              "ref": "final-implementation.md#prose",
              "heading": "Prose",
              "paragraph": "`LICENSE`: KotlinBottools' blob, whose appendix already reads \"Copyright 2026 Spartan Laboratories\". · `README.md`: its title and its `## Documentation` section as they were, with the purpose paragraph, Status, Building and Licence added. Building says that `./gradlew dokkaGeneratePublicationHtml` renders the API reference into `build/dokka/html` and, while no module is in the build, writes no page (deviation 8). · `CONTRIBUTING.md`: coding rules, build and test commands, `build-logic`'s five conventions, the catalogs, commit scopes and versioning. · `CHANGELOG.md`: KotlinBottools' Keep a …",
              "hash": "8a91d1f065c8"
            }
          }
        ],
        "files": [
          "LICENSE",
          "CHANGELOG.md",
          "README.md",
          "CONTRIBUTING.md"
        ]
      }
    },
    {
      "id": "version-lines",
      "group": "Release",
      "name": "The two version lines",
      "system": "repository-build",
      "where": "build-logic/, CONTRIBUTING.md",
      "gap": {
        "kind": "missing",
        "summary": "Nothing declares a version. The framework line (the three plugin modules and the catalog) and the markers line are released apart, so each needs one declaration, at `1.0.0-SNAPSHOT` until the last unit releases both at `1.0.0`.",
        "evidence": [
          "#1's `architecture.md:53-56` — two version lines; every build is `1.0.0-SNAPSHOT` until every unit has landed, and the last unit releases both at `1.0.0`",
          "#1's `architecture.md:339-340` — one declaration per line, and `CONTRIBUTING.md` says where each is set, which artifacts share it and which CHANGELOG records each",
          "`README.md:1-6` — the baseline holds no `CONTRIBUTING.md`"
        ],
        "source": "../architecture.md §1, §6.1",
        "link": "../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files"
      },
      "options": [
        {
          "id": "two-declarations",
          "name": "One declaration per version line",
          "summary": "The framework line, read by its four modules, and the markers line each have one declaration, documented in `CONTRIBUTING.md`; no module is published.",
          "verdict": "accepted",
          "why": "The plugin modules and the catalog are released together, the markers only when they change, and no unit publishes before the first release.",
          "source": "../architecture.md §1, §6.1",
          "link": "../architecture.md#1-requirements"
        },
        {
          "id": "constants-in-build-logic",
          "name": "Two constants in one Kotlin file in `build-logic`",
          "verdict": "declined",
          "why": "The entry `version` in the root `gradle.properties` is Gradle's own key, so it sets every project's `project.version`; a constant in `build-logic` sets nothing by itself.",
          "source": "plan.md §1",
          "link": "plan.md#1-requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The root `gradle.properties` declares the framework line as `version`, Gradle's own key, at `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "The root `gradle.properties` declares the markers line as `markersVersion`, at `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
            "excerpt": {
              "ref": "plan.md#53-the-settings-the-root-build-and-the-properties",
              "heading": "5.3 The settings, the root build and the properties",
              "paragraph": "`settings.gradle.kts`. `pluginManagement { includeBuild(\"build-logic\"); repositories { mavenCentral() } }`; `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() }; versionCatalogs { create(\"buildLibs\") { from(files(\"gradle/build.versions.toml\")) } } }` (`libs` is the default file); `rootProject.name = \"SpartanLabsBuildFramework\"`; no `include`. Why `FAIL_ON_PROJECT_REPOS`: Maven Central is the only repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might add …",
              "hash": "8ff00d80874b"
            }
          },
          {
            "text": "`CONTRIBUTING.md` names the modules each line covers and the CHANGELOG that records each line's changes.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "README, first form. In this order: the title; one paragraph on what the repository is for (the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers, built here and published to Maven Central under `io.github.spartanlaboratories`); Status: nothing is published yet and no library can apply it, since Maven Central takes no `-SNAPSHOT`; Building: JDK 21 on the machine (no toolchain download), `./gradlew build` (which also runs build-logic's tests), `./gradlew dokkaGeneratePublicationHtml` for the API reference, a pointer to …",
              "hash": "5865058744a7"
            }
          },
          {
            "text": "A gating test accepts any `Major.Feature.MinorChange` version in both entries, with or without `-SNAPSHOT`.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "Tests follow R-12 and run on JUnit 5 (R-1162); as in KotlinBottools' tests, assertions come from `kotlin.test` and the JUnit annotation is imported as `JUnitTest`. Packages are `com.spartanlabs.testing.<set>.buildlogic`; support code is in `com.spartanlabs.testing.support.buildlogic`. Paths are under `build-logic/src/test/kotlin/com/spartanlabs/testing/`.",
              "hash": "867c385006d3"
            }
          }
        ],
        "defense": "The two lines are released apart, so each has one declaration in the root `gradle.properties`, the framework line on Gradle's own `version` key. Nothing moves until the first release, and the gating test already accepts that release's move to `1.0.0`.",
        "steps": [
          {
            "id": "repository-files",
            "what": "Declare `version` and `markersVersion` at `1.0.0-SNAPSHOT` in the root `gradle.properties`.",
            "files": [
              "gradle.properties"
            ],
            "check": "`RootBuildFilesGatingTest`",
            "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
          },
          {
            "id": "prose",
            "what": "Name each line's modules and CHANGELOG in `CONTRIBUTING.md`'s Versioning section.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the section names the five modules of the two lines",
            "link": "plan.md#prose-stage-prose"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`: `version` and `markersVersion` in `Major.Feature.MinorChange` form, with or without `-SNAPSHOT`"
        ],
        "risks": [
          "The markers' script must set its version before applying the publication convention, which reads it once."
        ],
        "source": "plan.md §1, §5.3, §6, §9",
        "link": "plan.md#53-the-settings-the-root-build-and-the-properties"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The root `gradle.properties` declares the framework line as `version` at `1.0.0-SNAPSHOT`, with a comment naming its modules.",
            "state": "as-planned",
            "ref": "final-implementation.md#repository-files",
            "excerpt": {
              "ref": "final-implementation.md#repository-files",
              "heading": "Repository files",
              "paragraph": "The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names. · `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks, with two comments of its own in the first (deviation 7): one above `!gradle/wrapper/gradle-wrapper.jar`, saying the wrapper's jar is not ignored where a wider rule ignores jars, and one above the negations under `src/main` and `src/test`, saying a directory named `build`, `out` or `bin` there is a source package, not …",
              "hash": "5297f7a7d3d0"
            }
          },
          {
            "text": "It declares the markers line as `markersVersion` at `1.0.0-SNAPSHOT`.",
            "state": "as-planned",
            "ref": "final-implementation.md#repository-files",
            "excerpt": {
              "ref": "final-implementation.md#repository-files",
              "heading": "Repository files",
              "paragraph": "The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names. · `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks, with two comments of its own in the first (deviation 7): one above `!gradle/wrapper/gradle-wrapper.jar`, saying the wrapper's jar is not ignored where a wider rule ignores jars, and one above the negations under `src/main` and `src/test`, saying a directory named `build`, `out` or `bin` there is a source package, not …",
              "hash": "5297f7a7d3d0"
            }
          },
          {
            "text": "`CONTRIBUTING.md`'s Versioning section names each line's modules and the CHANGELOG that records it: the root `CHANGELOG.md` for the framework line, `markers-core/CHANGELOG.md` for the markers line.",
            "state": "as-planned",
            "ref": "final-implementation.md#prose",
            "excerpt": {
              "ref": "final-implementation.md#prose",
              "heading": "Prose",
              "paragraph": "`LICENSE`: KotlinBottools' blob, whose appendix already reads \"Copyright 2026 Spartan Laboratories\". · `README.md`: its title and its `## Documentation` section as they were, with the purpose paragraph, Status, Building and Licence added. Building says that `./gradlew dokkaGeneratePublicationHtml` renders the API reference into `build/dokka/html` and, while no module is in the build, writes no page (deviation 8). · `CONTRIBUTING.md`: coding rules, build and test commands, `build-logic`'s five conventions, the catalogs, commit scopes and versioning. · `CHANGELOG.md`: KotlinBottools' Keep a …",
              "hash": "8a91d1f065c8"
            }
          },
          {
            "text": "`RootBuildFilesGatingTest` accepts any `Major.Feature.MinorChange` version in both entries, with or without `-SNAPSHOT`, and passes.",
            "state": "as-planned",
            "ref": "final-implementation.md#helpers",
            "excerpt": {
              "ref": "final-implementation.md#helpers",
              "heading": "Helpers",
              "paragraph": "Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:",
              "hash": "da5c5608f834"
            }
          }
        ],
        "files": [
          "gradle.properties",
          "CONTRIBUTING.md",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt"
        ]
      }
    },
    {
      "id": "markers-conventions",
      "group": "Left for later",
      "name": "The markers' conventions",
      "system": "repository-build",
      "where": "build-logic/",
      "gap": {
        "kind": "missing",
        "summary": "The design gives the repository build the markers' conventions, but this unit leaves them out. The multiplatform library with its JVM target and the JavaScript compile check arrive with the markers module.",
        "evidence": [
          "#1's `architecture.md:332` — the repository build owns the conventions for the markers",
          "#1's `architecture.md:906` — unit 1's scope takes the conventions for plugin modules, published modules and tests, not the markers'",
          "#1's `architecture.md:914` — the markers unit brings `markers-core` and `markers-core-commoncheck` with their conventions in `build-logic`"
        ],
        "source": "../architecture.md §6.1, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "leave-to-markers-unit",
          "name": "Leave them to the markers unit",
          "summary": "The markers' conventions land with the modules they configure.",
          "verdict": "accepted",
          "why": "The design's decomposition puts them in the markers unit, beside `markers-core` and `markers-core-commoncheck`.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The markers' conventions, the multiplatform library and the JavaScript compile check, arrive with the markers module, which adds them to `build-logic`.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The markers' conventions (multiplatform, the JavaScript compile check): unit `markers`. · Building `test-harness` and `acceptance-tests` with a release of the framework (architecture F10). The conventions are separate plugins so that a module can later take one concern from a release and the nested-build convention from here. · Any published module, its publication contents, or its tests. No module is included in this unit. · detekt and explicit API mode on unpublished modules (`buildframework.kotlin-jvm` applies neither). · The Kotlin DSL's extension functions for plugin modules …",
              "hash": "5a99ec7b531a"
            }
          }
        ],
        "defense": "Left as is here: the markers' conventions land with the modules they configure, and that unit adds them to `build-logic`. This unit leaves it the `markersVersion` entry and a repositories mode it may relax.",
        "risks": [
          "The repositories mode fails a project-level repository, which the JavaScript target adds for Node and Yarn; the markers unit relaxes the mode or declares the repository in the settings."
        ],
        "source": "plan.md §4, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`build-logic` was built with its five conventions and none for the markers; the root properties carry `markersVersion`, the settings keep the repositories mode the markers module may relax, and the markers' conventions are left to #11.",
            "state": "as-planned",
            "ref": "consequences.md#6-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups-this-unit-leaves",
              "heading": "6. Follow-ups this unit leaves",
              "paragraph": "",
              "hash": "267f41f00ae6"
            }
          }
        ]
      }
    },
    {
      "id": "release-built-modules",
      "group": "Left for later",
      "name": "Building the two test modules with a release",
      "system": "repository-build",
      "where": "test-harness/, acceptance-tests/",
      "gap": {
        "kind": "missing",
        "summary": "After the first release the design has the latest release build `test-harness` and `acceptance-tests` at a pinned version. Nothing can do it yet: nothing is on Maven Central before the first release, and Central takes no `-SNAPSHOT`.",
        "evidence": [
          "#1's `architecture.md:227-230` — F10: the pinned release, the root `apply false` line, the two modules on the JVM library plugin and a Dependabot file that moves the pin; nothing in this work can do it",
          "#1's `architecture.md:279-282` — the first release can be built no other way; after it, the latest release builds the two unpublished Kotlin/JVM modules"
        ],
        "source": "../architecture.md §4, §5",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "leave-to-f10",
          "name": "Leave it to F10",
          "summary": "Its own issue, once `1.0.0` is on Maven Central; until then `build-logic` builds every module, laid out by concern so the two modules can later take theirs from a release.",
          "verdict": "accepted",
          "why": "Nothing is on Central before the first release, so no release exists to build with.",
          "source": "../architecture.md §4, §5",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "build-logic-after-release",
          "name": "`build-logic` building every module after the first release too",
          "verdict": "declined",
          "why": "The framework's conventions would then run on sample libraries in the tests and never on a module of this repository, and nothing here would use the artifacts as Central serves them.",
          "wins": "If no bot and no one moved the pin after a release: a pin nobody moves goes stale.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "release-compile-conventions",
          "name": "The plugin modules' compile, analysis and test conventions from the release too",
          "verdict": "declined",
          "why": "Each plugin module would be configured from two sources, and the JVM library plugin beside `java-gradle-plugin` on one module is untested, for little more than the two test modules give.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "dynamic-version",
          "name": "A dynamic version in place of the pin",
          "verdict": "declined",
          "why": "One commit could resolve another release on another day, so a release tag could not be rebuilt as it was, and a defective release would reach every build, its own fix's included; a lock file would then be the pin, and no bot moves it.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Building `test-harness` and `acceptance-tests` with a release is left to F10, since nothing of the framework is on Maven Central before the first release.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The markers' conventions (multiplatform, the JavaScript compile check): unit `markers`. · Building `test-harness` and `acceptance-tests` with a release of the framework (architecture F10). The conventions are separate plugins so that a module can later take one concern from a release and the nested-build convention from here. · Any published module, its publication contents, or its tests. No module is included in this unit. · detekt and explicit API mode on unpublished modules (`buildframework.kotlin-jvm` applies neither). · The Kotlin DSL's extension functions for plugin modules …",
              "hash": "5a99ec7b531a"
            }
          },
          {
            "text": "The conventions stay separate plugins, so that a module can later take one concern from a release and the nested-build convention from `build-logic`.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The markers' conventions (multiplatform, the JavaScript compile check): unit `markers`. · Building `test-harness` and `acceptance-tests` with a release of the framework (architecture F10). The conventions are separate plugins so that a module can later take one concern from a release and the nested-build convention from here. · Any published module, its publication contents, or its tests. No module is included in this unit. · detekt and explicit API mode on unpublished modules (`buildframework.kotlin-jvm` applies neither). · The Kotlin DSL's extension functions for plugin modules …",
              "hash": "5a99ec7b531a"
            }
          }
        ],
        "defense": "Left as is: nothing of the framework is on Maven Central before the first release, so `build-logic` builds every module until #23 takes the two test modules onto a release. The conventions are separate plugins by concern so that those modules can later take one concern from a release.",
        "source": "plan.md §4, §12",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No module is built with a release: nothing of the framework is published, neither test module exists yet, and building them with the latest release is left to #23.",
            "state": "as-planned",
            "ref": "consequences.md#5-neighbouring-issues",
            "excerpt": {
              "ref": "consequences.md#5-neighbouring-issues",
              "heading": "5. Neighbouring issues",
              "paragraph": "[#22][i22], open: the organization's Dokka theme shipped with the framework (F9). Until it lands, the theme lives at R-104's paths, which this unit lays down from KotlinBottools' copy. · [#23][i23], open: `test-harness` and `acceptance-tests` built by the latest release (F10). It relies on the conventions being separate plugins, so that a module can take one concern from a release and the nested-build convention from `build-logic`, and it puts the pinned release in a `[plugins]` table of `gradle/build.versions.toml`.",
              "hash": "810994955d5f"
            }
          },
          {
            "text": "The five conventions were built as separate plugins, each applied by its own file-name id, so a module can later take one concern from a release.",
            "state": "as-planned",
            "ref": "final-implementation.md#conventions",
            "excerpt": {
              "ref": "final-implementation.md#conventions",
              "heading": "Conventions",
              "paragraph": "Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:",
              "hash": "3af7c626944d"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published. The repository gains its own build: the wrapper, the two catalog files, an unpublished `build-logic` with five conventions and its tests, both version lines at `1.0.0-SNAPSHOT`, the root Dokka aggregate, the licence and its first prose. The later units build on its seams: the conventions' ids, the TestKit properties and lock, the `test` repositories and the version entries.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "every build stays at `1.0.0-SNAPSHOT`, and no module is included yet"
    },
    "downstream": [
      {
        "who": "Anyone building the repository",
        "kind": "operator",
        "system": "repository-build",
        "effect": "additive",
        "summary": "`./gradlew build` now runs, and its `check` runs `build-logic`'s tests; the API documentation task stays off `check`. A build needs a JDK 21 that Gradle finds on the machine, since none is downloaded, and fails on a repository declared in a project.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#4, the TestKit harness",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Takes the two TestKit system properties, the single-permit lock and the 30-minute timeout on the three nested-build tasks, and the per-module `test` repository its published plugin source reads from.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#5, continuous integration",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Takes the root `build` and `check`, and the API documentation task off `check`. A set's task exists only where a module declares the set, so a job that names one earlier needs a lifecycle task at the root.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#6, #7 and #8, the three plugin modules",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Each applies the plugin-module, test-set, nested-build and publication conventions and joins the settings and the root aggregate.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#10, the published version catalog",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Takes the version-catalog platform of the publication convention, and `gradle/libs.versions.toml` as the published catalog's source; the second catalog file is never published.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#11, the markers module",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Takes `markersVersion`, the repositories mode its JavaScript target runs into, and the standard library left to each module to declare; it adds its own conventions to `build-logic`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#12, #13 and #14",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The acceptance tests read the `test` repositories, unsigned at a snapshot version; the project site takes the aggregate's output and the branding files; the first release moves both version entries to `1.0.0`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "KotlinBottools",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Its files are copied from its `main` at `84ed6ea`; it is not changed.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "adaptation": [
      {
        "who": "#6, the base plugin",
        "system": null,
        "need": "required",
        "summary": "Creates the detekt baseline file at its path before any module applies `buildframework.plugin-module`, since detekt fails on a listed file that is missing, and adds its opt-in marker to that convention.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#6, #7 and #8, the three plugin modules",
        "system": null,
        "need": "required",
        "summary": "Each sits directly under the root directory, in a directory named as its project, where the parent's layout places it: `themeDokka()` builds the module's Dokka source link, `<repository>/blob/main/<module name>/src`, from the project's name.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#11, the markers module",
        "system": null,
        "need": "required",
        "summary": "Sets its version from `markersVersion` before applying `buildframework.publication`, which reads the version once, and relaxes the repositories mode or declares the Node and Yarn repository in the settings if its JavaScript target needs it. If its Dokka configuration goes through `themeDokka()`, it also sits directly under the root directory, in a directory named as its project.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The repository's own files",
        "system": "repository-build",
        "need": "none",
        "summary": "Nothing to adopt: the repository had no build, and its README keeps its documentation section.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md",
    "dump": {
      "computed": {
        "base": "94b4402",
        "merge": "bebeca7",
        "from": "git"
      },
      "dumps": []
    },
    "changes": [
      {
        "what": "The three plugin modules each sit directly under the root directory, in a directory named as its project.",
        "why": "`themeDokka()` builds a module's Dokka source link from the project's name, so the link is right only for a module whose directory sits directly under the root directory under that name; its KDoc states the precondition.",
        "when": "#3 landing",
        "ref": "consequences.md#4-sibling-units",
        "entry": "adaptation.1"
      },
      {
        "what": "The markers module takes the same layout if its Dokka configuration goes through `themeDokka()`.",
        "why": "`themeDokka()` builds a module's Dokka source link from the project's name, so the link is right only for a module whose directory sits directly under the root directory under that name; its KDoc states the precondition.",
        "when": "#3 landing",
        "ref": "consequences.md#4-sibling-units",
        "entry": "adaptation.2"
      }
    ]
  },
  "tests": {
    "updated": "2026-12-07T03:49:12Z",
    "added": [
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
        "tests": 7,
        "stage": "helpers",
        "rows": [
          "catalogs",
          "build-logic"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionIdsGatingTest.kt",
        "tests": 5,
        "stage": "conventions",
        "rows": [
          "build-logic",
          "test-conventions"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 12,
        "stage": "helpers",
        "rows": [
          "wrapper",
          "settings-and-root",
          "version-lines",
          "dokka-aggregate",
          "build-logic"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "BrandingGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/BrandingGatingTest.kt",
        "tests": 4,
        "stage": "helpers",
        "rows": [
          "dokka-aggregate"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "KotlinJvmConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/KotlinJvmConventionComponentTest.kt",
        "tests": 4,
        "stage": "conventions",
        "rows": [
          "build-logic"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "tests": 22,
        "stage": "conventions",
        "rows": [
          "published-module-convention"
        ],
        "result": {
          "state": "passed",
          "passed": 20,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
        "tests": 10,
        "stage": "conventions",
        "rows": [
          "plugin-module-convention"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "TestSetsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
        "tests": 14,
        "stage": "conventions",
        "rows": [
          "test-conventions"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "NestedBuildTestsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/NestedBuildTestsConventionComponentTest.kt",
        "tests": 5,
        "stage": "conventions",
        "rows": [
          "test-conventions"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "TestSetDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetDeterministicTest.kt",
        "tests": 6,
        "stage": "helpers",
        "rows": [
          "test-conventions"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "TestSetSelectionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/TestSetSelectionDeterministicTest.kt",
        "tests": 4,
        "stage": "helpers",
        "rows": [
          "test-conventions"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "tests": 3,
        "rows": [
          "build-logic",
          "plugin-module-convention",
          "published-module-convention",
          "test-conventions"
        ],
        "stage": "conventions",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "TestEnvironmentGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/TestEnvironmentGatingTest.kt",
        "tests": 2,
        "rows": [
          "build-logic"
        ],
        "stage": "helpers",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-07T03:46:38Z"
        }
      },
      {
        "class": "TestEnvironmentComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestEnvironmentComponentTest.kt",
        "tests": 2,
        "rows": [
          "build-logic"
        ],
        "stage": "helpers"
      }
    ],
    "amended": [],
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-06",
    "items": [
      {
        "issue": 3,
        "title": "The repository's own build",
        "state": "OPEN"
      },
      {
        "issue": 4,
        "title": "The TestKit harness",
        "state": "OPEN"
      },
      {
        "issue": 5,
        "title": "Continuous integration",
        "state": "OPEN"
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
  "notes": {},
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "repository-build": "../../../dashboards/repository-build/index.html"
    }
  }
}
);
