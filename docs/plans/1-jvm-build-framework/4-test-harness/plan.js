/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 4,
  "slug": "4-test-harness",
  "folder": "docs/plans/1-jvm-build-framework/4-test-harness",
  "kind": "issue",
  "title": "The TestKit harness",
  "issueTitle": "The TestKit harness",
  "function": "Adds the unpublished `test-harness` module, the harness every later unit of #1 whose tests start a nested build takes: KotlinBottools' and WebTools' TestKit helpers for the workspace, nested builds, sample projects and the report readers, made generic, a plugin source that gives a sample build the framework's plugins from a module's injected classpath or from a file repository at a version, and a throwaway signing key, each with its component tests. A smoke test proves a nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves from a file repository. Nothing is published, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-08T00:13:43Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-4-test-harness",
  "baseline": {
    "ref": "main",
    "sha": "bebeca74777aab6154a98a8f3538cf07c7affce2",
    "date": "2026-12-07"
  },
  "asBuilt": {
    "sha": "753b9370250732a3316f1153dbadc8e8d2b3b354",
    "merge": "753b9370250732a3316f1153dbadc8e8d2b3b354",
    "pr": 25,
    "date": "2026-12-13",
    "at": "2026-12-13T06:46:31Z",
    "commits": [
      {
        "sha": "cc52bfd",
        "at": "2026-12-08T00:49:54Z",
        "step": "research"
      },
      {
        "sha": "5ee82a3",
        "at": "2026-12-08T01:06:25Z",
        "step": "research"
      },
      {
        "sha": "0829f2f",
        "at": "2026-12-08T01:21:51Z",
        "step": "research"
      },
      {
        "sha": "1f4f518",
        "at": "2026-12-08T01:23:33Z",
        "step": "research"
      },
      {
        "sha": "7c8a30b",
        "at": "2026-12-08T03:10:14Z",
        "step": "research"
      },
      {
        "sha": "e38879a",
        "at": "2026-12-08T03:23:52Z",
        "step": "research"
      },
      {
        "sha": "8d386cb",
        "at": "2026-12-08T03:54:56Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "bebeca7",
        "merge": "753b937",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 99,
        "add": 87910,
        "del": 7949,
        "byKind": {
          "code": {
            "files": 12,
            "add": 1532,
            "del": 0
          },
          "tests": {
            "files": 49,
            "add": 5842,
            "del": 9
          },
          "build": {
            "files": 5,
            "add": 166,
            "del": 4
          },
          "documents": {
            "files": 17,
            "add": 35795,
            "del": 4
          },
          "boards": {
            "files": 16,
            "add": 44575,
            "del": 7932
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 30,
          "add": 80320,
          "del": 7932,
          "kinds": {
            "documents": 35745,
            "boards": 52507
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 26,
              "add": 80229,
              "del": 7860,
              "kinds": {
                "documents": 35745,
                "boards": 52344
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 23,
                  "add": 79143,
                  "del": 7649,
                  "kinds": {
                    "documents": 35745,
                    "boards": 51047
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/4-test-harness/",
                      "files": 16,
                      "add": 62402,
                      "del": 0,
                      "kinds": {
                        "documents": 35742,
                        "boards": 26660
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-jvm-build-framework/3-repository-build/",
                      "files": 3,
                      "add": 5016,
                      "del": 2502,
                      "kinds": {
                        "boards": 7518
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
              "add": 91,
              "del": 72,
              "kinds": {
                "boards": 163
              },
              "system": null
            }
          ]
        },
        {
          "path": "test-harness/",
          "files": 60,
          "add": 7474,
          "del": 0,
          "kinds": {
            "code": 1532,
            "tests": 5797,
            "build": 145
          },
          "system": "test-harness",
          "children": [
            {
              "path": "test-harness/src/",
              "files": 59,
              "add": 7367,
              "del": 0,
              "kinds": {
                "code": 1532,
                "tests": 5797,
                "build": 38
              },
              "system": "test-harness",
              "children": [
                {
                  "path": "test-harness/src/test/",
                  "files": 46,
                  "add": 5797,
                  "del": 0,
                  "kinds": {
                    "tests": 5797
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/test/kotlin/",
                      "files": 44,
                      "add": 5786,
                      "del": 0,
                      "kinds": {
                        "tests": 5786
                      },
                      "system": "test-harness"
                    },
                    {
                      "path": "test-harness/src/test/resources/",
                      "files": 2,
                      "add": 11,
                      "del": 0,
                      "kinds": {
                        "tests": 11
                      },
                      "system": "test-harness"
                    }
                  ]
                },
                {
                  "path": "test-harness/src/main/",
                  "files": 13,
                  "add": 1570,
                  "del": 0,
                  "kinds": {
                    "code": 1532,
                    "build": 38
                  },
                  "system": "test-harness",
                  "children": [
                    {
                      "path": "test-harness/src/main/kotlin/",
                      "files": 12,
                      "add": 1532,
                      "del": 0,
                      "kinds": {
                        "code": 1532
                      },
                      "system": "test-harness"
                    },
                    {
                      "path": "test-harness/src/main/resources/",
                      "files": 1,
                      "add": 38,
                      "del": 0,
                      "kinds": {
                        "build": 38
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
          "path": "build-logic/",
          "files": 4,
          "add": 50,
          "del": 12,
          "kinds": {
            "tests": 54,
            "build": 8
          },
          "system": "repository-build",
          "children": [
            {
              "path": "build-logic/src/",
              "files": 3,
              "add": 45,
              "del": 9,
              "kinds": {
                "tests": 54
              },
              "system": "repository-build",
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 3,
                  "add": 45,
                  "del": 9,
                  "kinds": {
                    "tests": 54
                  },
                  "system": "repository-build",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 3,
                      "add": 45,
                      "del": 9,
                      "kinds": {
                        "tests": 54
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
          "add": 11,
          "del": 0,
          "kinds": {
            "build": 11
          },
          "system": "repository-build"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/dashboard.html",
          "add": 12569,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/plan.md",
          "add": 10057,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/superseded/plan-2026-12-12.md",
          "add": 9742,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/plan.js",
          "add": 7047,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/plan.json",
          "add": 7044,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/superseded/plan-2026-12-08-3.md",
          "add": 6347,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 4066,
          "del": 1735,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 3828,
          "del": 1706,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 3828,
          "del": 1706,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/superseded/plan-2026-12-08-2.md",
          "add": 3857,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/dashboard.html",
          "add": 1672,
          "del": 834,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/plan.js",
          "add": 1672,
          "del": 834,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/3-repository-build/plan.json",
          "add": 1672,
          "del": 834,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/superseded/plan-2026-12-08.md",
          "add": 2024,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/superseded/plan-2026-12-07.md",
          "add": 1608,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt",
          "add": 539,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/research/README.md",
          "add": 522,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/SampleProjectDeterministicTest.kt",
          "add": 513,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/plans/index.html",
          "add": 374,
          "del": 77,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 356,
          "del": 67,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 356,
          "del": 67,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/research/nested-build-jdk.md",
          "add": 404,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/final-implementation.md",
          "add": 356,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt",
          "add": 326,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt",
          "add": 324,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt",
          "add": 295,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PomFileComponentTest.kt",
          "add": 242,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/research/published-plugin-settings.md",
          "add": 226,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt",
          "add": 207,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/research/harness-classpath.md",
          "add": 205,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/consequences.md",
          "add": 197,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/4-test-harness/research/test-logging-backend.md",
          "add": 197,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
          "add": 189,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ProjectWorkspace.kt",
          "add": 181,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ModuleMetadata.kt",
          "add": 176,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/NestedBuildComponentTest.kt",
          "add": 175,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/NestedBuild.kt",
          "add": 174,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/TestReportsComponentTest.kt",
          "add": 173,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
          "add": 173,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
          "add": 165,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ResolutionReportComponentTest.kt",
          "add": 164,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt",
          "add": 162,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ThrowawayPgpKeyComponentTest.kt",
          "add": 157,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/NestedBuildNonFunctionalTest.kt",
          "add": 157,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt",
          "add": 154,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ResolutionReport.kt",
          "add": 143,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/HarnessLogsComponentTest.kt",
          "add": 142,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 72,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/SampleProjectNonFunctionalTest.kt",
          "add": 124,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        },
        {
          "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/LogbackProviderSessionListenerComponentTest.kt",
          "add": 120,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "test-harness"
        }
      ],
      "rest": {
        "files": 49,
        "add": 2437,
        "del": 34
      }
    }
  },
  "systems": [
    {
      "slug": "test-harness",
      "name": "Test harness",
      "slot": 8,
      "top": "Test harness",
      "status": "built",
      "board": "docs/dashboards/test-harness/index.html"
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
    "since": "2026-12-13T06:53:38Z",
    "updated": "2026-12-13T06:53:38Z",
    "detail": "Landed in PR #25.",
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
      "since": "2026-12-08T16:49:43Z"
    },
    "stages": [
      {
        "id": "module",
        "name": "The module",
        "state": "done",
        "rows": [
          "module",
          "workspace-nested-build",
          "sample-project-plugin-source",
          "component-tests"
        ],
        "brief": "The `test-harness` module is in the build with its catalog entries, build script and logging configuration, and the project workspace has its component test.",
        "kind": "work",
        "steps": [
          {
            "id": "settings",
            "name": "Include the module in the root settings",
            "state": "done",
            "finished": "2026-12-08T02:09:43Z"
          },
          {
            "id": "catalogs",
            "name": "Add the four libraries and pin them in the catalog gating test",
            "state": "done",
            "finished": "2026-12-08T02:10:21Z"
          },
          {
            "id": "build-script",
            "name": "Write the module's build script",
            "state": "done",
            "finished": "2026-12-08T02:10:40Z"
          },
          {
            "id": "logging",
            "name": "Write the test logging configuration",
            "state": "done",
            "finished": "2026-12-08T02:10:44Z"
          },
          {
            "id": "workspace",
            "name": "Write ProjectWorkspace and its component test",
            "state": "done",
            "finished": "2026-12-08T02:13:53Z"
          }
        ],
        "started": "2026-12-08T02:08:00Z",
        "finished": "2026-12-08T02:14:08Z",
        "report": "The module test-harness is a project of the root build: the root settings include it, gradle/build.versions.toml holds its four libraries (kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0, bcpg-jdk18on 1.87) and the catalog gating test pins them, its build script and test logging configuration are as the plan gives them, and ProjectWorkspace has its component tests. Commands run: ./gradlew :build-logic:gatingTest passed; ./gradlew :test-harness:componentTest passed, 12 component tests; ./gradlew :test-harness:outgoingVariants --variant apiElements recorded; ./gradlew :test-harness:build passed. The module compiles at Kotlin API version 2.4 beside both standard libraries with no warning. Whether api(gradleTestKit()) reaches a consumer is not shown by the variant report and stays for the first consumer. One deviation: SampleProject.kt arrives in this stage in part (the class with files, withFile and EMPTY), because ProjectWorkspace.write takes a SampleProject and cannot compile without it; the next stage adds the rest. One finding: the slf4j.provider system property on the module's Test tasks also reaches Gradle's own test worker, which prints an SLF4J error and a ClassNotFoundException stack trace as each test JVM starts; the tasks pass and logback is the tests' backend."
      },
      {
        "id": "samples",
        "name": "Samples and nested builds",
        "state": "done",
        "rows": [
          "sample-project-plugin-source",
          "workspace-nested-build",
          "component-tests"
        ],
        "brief": "A test can describe a sample build, choose how it gets its plugins and run it as a nested build.",
        "kind": "work",
        "steps": [
          {
            "id": "quoting",
            "name": "Write the Kotlin string quoting",
            "state": "done",
            "finished": "2026-12-08T02:15:23Z"
          },
          {
            "id": "file-repository",
            "name": "Write FileRepository",
            "state": "done",
            "finished": "2026-12-08T02:15:30Z"
          },
          {
            "id": "plugin-source",
            "name": "Write PluginSource and its component test",
            "state": "done",
            "finished": "2026-12-08T02:17:31Z"
          },
          {
            "id": "sample-project",
            "name": "Write SampleProject and its component test",
            "state": "done",
            "finished": "2026-12-08T02:17:37Z"
          },
          {
            "id": "nested-build",
            "name": "Write NestedBuild and its component test",
            "state": "done",
            "finished": "2026-12-08T02:18:27Z"
          }
        ],
        "ref": "plan.md#samples-and-nested-builds-stage-samples-main-directory-test-harnesssrcmainkotlincomspartanlabstestingsupportbuild",
        "started": "2026-12-08T02:14:08Z",
        "finished": "2026-12-08T02:18:37Z",
        "report": "A test can describe a sample build, choose how it gets its plugins and configure a nested build for it: kotlinString, FileRepository, PluginSource (Injected and Published), the rest of SampleProject (withoutFile, under, withGradleProperty, the generated settings and the single-project and multi-project factories) and NestedBuild are written, each with its component tests. PluginSource.repositoryStatements() returns the block line by line, and the generated settings indent those lines in both repositories blocks. The component test of NestedBuild reads the runner's TestKit directory through TestKit's own runner class, because the public GradleRunner has no reader for it. Command run: ./gradlew :test-harness:componentTest passed, 65 component tests in four classes. No deviation in this stage."
      },
      {
        "id": "readers",
        "name": "Readers and the key",
        "state": "done",
        "rows": [
          "report-readers",
          "throwaway-key",
          "sample-project-plugin-source",
          "component-tests"
        ],
        "brief": "A test can read a nested build's reports, module metadata, POMs, resolution reports and class files, and generate a throwaway signing key.",
        "kind": "work",
        "steps": [
          {
            "id": "test-reports",
            "name": "Write TestReports and its component test",
            "state": "done",
            "finished": "2026-12-08T02:21:56Z"
          },
          {
            "id": "module-metadata",
            "name": "Write ModuleMetadata and its component test",
            "state": "done",
            "finished": "2026-12-08T02:21:56Z"
          },
          {
            "id": "jar-classes",
            "name": "Write JarClasses and its component test",
            "state": "done",
            "finished": "2026-12-08T02:21:56Z"
          },
          {
            "id": "pom-file",
            "name": "Write PomFile and its component test",
            "state": "done",
            "finished": "2026-12-08T02:21:56Z"
          },
          {
            "id": "resolution-report",
            "name": "Write ResolutionReport, its script and withResolutionReport",
            "state": "done",
            "finished": "2026-12-08T02:24:01Z"
          },
          {
            "id": "throwaway-key",
            "name": "Write ThrowawayPgpKey and its component test",
            "state": "done",
            "finished": "2026-12-08T02:24:01Z"
          }
        ],
        "ref": "plan.md#readers-and-the-key-stage-readers-same-main-directory",
        "started": "2026-12-08T02:18:37Z",
        "finished": "2026-12-08T02:24:17Z",
        "report": "A test can read what a nested build produced and generate a throwaway signing key: TestReports, ModuleMetadata (read as a JSON tree with kotlinx-serialization-json), JarClasses, PomFile (a dependency now carries its version), ResolutionReport with its report script as a resource of the harness, SampleProject.withResolutionReport and ThrowawayPgpKey (the non-deprecated key-pair constructor of BouncyCastle 1.87) are written, each with its component tests. Command run: ./gradlew :test-harness:componentTest passed, 120 component tests in ten classes. kotlinx-serialization-json 1.13.0 and bcpg-jdk18on 1.87 compile and run under Kotlin 2.5.0 at API version 2.4 with no warning. No deviation in this stage."
      },
      {
        "id": "smoke",
        "name": "Smoke test",
        "state": "done",
        "rows": [
          "smoke-test",
          "nested-jdk"
        ],
        "brief": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository.",
        "kind": "work",
        "steps": [
          {
            "id": "published-files",
            "name": "Write the helpers that read a published repository",
            "state": "done",
            "finished": "2026-12-08T02:25:46Z"
          },
          {
            "id": "smoke-test",
            "name": "Write the smoke test",
            "state": "done",
            "finished": "2026-12-08T02:26:19Z"
          }
        ],
        "started": "2026-12-08T02:24:17Z",
        "finished": "2026-12-08T02:26:42Z",
        "report": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository: the helpers that read a published repository and the smoke test are written. Command run: ./gradlew :test-harness:integrationTest passed on its first run, with a cold TestKit home, in 25 seconds: 8 integration tests, the producer's nested build taking 20 seconds and the three consumers under 3 seconds each; the TestKit home holds 220 MB afterwards. The sample task with a nested JavaLauncher property is configuration-cache compatible; the snapshot plugin resolves by its marker through pluginManagement with exclusiveContent, and the failure text names the artifact and the file repository as the plan asserts; isCurrentJvm prints true for the launcher of the JDK the nested daemon runs on. No deviation in this stage."
      },
      {
        "id": "conventions",
        "name": "Convention samples",
        "state": "done",
        "rows": [
          "convention-samples"
        ],
        "brief": "build-logic's conventions run in nested builds: task execution, set selection, dependency resolution, configuration-cache reuse, the plugin markers and the emptying of the test repository.",
        "kind": "work",
        "steps": [
          {
            "id": "repository-property",
            "name": "Pass the repository directory and declare the copied files as inputs",
            "state": "done",
            "finished": "2026-12-08T02:27:10Z"
          },
          {
            "id": "build-logic-source",
            "name": "Write BuildLogicSource and its component test",
            "state": "done",
            "finished": "2026-12-08T02:28:36Z"
          },
          {
            "id": "samples",
            "name": "Write the two convention samples",
            "state": "done",
            "finished": "2026-12-08T02:29:56Z"
          },
          {
            "id": "kotlin-module-test",
            "name": "Write the Kotlin module integration test",
            "state": "done",
            "finished": "2026-12-08T02:32:19Z"
          },
          {
            "id": "plugin-module-test",
            "name": "Write the plugin module integration test",
            "state": "done",
            "finished": "2026-12-08T02:32:19Z"
          },
          {
            "id": "cache-test",
            "name": "Write the configuration-cache nonfunctional test",
            "state": "done",
            "finished": "2026-12-08T02:32:19Z"
          }
        ],
        "started": "2026-12-08T02:26:42Z",
        "finished": "2026-12-08T02:33:29Z",
        "report": "build-logic's conventions run in nested builds on two samples that include a copy of build-logic: the module's build script passes the repository directory to the integration and nonfunctional tasks and declares the copied files as their inputs; BuildLogicSource, the two convention samples, the Kotlin module and plugin module integration tests and the configuration-cache nonfunctional test are written. Commands run: ./gradlew :test-harness:componentTest passed, 125 component tests in eleven classes; ./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest passed on its first run in 2 minutes 10 seconds: 19 integration tests in three classes and 4 nonfunctional tests in one. The Kotlin module sample took 71 seconds (the first compilation of the copied build-logic and the downloads), the plugin module sample 21 seconds for its two publications, the configuration-cache sample 25 seconds for its two runs and the smoke test 10 seconds; the TestKit home holds 1.1 GB afterwards. Shown by the runs: task execution and set selection, test skipped for an empty selection, dependency resolution at the conventions' versions, the configuration cache stored and reused with the work up to date, the plugin marker with its dependency on the implementation, Java 17 classes and variants, and the test repository emptied before the second publication. Dokka documents the plugin module sample with placeholder theme files; detekt configured with a missing baseline does not fail a build that never runs check; the copied build-logic compiles on the JDK 21 nested daemon; the nested paths stay within the Windows path limit on this machine. No assertion was changed and there is no deviation in this stage."
      },
      {
        "id": "wording",
        "name": "Wording fixes",
        "state": "done",
        "rows": [
          "build-logic-wording"
        ],
        "brief": "componentTest's description and a Dokka test's name say what they cover.",
        "kind": "work",
        "steps": [
          {
            "id": "description",
            "name": "Reword componentTest's description",
            "state": "done",
            "finished": "2026-12-08T02:33:47Z"
          },
          {
            "id": "test-name",
            "name": "Rename the Dokka theme test",
            "state": "done",
            "finished": "2026-12-08T02:33:52Z"
          }
        ],
        "started": "2026-12-08T02:33:29Z",
        "finished": "2026-12-08T02:34:07Z",
        "report": "componentTest's description in build-logic now names the test JVM's environment, and the Dokka theme test of PublicationConventionComponentTest is renamed to say that the theme comes from the root project directory and the footer is the build's constant; its assertions are unchanged. Command run: ./gradlew :build-logic:componentTest passed, 57 component tests in six classes, the renamed test and the two environment tests among them. No deviation in this stage."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "contributing"
        ],
        "brief": "The build, the three nested-build runs and the walkthrough of the test-set instructions have been run and their outcomes recorded.",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "Run ./gradlew build",
            "state": "done",
            "finished": "2026-12-08T02:34:43Z"
          },
          {
            "id": "reuse",
            "name": "Run it again and see the configuration cache reused",
            "state": "done",
            "finished": "2026-12-08T02:34:50Z"
          },
          {
            "id": "component",
            "name": "Run ./gradlew componentTest",
            "state": "done",
            "finished": "2026-12-08T02:35:06Z"
          },
          {
            "id": "integration",
            "name": "Run ./gradlew integrationTest",
            "state": "done",
            "finished": "2026-12-08T02:36:06Z"
          },
          {
            "id": "nonfunctional",
            "name": "Run ./gradlew nonfunctionalTest",
            "state": "done",
            "finished": "2026-12-08T02:36:50Z"
          },
          {
            "id": "dokka",
            "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
            "state": "done",
            "finished": "2026-12-08T02:37:03Z"
          },
          {
            "id": "record",
            "name": "Record the outcomes, the run times and the walkthrough",
            "state": "done",
            "finished": "2026-12-08T02:38:08Z"
          }
        ],
        "started": "2026-12-08T02:34:07Z",
        "finished": "2026-12-08T02:39:22Z",
        "report": "Every command of the stage passed and its outcome is in the as-built record. ./gradlew build ran the component tests of test-harness (125 in eleven classes) and build-logic's tests (100 in fourteen classes) and neither nested-build set; run again, it reused the configuration cache with every task up to date. ./gradlew componentTest ran the 125 component tests of test-harness. ./gradlew integrationTest ran the 19 integration tests in 51 seconds and ./gradlew nonfunctionalTest the 4 nonfunctional tests in 31 seconds, both with the TestKit home already filled. ./gradlew dokkaGeneratePublicationHtml passed with no member module and wrote no page. The walkthrough of CONTRIBUTING.md's test-set instructions on test-harness found no divergence: the import and testSets { declare(...) } work as written, a set's task runs in the module that declares it, a set no module declares has no task, and the nested-build sets are not on check; build-logic's own sets do not run under a root set task, as its own row of the commands table already says. One correction to an earlier stage's report: the smoke test does not itself show that the sample task with a nested JavaLauncher property is configuration-cache compatible, because it asserts nothing about the cache and a build whose entry is discarded also succeeds. The producer's build was therefore run twice by hand outside the tests on Gradle 9.7.1: the entry was stored, then reused, with no problem reported, so the assumption holds on that evidence. No outer-build log holds a warning that the Kotlin Gradle plugin was loaded twice; the one deprecation named is Gradle's, for a toolchain installed by auto-provisioning with no toolchain repository declared.",
        "result": "passed"
      },
      {
        "id": "prose",
        "name": "Prose",
        "state": "done",
        "rows": [
          "readme-changelog",
          "contributing"
        ],
        "brief": "The README, the CHANGELOG and CONTRIBUTING describe the harness and the walkthrough's outcome.",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "Write the README's part",
            "state": "done",
            "finished": "2026-12-08T02:39:53Z"
          },
          {
            "id": "changelog",
            "name": "Write the CHANGELOG entry",
            "state": "done",
            "finished": "2026-12-08T02:40:11Z"
          },
          {
            "id": "contributing",
            "name": "Update CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-08T02:40:41Z"
          }
        ],
        "ref": "plan.md#prose-stage-prose",
        "started": "2026-12-08T02:39:22Z",
        "finished": "2026-12-08T02:42:29Z",
        "report": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend."
      },
      {
        "id": "corrections",
        "name": "Logging and corrections",
        "state": "done",
        "rows": [
          "module",
          "report-readers",
          "component-tests",
          "readme-changelog",
          "contributing"
        ],
        "brief": "The module's tests bind slf4j to logback from a launcher session listener and print no slf4j error, module metadata that lacks a mandatory value fails to parse, and the README and CONTRIBUTING state the first run's measured cost and how a consumer's tests name logback.",
        "steps": [
          {
            "id": "listener",
            "name": "Write LogbackProviderSessionListener, its service file and its component test",
            "state": "done",
            "finished": "2026-12-08T04:04:22Z"
          },
          {
            "id": "build-script",
            "name": "Replace the Test tasks' slf4j.provider property with the launcher dependency",
            "state": "done",
            "finished": "2026-12-08T04:04:45Z"
          },
          {
            "id": "module-metadata",
            "name": "Make ModuleMetadata fail on a missing mandatory value, with its component test",
            "state": "done",
            "finished": "2026-12-08T04:05:40Z"
          },
          {
            "id": "readme",
            "name": "Reword the README's first-run sentence",
            "state": "done",
            "finished": "2026-12-08T04:05:51Z"
          },
          {
            "id": "contributing",
            "name": "Reword CONTRIBUTING's first-run cell and logging point",
            "state": "done",
            "finished": "2026-12-08T04:06:04Z"
          },
          {
            "id": "record",
            "name": "Run the first-run check and record its outcome",
            "state": "done",
            "finished": "2026-12-08T04:09:33Z"
          }
        ],
        "started": "2026-12-08T04:02:55Z",
        "finished": "2026-12-08T04:10:06Z",
        "report": "The tests of test-harness now name logback from a JUnit Platform launcher session listener, LogbackProviderSessionListener, registered by a META-INF/services file in the test resources: when the launcher session opens it sets slf4j.provider and slf4j.internal.verbosity, makes slf4j bind, checks that it bound logback and puts both properties back. The build script no longer sets slf4j.provider on the Test tasks and has junit-platform-launcher as testImplementation. ModuleMetadata.parse fails with an IllegalArgumentException that names the entry, the file and the key when a variant's name, a capability's group, name or version, a dependency's or dependency constraint's group or module, or a file's name is absent or JSON null. README.md and CONTRIBUTING.md give the first run's measured cost, about 1 GB and two to three minutes on a fast connection, and CONTRIBUTING.md tells a module whose tests want logback to name it with a copy of the listener. ./gradlew :test-harness:componentTest passed with 129 tests in twelve classes. The first-run check held in each of its five steps: after ./gradlew :test-harness:clean, ./gradlew build and ./gradlew integrationTest nonfunctionalTest both passed (129 component, 19 integration and 4 nonfunctional tests; the second command took 1 minute 35 seconds with the TestKit home filled) and neither console output holds a line containing SLF4J(; no file under test-harness/build/test-results/ holds one; the listener's three component tests passed in test; and the smoke test's standard output holds thirteen of the harness's info lines in logback-test.xml's pattern, the first from ProjectWorkspace, created TestKit project. The plugin module sample's integration tests parse the module metadata Gradle writes and pass with the stricter reader. The one line of a report that mentions slf4j is kotlin-logging's own startup line, printed once per test JVM. The stage was built to the plan's texts as written, with no departure. A final ./gradlew build passed with the configuration cache reused."
      },
      {
        "id": "sets",
        "name": "Test sets and security controls",
        "state": "done",
        "rows": [
          "module",
          "workspace-nested-build",
          "sample-project-plugin-source",
          "report-readers",
          "throwaway-key",
          "component-tests",
          "smoke-test",
          "readme-changelog",
          "contributing"
        ],
        "brief": "Each of the module's tests is in the set whose definition it meets, with the gating and deterministic sets declared; `NestedBuild` takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the harness's security controls have nonfunctional tests; and the README, CONTRIBUTING and the CHANGELOG name the sets.",
        "steps": [
          {
            "id": "nested-build",
            "name": "Give NestedBuild an environment parameter, with the runner's component cases",
            "state": "done",
            "finished": "2026-12-08T14:29:44Z"
          },
          {
            "id": "workspace",
            "name": "Name workspaces at random and fail on a name in use, with the create failure case",
            "state": "done",
            "finished": "2026-12-08T14:30:18Z"
          },
          {
            "id": "containment",
            "name": "Keep every sample path inside its workspace",
            "state": "done",
            "finished": "2026-12-08T14:31:38Z"
          },
          {
            "id": "sets",
            "name": "Declare the gating and deterministic sets and give gatingTest and test the repository directory",
            "state": "done",
            "finished": "2026-12-08T14:32:15Z"
          },
          {
            "id": "deterministic",
            "name": "Move the pure cases into the deterministic set and add the quoting and text cases",
            "state": "done",
            "finished": "2026-12-08T14:33:53Z"
          },
          {
            "id": "component",
            "name": "Add the array and object cases of ModuleMetadata",
            "state": "done",
            "finished": "2026-12-08T14:34:12Z"
          },
          {
            "id": "listener",
            "name": "Give the launcher session listener a constructor for its bind and move its live checks to gating",
            "state": "done",
            "finished": "2026-12-08T14:34:33Z"
          },
          {
            "id": "gating",
            "name": "Write the gating tests of each part and of the declared sets",
            "state": "done",
            "finished": "2026-12-08T14:34:51Z"
          },
          {
            "id": "nonfunctional",
            "name": "Write the nonfunctional tests of the security controls",
            "state": "done",
            "finished": "2026-12-08T14:36:24Z"
          },
          {
            "id": "smoke",
            "name": "Add buildAndFail on a passing build to the smoke test",
            "state": "done",
            "finished": "2026-12-08T14:37:56Z"
          },
          {
            "id": "docs",
            "name": "Name the sets in the README, CONTRIBUTING and the CHANGELOG",
            "state": "done",
            "finished": "2026-12-08T14:38:04Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcome",
            "state": "done",
            "finished": "2026-12-08T14:45:12Z"
          }
        ],
        "started": "2026-12-08T14:23:18Z",
        "finished": "2026-12-08T14:45:12Z",
        "report": "Stage Test sets and security controls is built. The module declares the gating, component, deterministic, integration and nonfunctional sets, and each test is in the set whose definition it meets: three gating classes, nine deterministic classes holding the pure cases moved out of the component set with fourteen new ones, and five nonfunctional classes for the security controls. NestedBuild takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the launcher session listener has a constructor for its bind; the smoke test shows buildAndFail throwing on a passing build; and the README, CONTRIBUTING and the CHANGELOG name the sets. The build passes with the 165 gating, component and deterministic tests, the 11 nonfunctional tests and the 25 integration tests pass, and no result holds an slf4j error. A project property planted in the test JVM's environment does not reach a nested build, and the same build reads it when its variable is passed to it."
      },
      {
        "id": "coverage",
        "name": "Seams and coverage",
        "state": "done",
        "rows": [
          "module",
          "workspace-nested-build",
          "sample-project-plugin-source",
          "report-readers",
          "throwaway-key",
          "component-tests",
          "smoke-test",
          "convention-samples",
          "readme-changelog"
        ],
        "brief": "Every input from outside a test of the harness is one the test gives: a workspace's random source, a key's creation time and random source, a file repository's URL; a workspace's deletion follows no link; a sample refuses the names Windows keeps for devices and a module name that ends with a dot; every runner is out of debug mode and a report needs a configuration; each documented branch, text form and log line of the harness and its test support has a case; the repository controls, the scrub and the report script's configuration cache are shown in nested builds; and the CHANGELOG names the new controls.",
        "steps": [
          {
            "id": "workspace",
            "name": "Give ProjectWorkspace.create a random source and delete a workspace without following links, with the shared log recorder and their cases",
            "state": "done",
            "finished": "2026-12-08T20:28:56Z"
          },
          {
            "id": "file-repository",
            "name": "Give FileRepository its URL and render it as given, with its cases",
            "state": "done",
            "finished": "2026-12-08T20:30:21Z"
          },
          {
            "id": "key",
            "name": "Give ThrowawayPgpKey.generate a creation time and a random source, with its cases",
            "state": "done",
            "finished": "2026-12-08T20:32:30Z"
          },
          {
            "id": "sample-project",
            "name": "Refuse sample paths Windows keeps for a device and module names that end with a dot, with their cases",
            "state": "done",
            "finished": "2026-12-08T20:33:34Z"
          },
          {
            "id": "runner-report",
            "name": "Keep every runner out of debug mode, refuse an empty report list and document two readers' edge values",
            "state": "done",
            "finished": "2026-12-08T20:35:22Z"
          },
          {
            "id": "scrub-kdoc",
            "name": "Name in the scrub's deterministic test what the scrub removes and keeps",
            "state": "done",
            "finished": "2026-12-08T22:27:51Z"
          },
          {
            "id": "readers",
            "name": "Add the readers' and samples' unreached branches, text forms and logs",
            "state": "done",
            "finished": "2026-12-08T22:30:13Z"
          },
          {
            "id": "support",
            "name": "Test the test support and give the gating tests the set folders as an input",
            "state": "done",
            "finished": "2026-12-08T22:33:41Z"
          },
          {
            "id": "nonfunctional",
            "name": "Show the repository controls, the scrub and the report's cache in nested builds",
            "state": "done",
            "finished": "2026-12-08T20:51:59Z"
          },
          {
            "id": "smoke",
            "name": "Give the smoke test two repositories, a managed plugin request and every accepted module shape",
            "state": "done",
            "finished": "2026-12-08T22:37:01Z"
          },
          {
            "id": "docs",
            "name": "Name the new controls in the CHANGELOG",
            "state": "done",
            "finished": "2026-12-08T20:59:58Z"
          },
          {
            "id": "record",
            "name": "Run the stage's commands and record the outcome",
            "state": "done",
            "finished": "2026-12-08T22:40:38Z"
          }
        ],
        "started": "2026-12-08T20:16:22Z",
        "finished": "2026-12-08T22:41:23Z",
        "report": "Stage Seams and coverage is built. Every input from outside a test of the harness is one the test gives: ProjectWorkspace.create takes the random source of a workspace's name, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given, or takes it from a directory once, when it is made. Closing a workspace deletes it without following a link, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is out of TestKit's debug mode, and a resolution report needs at least one configuration. Each documented branch, text form and log line of the harness and of its test support has a case. The nonfunctional tests show the repository controls, the environment scrub and the report script under the configuration cache in nested builds. The smoke test has nineteen methods, among them a source over two repositories, a plugin version taken from the settings, every shape of module name a sample accepts and a report that runs after the jar it resolves. gatingTest and test take the set folders of the test sources as an input, empty folders counted: with an empty set folder added the gating tests run and fail, and with it removed they run and pass. The build passes with the 226 gating, component and deterministic tests, and the 31 integration tests and the 27 nonfunctional tests pass. With the TestKit home filled the two nested-build tasks took 1 minute 35 seconds and 58 seconds, which puts a first run at about 2 minutes 42 seconds, within the two to three minutes the README and CONTRIBUTING give."
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "The plan corrected for the six findings",
          "state": "done",
          "started": "2026-12-13T04:04:58Z",
          "finished": "2026-12-13T04:47:47Z",
          "report": "The plan now gives the text of every fix. Closing a workspace takes the read-only mark off an entry Windows refuses to delete and tries again, never through a link. A multi-project sample refuses the module name buildSrc in any case, since a file system that ignores case makes such a module the build logic as well. The log recorder of the tests gets a test of its own."
        },
        {
          "name": "The six fixes",
          "state": "done",
          "started": "2026-12-13T04:47:47Z",
          "finished": "2026-12-13T04:54:04Z",
          "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
        },
        {
          "name": "Every test set run again",
          "state": "done",
          "finished": "2026-12-13T04:54:04Z",
          "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
        }
      ]
    },
    "open": [
      {
        "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
        "raised": "implementation-stage module",
        "ref": "plan.md section 7",
        "shownOpen": "2026-12-08T02:14:08Z",
        "resolved": "2026-12-13T06:28:22Z"
      },
      {
        "text": "The slf4j.provider system property of the module's Test tasks makes Gradle's test worker print an SLF4J error with a stack trace at the start of every test JVM of test-harness; the build script is the plan's and is unchanged.",
        "raised": "implementation-stage module",
        "ref": "plan.md section 6.1",
        "shownOpen": "2026-12-08T02:14:08Z",
        "resolved": "2026-12-08T04:08:36Z"
      },
      {
        "text": "The system property slf4j.provider on test-harness's Test tasks makes Gradle's own test worker print an slf4j error and a ClassNotFoundException stack trace at the start of every test JVM; the tasks pass. The build script and CONTRIBUTING.md's sentence recommending the property are as planned.",
        "raised": "implementation-stage prose",
        "shownOpen": "2026-12-08T02:42:29Z",
        "resolved": "2026-12-08T04:08:36Z"
      },
      {
        "text": "Whether gradleTestKit() reaches a consumer through the harness's api configuration is not shown by this module alone; the first module that depends on the harness shows it.",
        "raised": "implementation-stage prose",
        "shownOpen": "2026-12-08T02:42:29Z",
        "resolved": "2026-12-08T04:02:55Z"
      },
      {
        "text": "Seven details the plan does not pin were chosen during the build: PluginSource.repositoryStatements() returns its block line by line and the generated settings indent those lines; every generated text ends with a line break; the three consumers of the smoke test share the root project name consumer; ModuleMetadata reads an absent group, module, capability part or file name as the text null; ResolutionReport.read and TestReports.resultClasses take an empty project directory for a project at the workspace's root; NestedBuildComponentTest reads the runner's TestKit directory through TestKit's internal DefaultGradleRunner; and CONTRIBUTING.md's section on the test harness sits between its build-logic section and its catalogs section.",
        "raised": "halted",
        "ref": "final-implementation.md, As built",
        "shownOpen": "2026-12-08T02:49:32Z",
        "resolved": "2026-12-08T04:05:40Z"
      },
      {
        "text": "README.md and CONTRIBUTING.md say the first run of the nested-build tests takes several minutes, in the plan's words; it measured 2 minutes 10 seconds on one machine with a fast connection.",
        "raised": "halted",
        "ref": "plan.md section 6.12",
        "shownOpen": "2026-12-08T02:49:32Z",
        "resolved": "2026-12-08T04:06:04Z"
      },
      {
        "text": "consequences.md says test-harness sets no group; its apiElements capability carries the group io.github.spartanlaboratories, which every project of the build inherits from the root gradle.properties.",
        "raised": "halted",
        "ref": "consequences.md section 1",
        "shownOpen": "2026-12-08T02:49:32Z",
        "resolved": "2026-12-08T04:02:55Z"
      },
      {
        "text": "The plan's sections 6.8 and 9 give the smoke test eight cases and its section 7 no gating test of the included projects. The build now holds thirteen cases, with two more samples and a Gradle user home line in the producer's script, and that gating test. The as-built record logs them as deviations until the plan holds them.",
        "raised": "implementation-stage",
        "ref": "final-implementation.md",
        "shownOpen": "2026-12-08T05:31:43Z",
        "resolved": "2026-12-08T14:23:18Z"
      },
      {
        "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
        "raised": "implementation-stage sets",
        "ref": "final-implementation.md",
        "shownOpen": "2026-12-08T14:45:12Z",
        "resolved": "2026-12-13T06:28:22Z"
      },
      {
        "text": "The plan gives seven details of this stage in prose where the code needs text: the wording of two KDoc changes and of one line comment, the code of two test cases (the plugin module sample's published files read back, and the output a failing nested build carries), the scripts of the smoke test's multi-project sample, and a hand check of the gating task's inputs that an empty folder cannot show, since Gradle leaves empty folders out of a directory input. The steps readers, support, smoke and record wait on them.",
        "raised": "implementation-stage coverage",
        "ref": "plan.md",
        "shownOpen": "2026-12-08T21:10:01Z",
        "resolved": "2026-12-08T22:17:55Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-13T06:53:38Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-08T00:13:43Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-08T00:13:43Z",
          "ended": "2026-12-08T00:39:25Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-08T00:13:43Z"
          },
          "detail": "Sized; the plan starts.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-08T00:13:43Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-08T00:13:43Z"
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
              "text": "How far should this unit put build-logic's conventions under nested-build test? The record of #3 leaves five behaviours its in-memory tests cannot show and addresses them to the nested-build tests, from #4 on: configuration-cache store and reuse, task execution, dependency resolution, the published plugin markers, and deleting the test repository before a publication. #4's own scope names only a smoke test.",
              "options": [
                "a. Every behaviour, on every convention and every module kind: each of the five behaviours asserted on an unpublished Kotlin module, a published Gradle plugin module, a published version catalog and a multi-module sample. About six test classes over four or more sample builds in test-harness's integration and nonfunctional sets, each sample with a copy of build-logic; the longest nested-build time of the three; it overlaps what the acceptance tests (#12) check on the published plugins.",
                "b. Each behaviour once, on the two smallest samples: an unpublished Kotlin module applying buildframework.kotlin-jvm, buildframework.test-sets and buildframework.nested-build-tests, covering task execution and set selection, dependency resolution, and configuration-cache store and reuse; and a Gradle plugin module applying buildframework.plugin-module and buildframework.publication, published twice to its build/test-repo, covering the marker artifacts and the deletion. It needs a port of KotlinBottools' BuildLogicSource that copies build-logic's sources and the two catalog files into the sample. Three or four test classes in the integration and nonfunctional sets; it closes #3's follow-up row in full.",
                "c. Only the conventions test-harness applies itself: the unpublished Kotlin module sample alone, covering configuration-cache store and reuse, task execution and dependency resolution. Two test classes and no plugin-module sample; the markers and the deletion stay open and move to #6, whose module build-base is the first to apply buildframework.publication."
              ],
              "answer": null,
              "asked": "2026-12-08T00:39:25Z",
              "answered": "2026-12-08T00:42:08Z"
            },
            {
              "text": "Do the six assumptions the plan proceeds on stand? 1. The smoke test publishes a stand-in plugin to a file repository and resolves it by its marker, on Gradle 9.7.1 with the JDK 21 toolchain. 2. The walkthrough of CONTRIBUTING.md's test-set instructions is done by hand on test-harness and recorded in the as-built record, CONTRIBUTING.md corrected if it diverges, and #3's row for it marked closed by #4. 3. Both build-logic wording fixes land as one change in this unit. 4. The README's Building sentence is reworded to stay true: no published module is in the build yet, so no page is written. 5. The harness takes plugin ids, versions and repositories from its callers and holds no expected values; test-harness is unpublished and stays out of the Dokka aggregate; KotlinBottools' ModuleSource is not ported. 6. The follow-ups of #3 this unit closes are recorded in #4's consequences.md, and #3's rows get closed marks with links.",
              "options": [
                "They stand",
                "Change one or more"
              ],
              "answer": null,
              "asked": "2026-12-08T00:39:25Z",
              "answered": "2026-12-08T00:42:08Z"
            }
          ]
        },
        {
          "since": "2026-12-08T00:42:08Z",
          "ended": "2026-12-08T00:44:17Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-08T00:42:08Z"
          },
          "detail": "Each of the five behaviours is put under nested-build test once, on the two smallest samples (option b), and the six assumptions the plan proceeds on stand.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-08T00:13:43Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-08T00:13:43Z"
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
          "since": "2026-12-08T01:23:15Z",
          "ended": "2026-12-08T02:06:29Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-08T02:00:34Z"
          },
          "detail": "consequences.md records that nothing is published, that the root settings, the second catalog file and two build-logic texts change while build-logic's conventions come under nested-build test from test-harness, the seams each later unit takes, the two follow-ups and two known gaps of the repository build that this change closes and the three rows it leaves with their units, and five follow-ups for later units.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-08T00:13:43Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-08T00:13:43Z",
                "finished": "2026-12-08T01:26:10Z",
                "report": "The unit's slice holds against the code as built: the harness attaches to the nested-build wiring, the per-module test repository and the two catalog files as they stand, its tests cover the five convention behaviours on two samples and a smoke test, and the research settled the nested build's JDK, the module's classpath and the published plugin settings."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-08T01:26:10Z",
                "finished": "2026-12-08T01:45:50Z",
                "report": "The draft plan builds test-harness in eight stages: the module and its catalog entries, the plugin source with the sample project and nested build, the report readers with the throwaway key, a smoke test that resolves a stand-in plugin by its marker on Gradle 9.7.1 and the JDK 21 toolchain, the two convention samples in the integration and nonfunctional sets, the two build-logic wording fixes, a verification of the whole build, and the README, CHANGELOG and CONTRIBUTING."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-08T01:45:50Z",
                "finished": "2026-12-08T01:54:00Z",
                "report": "The check corrected six points in place, namely the claim that build-logic's environment filter also covers the harness's test JVMs, what the nested-build methods' KDoc states, an assertion that proved nothing about a missing task, the repositories of the two failing consumers, the metadata file beside the published jars, and the Kotlin API version that modules whose tests use the harness compile at, and the plan is accepted.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-08T01:54:00Z",
                "finished": "2026-12-08T02:00:34Z",
                "report": "consequences.md records that nothing is published, that the root settings, the second catalog file and two build-logic texts change while build-logic's conventions come under nested-build test from test-harness, the seams each later unit takes, the two follow-ups and two known gaps of the repository build that this change closes and the three rows it leaves with their units, and five follow-ups for later units."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-08T02:00:34Z",
                "finished": "2026-12-08T02:06:29Z",
                "report": "The plan is complete with no open consideration: an unpublished test-harness module with a closed plugin source of two cases, a smoke test on Gradle 9.7.1 with the JDK 21 toolchain, and nested-build tests of build-logic's conventions on two samples."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-08T00:44:17Z",
          "ended": "2026-12-08T01:23:15Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-08T01:08:02Z"
          },
          "detail": "Research: verifying 3 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-08T00:44:17Z",
              "research": "2026-12-08T00:50:48Z",
              "verification": "2026-12-08T01:08:02Z",
              "complete": "2026-12-08T01:23:15Z"
            }
          },
          "questions": [
            {
              "question": "nested-build-jdk",
              "rows": [
                "nested-jdk",
                "smoke-test"
              ],
              "findings": "research/nested-build-jdk.md",
              "state": "complete",
              "started": "2026-12-08T00:50:48Z",
              "returned": "2026-12-08T01:03:33Z"
            },
            {
              "question": "harness-classpath",
              "rows": [
                "module",
                "report-readers",
                "throwaway-key"
              ],
              "findings": "research/harness-classpath.md",
              "state": "complete",
              "started": "2026-12-08T00:50:48Z",
              "returned": "2026-12-08T01:04:46Z"
            },
            {
              "question": "published-plugin-settings",
              "rows": [
                "sample-project-plugin-source",
                "smoke-test"
              ],
              "findings": "research/published-plugin-settings.md",
              "state": "complete",
              "started": "2026-12-08T00:50:48Z",
              "returned": "2026-12-08T01:03:40Z"
            }
          ]
        }
      ],
      "branch": [
        {
          "since": "2026-12-08T02:06:29Z",
          "ended": "2026-12-08T02:08:00Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-08T02:06:29Z"
          },
          "detail": "The plan is complete with no open consideration: an unpublished test-harness module with a closed plugin source of two cases, a smoke test on Gradle 9.7.1 with the JDK 21 toolchain, and nested-build tests of build-logic's conventions on two samples.",
          "branch": "feat/issue-4-test-harness"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-08T02:08:00Z",
          "ended": "2026-12-08T02:49:32Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-08T02:42:29Z",
            "note": "prose reported done; Quality Review next"
          },
          "detail": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The slf4j.provider system property of the module's Test tasks makes Gradle's test worker print an SLF4J error with a stack trace at the start of every test JVM of test-harness; the build script is the plan's and is unchanged.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 6.1",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The system property slf4j.provider on test-harness's Test tasks makes Gradle's own test worker print an slf4j error and a ClassNotFoundException stack trace at the start of every test JVM; the tasks pass. The build script and CONTRIBUTING.md's sentence recommending the property are as planned.",
              "raised": "implementation-stage prose",
              "shownOpen": "2026-12-08T02:42:29Z"
            },
            {
              "text": "Whether gradleTestKit() reaches a consumer through the harness's api configuration is not shown by this module alone; the first module that depends on the harness shows it.",
              "raised": "implementation-stage prose",
              "shownOpen": "2026-12-08T02:42:29Z"
            }
          ],
          "stages": [
            {
              "id": "module",
              "name": "The module",
              "state": "done",
              "rows": [
                "module",
                "workspace-nested-build",
                "sample-project-plugin-source",
                "component-tests"
              ],
              "brief": "The `test-harness` module is in the build with its catalog entries, build script and logging configuration, and the project workspace has its component test.",
              "kind": "work",
              "steps": [
                {
                  "id": "settings",
                  "name": "Include the module in the root settings",
                  "state": "done",
                  "finished": "2026-12-08T02:09:43Z"
                },
                {
                  "id": "catalogs",
                  "name": "Add the four libraries and pin them in the catalog gating test",
                  "state": "done",
                  "finished": "2026-12-08T02:10:21Z"
                },
                {
                  "id": "build-script",
                  "name": "Write the module's build script",
                  "state": "done",
                  "finished": "2026-12-08T02:10:40Z"
                },
                {
                  "id": "logging",
                  "name": "Write the test logging configuration",
                  "state": "done",
                  "finished": "2026-12-08T02:10:44Z"
                },
                {
                  "id": "workspace",
                  "name": "Write ProjectWorkspace and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:13:53Z"
                }
              ],
              "started": "2026-12-08T02:08:00Z",
              "finished": "2026-12-08T02:14:08Z",
              "report": "The module test-harness is a project of the root build: the root settings include it, gradle/build.versions.toml holds its four libraries (kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0, bcpg-jdk18on 1.87) and the catalog gating test pins them, its build script and test logging configuration are as the plan gives them, and ProjectWorkspace has its component tests. Commands run: ./gradlew :build-logic:gatingTest passed; ./gradlew :test-harness:componentTest passed, 12 component tests; ./gradlew :test-harness:outgoingVariants --variant apiElements recorded; ./gradlew :test-harness:build passed. The module compiles at Kotlin API version 2.4 beside both standard libraries with no warning. Whether api(gradleTestKit()) reaches a consumer is not shown by the variant report and stays for the first consumer. One deviation: SampleProject.kt arrives in this stage in part (the class with files, withFile and EMPTY), because ProjectWorkspace.write takes a SampleProject and cannot compile without it; the next stage adds the rest. One finding: the slf4j.provider system property on the module's Test tasks also reaches Gradle's own test worker, which prints an SLF4J error and a ClassNotFoundException stack trace as each test JVM starts; the tasks pass and logback is the tests' backend."
            },
            {
              "id": "samples",
              "name": "Samples and nested builds",
              "state": "done",
              "rows": [
                "sample-project-plugin-source",
                "workspace-nested-build",
                "component-tests"
              ],
              "brief": "A test can describe a sample build, choose how it gets its plugins and run it as a nested build.",
              "kind": "work",
              "steps": [
                {
                  "id": "quoting",
                  "name": "Write the Kotlin string quoting",
                  "state": "done",
                  "finished": "2026-12-08T02:15:23Z"
                },
                {
                  "id": "file-repository",
                  "name": "Write FileRepository",
                  "state": "done",
                  "finished": "2026-12-08T02:15:30Z"
                },
                {
                  "id": "plugin-source",
                  "name": "Write PluginSource and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:17:31Z"
                },
                {
                  "id": "sample-project",
                  "name": "Write SampleProject and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:17:37Z"
                },
                {
                  "id": "nested-build",
                  "name": "Write NestedBuild and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:18:27Z"
                }
              ],
              "ref": "plan.md#samples-and-nested-builds-stage-samples-main-directory-test-harnesssrcmainkotlincomspartanlabstestingsupportbuild",
              "started": "2026-12-08T02:14:08Z",
              "finished": "2026-12-08T02:18:37Z",
              "report": "A test can describe a sample build, choose how it gets its plugins and configure a nested build for it: kotlinString, FileRepository, PluginSource (Injected and Published), the rest of SampleProject (withoutFile, under, withGradleProperty, the generated settings and the single-project and multi-project factories) and NestedBuild are written, each with its component tests. PluginSource.repositoryStatements() returns the block line by line, and the generated settings indent those lines in both repositories blocks. The component test of NestedBuild reads the runner's TestKit directory through TestKit's own runner class, because the public GradleRunner has no reader for it. Command run: ./gradlew :test-harness:componentTest passed, 65 component tests in four classes. No deviation in this stage."
            },
            {
              "id": "readers",
              "name": "Readers and the key",
              "state": "done",
              "rows": [
                "report-readers",
                "throwaway-key",
                "sample-project-plugin-source",
                "component-tests"
              ],
              "brief": "A test can read a nested build's reports, module metadata, POMs, resolution reports and class files, and generate a throwaway signing key.",
              "kind": "work",
              "steps": [
                {
                  "id": "test-reports",
                  "name": "Write TestReports and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "module-metadata",
                  "name": "Write ModuleMetadata and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "jar-classes",
                  "name": "Write JarClasses and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "pom-file",
                  "name": "Write PomFile and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "resolution-report",
                  "name": "Write ResolutionReport, its script and withResolutionReport",
                  "state": "done",
                  "finished": "2026-12-08T02:24:01Z"
                },
                {
                  "id": "throwaway-key",
                  "name": "Write ThrowawayPgpKey and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:24:01Z"
                }
              ],
              "ref": "plan.md#readers-and-the-key-stage-readers-same-main-directory",
              "started": "2026-12-08T02:18:37Z",
              "finished": "2026-12-08T02:24:17Z",
              "report": "A test can read what a nested build produced and generate a throwaway signing key: TestReports, ModuleMetadata (read as a JSON tree with kotlinx-serialization-json), JarClasses, PomFile (a dependency now carries its version), ResolutionReport with its report script as a resource of the harness, SampleProject.withResolutionReport and ThrowawayPgpKey (the non-deprecated key-pair constructor of BouncyCastle 1.87) are written, each with its component tests. Command run: ./gradlew :test-harness:componentTest passed, 120 component tests in ten classes. kotlinx-serialization-json 1.13.0 and bcpg-jdk18on 1.87 compile and run under Kotlin 2.5.0 at API version 2.4 with no warning. No deviation in this stage."
            },
            {
              "id": "smoke",
              "name": "Smoke test",
              "state": "done",
              "rows": [
                "smoke-test",
                "nested-jdk"
              ],
              "brief": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository.",
              "kind": "work",
              "steps": [
                {
                  "id": "published-files",
                  "name": "Write the helpers that read a published repository",
                  "state": "done",
                  "finished": "2026-12-08T02:25:46Z"
                },
                {
                  "id": "smoke-test",
                  "name": "Write the smoke test",
                  "state": "done",
                  "finished": "2026-12-08T02:26:19Z"
                }
              ],
              "started": "2026-12-08T02:24:17Z",
              "finished": "2026-12-08T02:26:42Z",
              "report": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository: the helpers that read a published repository and the smoke test are written. Command run: ./gradlew :test-harness:integrationTest passed on its first run, with a cold TestKit home, in 25 seconds: 8 integration tests, the producer's nested build taking 20 seconds and the three consumers under 3 seconds each; the TestKit home holds 220 MB afterwards. The sample task with a nested JavaLauncher property is configuration-cache compatible; the snapshot plugin resolves by its marker through pluginManagement with exclusiveContent, and the failure text names the artifact and the file repository as the plan asserts; isCurrentJvm prints true for the launcher of the JDK the nested daemon runs on. No deviation in this stage."
            },
            {
              "id": "conventions",
              "name": "Convention samples",
              "state": "done",
              "rows": [
                "convention-samples"
              ],
              "brief": "build-logic's conventions run in nested builds: task execution, set selection, dependency resolution, configuration-cache reuse, the plugin markers and the emptying of the test repository.",
              "kind": "work",
              "steps": [
                {
                  "id": "repository-property",
                  "name": "Pass the repository directory and declare the copied files as inputs",
                  "state": "done",
                  "finished": "2026-12-08T02:27:10Z"
                },
                {
                  "id": "build-logic-source",
                  "name": "Write BuildLogicSource and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:28:36Z"
                },
                {
                  "id": "samples",
                  "name": "Write the two convention samples",
                  "state": "done",
                  "finished": "2026-12-08T02:29:56Z"
                },
                {
                  "id": "kotlin-module-test",
                  "name": "Write the Kotlin module integration test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                },
                {
                  "id": "plugin-module-test",
                  "name": "Write the plugin module integration test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                },
                {
                  "id": "cache-test",
                  "name": "Write the configuration-cache nonfunctional test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                }
              ],
              "started": "2026-12-08T02:26:42Z",
              "finished": "2026-12-08T02:33:29Z",
              "report": "build-logic's conventions run in nested builds on two samples that include a copy of build-logic: the module's build script passes the repository directory to the integration and nonfunctional tasks and declares the copied files as their inputs; BuildLogicSource, the two convention samples, the Kotlin module and plugin module integration tests and the configuration-cache nonfunctional test are written. Commands run: ./gradlew :test-harness:componentTest passed, 125 component tests in eleven classes; ./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest passed on its first run in 2 minutes 10 seconds: 19 integration tests in three classes and 4 nonfunctional tests in one. The Kotlin module sample took 71 seconds (the first compilation of the copied build-logic and the downloads), the plugin module sample 21 seconds for its two publications, the configuration-cache sample 25 seconds for its two runs and the smoke test 10 seconds; the TestKit home holds 1.1 GB afterwards. Shown by the runs: task execution and set selection, test skipped for an empty selection, dependency resolution at the conventions' versions, the configuration cache stored and reused with the work up to date, the plugin marker with its dependency on the implementation, Java 17 classes and variants, and the test repository emptied before the second publication. Dokka documents the plugin module sample with placeholder theme files; detekt configured with a missing baseline does not fail a build that never runs check; the copied build-logic compiles on the JDK 21 nested daemon; the nested paths stay within the Windows path limit on this machine. No assertion was changed and there is no deviation in this stage."
            },
            {
              "id": "wording",
              "name": "Wording fixes",
              "state": "done",
              "rows": [
                "build-logic-wording"
              ],
              "brief": "componentTest's description and a Dokka test's name say what they cover.",
              "kind": "work",
              "steps": [
                {
                  "id": "description",
                  "name": "Reword componentTest's description",
                  "state": "done",
                  "finished": "2026-12-08T02:33:47Z"
                },
                {
                  "id": "test-name",
                  "name": "Rename the Dokka theme test",
                  "state": "done",
                  "finished": "2026-12-08T02:33:52Z"
                }
              ],
              "started": "2026-12-08T02:33:29Z",
              "finished": "2026-12-08T02:34:07Z",
              "report": "componentTest's description in build-logic now names the test JVM's environment, and the Dokka theme test of PublicationConventionComponentTest is renamed to say that the theme comes from the root project directory and the footer is the build's constant; its assertions are unchanged. Command run: ./gradlew :build-logic:componentTest passed, 57 component tests in six classes, the renamed test and the two environment tests among them. No deviation in this stage."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "contributing"
              ],
              "brief": "The build, the three nested-build runs and the walkthrough of the test-set instructions have been run and their outcomes recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-08T02:34:43Z"
                },
                {
                  "id": "reuse",
                  "name": "Run it again and see the configuration cache reused",
                  "state": "done",
                  "finished": "2026-12-08T02:34:50Z"
                },
                {
                  "id": "component",
                  "name": "Run ./gradlew componentTest",
                  "state": "done",
                  "finished": "2026-12-08T02:35:06Z"
                },
                {
                  "id": "integration",
                  "name": "Run ./gradlew integrationTest",
                  "state": "done",
                  "finished": "2026-12-08T02:36:06Z"
                },
                {
                  "id": "nonfunctional",
                  "name": "Run ./gradlew nonfunctionalTest",
                  "state": "done",
                  "finished": "2026-12-08T02:36:50Z"
                },
                {
                  "id": "dokka",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                  "state": "done",
                  "finished": "2026-12-08T02:37:03Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes, the run times and the walkthrough",
                  "state": "done",
                  "finished": "2026-12-08T02:38:08Z"
                }
              ],
              "started": "2026-12-08T02:34:07Z",
              "finished": "2026-12-08T02:39:22Z",
              "report": "Every command of the stage passed and its outcome is in the as-built record. ./gradlew build ran the component tests of test-harness (125 in eleven classes) and build-logic's tests (100 in fourteen classes) and neither nested-build set; run again, it reused the configuration cache with every task up to date. ./gradlew componentTest ran the 125 component tests of test-harness. ./gradlew integrationTest ran the 19 integration tests in 51 seconds and ./gradlew nonfunctionalTest the 4 nonfunctional tests in 31 seconds, both with the TestKit home already filled. ./gradlew dokkaGeneratePublicationHtml passed with no member module and wrote no page. The walkthrough of CONTRIBUTING.md's test-set instructions on test-harness found no divergence: the import and testSets { declare(...) } work as written, a set's task runs in the module that declares it, a set no module declares has no task, and the nested-build sets are not on check; build-logic's own sets do not run under a root set task, as its own row of the commands table already says. One correction to an earlier stage's report: the smoke test does not itself show that the sample task with a nested JavaLauncher property is configuration-cache compatible, because it asserts nothing about the cache and a build whose entry is discarded also succeeds. The producer's build was therefore run twice by hand outside the tests on Gradle 9.7.1: the entry was stored, then reused, with no problem reported, so the assumption holds on that evidence. No outer-build log holds a warning that the Kotlin Gradle plugin was loaded twice; the one deprecation named is Gradle's, for a toolchain installed by auto-provisioning with no toolchain repository declared.",
              "result": "passed"
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "readme-changelog",
                "contributing"
              ],
              "brief": "The README, the CHANGELOG and CONTRIBUTING describe the harness and the walkthrough's outcome.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-08T02:39:53Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-08T02:40:11Z"
                },
                {
                  "id": "contributing",
                  "name": "Update CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-08T02:40:41Z"
                }
              ],
              "ref": "plan.md#prose-stage-prose",
              "started": "2026-12-08T02:39:22Z",
              "finished": "2026-12-08T02:42:29Z",
              "report": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend."
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "The build is complete and every command the plan names passes. It leaves open points the plan does not settle. The slf4j.provider system property on test-harness's Test tasks makes Gradle's own test worker print an slf4j error with a stack trace as each test JVM starts, and CONTRIBUTING.md recommends the same property to a module that depends on the harness. Seven details the plan does not pin were chosen during the build. README.md and CONTRIBUTING.md say the first run of the nested-build tests takes several minutes, where it measured 2 minutes 10 seconds. consequences.md says test-harness sets no group, where it inherits the root's. Whether gradleTestKit() reaches a module that depends on the harness is not shown by this module alone. How are they settled?",
              "options": [
                "One revision of the plan settles them, and the build then makes what the revision changes.",
                "The work stops here as it stands: built, uncommitted, on its branch."
              ],
              "answer": null,
              "asked": "2026-12-08T02:49:32Z",
              "answered": "2026-12-08T02:50:47Z"
            }
          ]
        },
        {
          "since": "2026-12-08T02:50:47Z",
          "ended": "2026-12-08T04:11:14Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-08T04:10:06Z",
            "note": "corrections reported done; Quality Review next"
          },
          "detail": "The tests of test-harness now name logback from a JUnit Platform launcher session listener, LogbackProviderSessionListener, registered by a META-INF/services file in the test resources: when the launcher session opens it sets slf4j.provider and slf4j.internal.verbosity, makes slf4j bind, checks that it bound logback and puts both properties back. The build script no longer sets slf4j.provider on the Test tasks and has junit-platform-launcher as testImplementation. ModuleMetadata.parse fails with an IllegalArgumentException that names the entry, the file and the key when a variant's name, a capability's group, name or version, a dependency's or dependency constraint's group or module, or a file's name is absent or JSON null. README.md and CONTRIBUTING.md give the first run's measured cost, about 1 GB and two to three minutes on a fast connection, and CONTRIBUTING.md tells a module whose tests want logback to name it with a copy of the listener. ./gradlew :test-harness:componentTest passed with 129 tests in twelve classes. The first-run check held in each of its five steps: after ./gradlew :test-harness:clean, ./gradlew build and ./gradlew integrationTest nonfunctionalTest both passed (129 component, 19 integration and 4 nonfunctional tests; the second command took 1 minute 35 seconds with the TestKit home filled) and neither console output holds a line containing SLF4J(; no file under test-harness/build/test-results/ holds one; the listener's three component tests passed in test; and the smoke test's standard output holds thirteen of the harness's info lines in logback-test.xml's pattern, the first from ProjectWorkspace, created TestKit project. The plugin module sample's integration tests parse the module metadata Gradle writes and pass with the stricter reader. The one line of a report that mentions slf4j is kotlin-logging's own startup line, printed once per test JVM. The stage was built to the plan's texts as written, with no departure. A final ./gradlew build passed with the configuration cache reused.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            }
          ],
          "stages": [
            {
              "id": "module",
              "name": "The module",
              "state": "done",
              "rows": [
                "module",
                "workspace-nested-build",
                "sample-project-plugin-source",
                "component-tests"
              ],
              "brief": "The `test-harness` module is in the build with its catalog entries, build script and logging configuration, and the project workspace has its component test.",
              "kind": "work",
              "steps": [
                {
                  "id": "settings",
                  "name": "Include the module in the root settings",
                  "state": "done",
                  "finished": "2026-12-08T02:09:43Z"
                },
                {
                  "id": "catalogs",
                  "name": "Add the four libraries and pin them in the catalog gating test",
                  "state": "done",
                  "finished": "2026-12-08T02:10:21Z"
                },
                {
                  "id": "build-script",
                  "name": "Write the module's build script",
                  "state": "done",
                  "finished": "2026-12-08T02:10:40Z"
                },
                {
                  "id": "logging",
                  "name": "Write the test logging configuration",
                  "state": "done",
                  "finished": "2026-12-08T02:10:44Z"
                },
                {
                  "id": "workspace",
                  "name": "Write ProjectWorkspace and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:13:53Z"
                }
              ],
              "started": "2026-12-08T02:08:00Z",
              "finished": "2026-12-08T02:14:08Z",
              "report": "The module test-harness is a project of the root build: the root settings include it, gradle/build.versions.toml holds its four libraries (kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0, bcpg-jdk18on 1.87) and the catalog gating test pins them, its build script and test logging configuration are as the plan gives them, and ProjectWorkspace has its component tests. Commands run: ./gradlew :build-logic:gatingTest passed; ./gradlew :test-harness:componentTest passed, 12 component tests; ./gradlew :test-harness:outgoingVariants --variant apiElements recorded; ./gradlew :test-harness:build passed. The module compiles at Kotlin API version 2.4 beside both standard libraries with no warning. Whether api(gradleTestKit()) reaches a consumer is not shown by the variant report and stays for the first consumer. One deviation: SampleProject.kt arrives in this stage in part (the class with files, withFile and EMPTY), because ProjectWorkspace.write takes a SampleProject and cannot compile without it; the next stage adds the rest. One finding: the slf4j.provider system property on the module's Test tasks also reaches Gradle's own test worker, which prints an SLF4J error and a ClassNotFoundException stack trace as each test JVM starts; the tasks pass and logback is the tests' backend."
            },
            {
              "id": "samples",
              "name": "Samples and nested builds",
              "state": "done",
              "rows": [
                "sample-project-plugin-source",
                "workspace-nested-build",
                "component-tests"
              ],
              "brief": "A test can describe a sample build, choose how it gets its plugins and run it as a nested build.",
              "kind": "work",
              "steps": [
                {
                  "id": "quoting",
                  "name": "Write the Kotlin string quoting",
                  "state": "done",
                  "finished": "2026-12-08T02:15:23Z"
                },
                {
                  "id": "file-repository",
                  "name": "Write FileRepository",
                  "state": "done",
                  "finished": "2026-12-08T02:15:30Z"
                },
                {
                  "id": "plugin-source",
                  "name": "Write PluginSource and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:17:31Z"
                },
                {
                  "id": "sample-project",
                  "name": "Write SampleProject and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:17:37Z"
                },
                {
                  "id": "nested-build",
                  "name": "Write NestedBuild and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:18:27Z"
                }
              ],
              "ref": "plan.md#samples-and-nested-builds-stage-samples-main-directory-test-harnesssrcmainkotlincomspartanlabstestingsupportbuild",
              "started": "2026-12-08T02:14:08Z",
              "finished": "2026-12-08T02:18:37Z",
              "report": "A test can describe a sample build, choose how it gets its plugins and configure a nested build for it: kotlinString, FileRepository, PluginSource (Injected and Published), the rest of SampleProject (withoutFile, under, withGradleProperty, the generated settings and the single-project and multi-project factories) and NestedBuild are written, each with its component tests. PluginSource.repositoryStatements() returns the block line by line, and the generated settings indent those lines in both repositories blocks. The component test of NestedBuild reads the runner's TestKit directory through TestKit's own runner class, because the public GradleRunner has no reader for it. Command run: ./gradlew :test-harness:componentTest passed, 65 component tests in four classes. No deviation in this stage."
            },
            {
              "id": "readers",
              "name": "Readers and the key",
              "state": "done",
              "rows": [
                "report-readers",
                "throwaway-key",
                "sample-project-plugin-source",
                "component-tests"
              ],
              "brief": "A test can read a nested build's reports, module metadata, POMs, resolution reports and class files, and generate a throwaway signing key.",
              "kind": "work",
              "steps": [
                {
                  "id": "test-reports",
                  "name": "Write TestReports and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "module-metadata",
                  "name": "Write ModuleMetadata and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "jar-classes",
                  "name": "Write JarClasses and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "pom-file",
                  "name": "Write PomFile and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:21:56Z"
                },
                {
                  "id": "resolution-report",
                  "name": "Write ResolutionReport, its script and withResolutionReport",
                  "state": "done",
                  "finished": "2026-12-08T02:24:01Z"
                },
                {
                  "id": "throwaway-key",
                  "name": "Write ThrowawayPgpKey and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:24:01Z"
                }
              ],
              "ref": "plan.md#readers-and-the-key-stage-readers-same-main-directory",
              "started": "2026-12-08T02:18:37Z",
              "finished": "2026-12-08T02:24:17Z",
              "report": "A test can read what a nested build produced and generate a throwaway signing key: TestReports, ModuleMetadata (read as a JSON tree with kotlinx-serialization-json), JarClasses, PomFile (a dependency now carries its version), ResolutionReport with its report script as a resource of the harness, SampleProject.withResolutionReport and ThrowawayPgpKey (the non-deprecated key-pair constructor of BouncyCastle 1.87) are written, each with its component tests. Command run: ./gradlew :test-harness:componentTest passed, 120 component tests in ten classes. kotlinx-serialization-json 1.13.0 and bcpg-jdk18on 1.87 compile and run under Kotlin 2.5.0 at API version 2.4 with no warning. No deviation in this stage."
            },
            {
              "id": "smoke",
              "name": "Smoke test",
              "state": "done",
              "rows": [
                "smoke-test",
                "nested-jdk"
              ],
              "brief": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository.",
              "kind": "work",
              "steps": [
                {
                  "id": "published-files",
                  "name": "Write the helpers that read a published repository",
                  "state": "done",
                  "finished": "2026-12-08T02:25:46Z"
                },
                {
                  "id": "smoke-test",
                  "name": "Write the smoke test",
                  "state": "done",
                  "finished": "2026-12-08T02:26:19Z"
                }
              ],
              "started": "2026-12-08T02:24:17Z",
              "finished": "2026-12-08T02:26:42Z",
              "report": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository: the helpers that read a published repository and the smoke test are written. Command run: ./gradlew :test-harness:integrationTest passed on its first run, with a cold TestKit home, in 25 seconds: 8 integration tests, the producer's nested build taking 20 seconds and the three consumers under 3 seconds each; the TestKit home holds 220 MB afterwards. The sample task with a nested JavaLauncher property is configuration-cache compatible; the snapshot plugin resolves by its marker through pluginManagement with exclusiveContent, and the failure text names the artifact and the file repository as the plan asserts; isCurrentJvm prints true for the launcher of the JDK the nested daemon runs on. No deviation in this stage."
            },
            {
              "id": "conventions",
              "name": "Convention samples",
              "state": "done",
              "rows": [
                "convention-samples"
              ],
              "brief": "build-logic's conventions run in nested builds: task execution, set selection, dependency resolution, configuration-cache reuse, the plugin markers and the emptying of the test repository.",
              "kind": "work",
              "steps": [
                {
                  "id": "repository-property",
                  "name": "Pass the repository directory and declare the copied files as inputs",
                  "state": "done",
                  "finished": "2026-12-08T02:27:10Z"
                },
                {
                  "id": "build-logic-source",
                  "name": "Write BuildLogicSource and its component test",
                  "state": "done",
                  "finished": "2026-12-08T02:28:36Z"
                },
                {
                  "id": "samples",
                  "name": "Write the two convention samples",
                  "state": "done",
                  "finished": "2026-12-08T02:29:56Z"
                },
                {
                  "id": "kotlin-module-test",
                  "name": "Write the Kotlin module integration test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                },
                {
                  "id": "plugin-module-test",
                  "name": "Write the plugin module integration test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                },
                {
                  "id": "cache-test",
                  "name": "Write the configuration-cache nonfunctional test",
                  "state": "done",
                  "finished": "2026-12-08T02:32:19Z"
                }
              ],
              "started": "2026-12-08T02:26:42Z",
              "finished": "2026-12-08T02:33:29Z",
              "report": "build-logic's conventions run in nested builds on two samples that include a copy of build-logic: the module's build script passes the repository directory to the integration and nonfunctional tasks and declares the copied files as their inputs; BuildLogicSource, the two convention samples, the Kotlin module and plugin module integration tests and the configuration-cache nonfunctional test are written. Commands run: ./gradlew :test-harness:componentTest passed, 125 component tests in eleven classes; ./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest passed on its first run in 2 minutes 10 seconds: 19 integration tests in three classes and 4 nonfunctional tests in one. The Kotlin module sample took 71 seconds (the first compilation of the copied build-logic and the downloads), the plugin module sample 21 seconds for its two publications, the configuration-cache sample 25 seconds for its two runs and the smoke test 10 seconds; the TestKit home holds 1.1 GB afterwards. Shown by the runs: task execution and set selection, test skipped for an empty selection, dependency resolution at the conventions' versions, the configuration cache stored and reused with the work up to date, the plugin marker with its dependency on the implementation, Java 17 classes and variants, and the test repository emptied before the second publication. Dokka documents the plugin module sample with placeholder theme files; detekt configured with a missing baseline does not fail a build that never runs check; the copied build-logic compiles on the JDK 21 nested daemon; the nested paths stay within the Windows path limit on this machine. No assertion was changed and there is no deviation in this stage."
            },
            {
              "id": "wording",
              "name": "Wording fixes",
              "state": "done",
              "rows": [
                "build-logic-wording"
              ],
              "brief": "componentTest's description and a Dokka test's name say what they cover.",
              "kind": "work",
              "steps": [
                {
                  "id": "description",
                  "name": "Reword componentTest's description",
                  "state": "done",
                  "finished": "2026-12-08T02:33:47Z"
                },
                {
                  "id": "test-name",
                  "name": "Rename the Dokka theme test",
                  "state": "done",
                  "finished": "2026-12-08T02:33:52Z"
                }
              ],
              "started": "2026-12-08T02:33:29Z",
              "finished": "2026-12-08T02:34:07Z",
              "report": "componentTest's description in build-logic now names the test JVM's environment, and the Dokka theme test of PublicationConventionComponentTest is renamed to say that the theme comes from the root project directory and the footer is the build's constant; its assertions are unchanged. Command run: ./gradlew :build-logic:componentTest passed, 57 component tests in six classes, the renamed test and the two environment tests among them. No deviation in this stage."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "contributing"
              ],
              "brief": "The build, the three nested-build runs and the walkthrough of the test-set instructions have been run and their outcomes recorded.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Run ./gradlew build",
                  "state": "done",
                  "finished": "2026-12-08T02:34:43Z"
                },
                {
                  "id": "reuse",
                  "name": "Run it again and see the configuration cache reused",
                  "state": "done",
                  "finished": "2026-12-08T02:34:50Z"
                },
                {
                  "id": "component",
                  "name": "Run ./gradlew componentTest",
                  "state": "done",
                  "finished": "2026-12-08T02:35:06Z"
                },
                {
                  "id": "integration",
                  "name": "Run ./gradlew integrationTest",
                  "state": "done",
                  "finished": "2026-12-08T02:36:06Z"
                },
                {
                  "id": "nonfunctional",
                  "name": "Run ./gradlew nonfunctionalTest",
                  "state": "done",
                  "finished": "2026-12-08T02:36:50Z"
                },
                {
                  "id": "dokka",
                  "name": "Run ./gradlew dokkaGeneratePublicationHtml once",
                  "state": "done",
                  "finished": "2026-12-08T02:37:03Z"
                },
                {
                  "id": "record",
                  "name": "Record the outcomes, the run times and the walkthrough",
                  "state": "done",
                  "finished": "2026-12-08T02:38:08Z"
                }
              ],
              "started": "2026-12-08T02:34:07Z",
              "finished": "2026-12-08T02:39:22Z",
              "report": "Every command of the stage passed and its outcome is in the as-built record. ./gradlew build ran the component tests of test-harness (125 in eleven classes) and build-logic's tests (100 in fourteen classes) and neither nested-build set; run again, it reused the configuration cache with every task up to date. ./gradlew componentTest ran the 125 component tests of test-harness. ./gradlew integrationTest ran the 19 integration tests in 51 seconds and ./gradlew nonfunctionalTest the 4 nonfunctional tests in 31 seconds, both with the TestKit home already filled. ./gradlew dokkaGeneratePublicationHtml passed with no member module and wrote no page. The walkthrough of CONTRIBUTING.md's test-set instructions on test-harness found no divergence: the import and testSets { declare(...) } work as written, a set's task runs in the module that declares it, a set no module declares has no task, and the nested-build sets are not on check; build-logic's own sets do not run under a root set task, as its own row of the commands table already says. One correction to an earlier stage's report: the smoke test does not itself show that the sample task with a nested JavaLauncher property is configuration-cache compatible, because it asserts nothing about the cache and a build whose entry is discarded also succeeds. The producer's build was therefore run twice by hand outside the tests on Gradle 9.7.1: the entry was stored, then reused, with no problem reported, so the assumption holds on that evidence. No outer-build log holds a warning that the Kotlin Gradle plugin was loaded twice; the one deprecation named is Gradle's, for a toolchain installed by auto-provisioning with no toolchain repository declared.",
              "result": "passed"
            },
            {
              "id": "prose",
              "name": "Prose",
              "state": "done",
              "rows": [
                "readme-changelog",
                "contributing"
              ],
              "brief": "The README, the CHANGELOG and CONTRIBUTING describe the harness and the walkthrough's outcome.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "Write the README's part",
                  "state": "done",
                  "finished": "2026-12-08T02:39:53Z"
                },
                {
                  "id": "changelog",
                  "name": "Write the CHANGELOG entry",
                  "state": "done",
                  "finished": "2026-12-08T02:40:11Z"
                },
                {
                  "id": "contributing",
                  "name": "Update CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-08T02:40:41Z"
                }
              ],
              "ref": "plan.md#prose-stage-prose",
              "started": "2026-12-08T02:39:22Z",
              "finished": "2026-12-08T02:42:29Z",
              "report": "README.md's Building section now says that ./gradlew build also runs the component tests of test-harness, and a new Testing section describes the harness, the command for the nested-build sets, the first run's download into build/testkit/home and the JDK 21 the nested builds run on. CHANGELOG.md has a second entry under Unreleased / Added for test-harness. CONTRIBUTING.md has two new rows in the commands table, the paragraph on the JDK a nested build runs on, a new section The test harness, the catalogs sentence extended to the harness's libraries, and test-harness among the commit scopes; its paragraph on declaring test sets is unchanged, because the walkthrough found no divergence. ./gradlew build after these changes passed with the configuration cache reused. Two points stay open. README.md and CONTRIBUTING.md say the first nested-build run takes several minutes, as planned; measured here it took about two minutes. CONTRIBUTING.md tells a consumer of the harness to name its logging backend with the system property slf4j.provider, as planned; in test-harness's own build that property also reaches Gradle's test worker, which prints an slf4j error and a stack trace at the start of every test JVM before falling back to its own provider, with the tests passing and logback the tests' backend."
            },
            {
              "id": "corrections",
              "name": "Logging and corrections",
              "state": "done",
              "rows": [
                "module",
                "report-readers",
                "component-tests",
                "readme-changelog",
                "contributing"
              ],
              "brief": "The module's tests bind slf4j to logback from a launcher session listener and print no slf4j error, module metadata that lacks a mandatory value fails to parse, and the README and CONTRIBUTING state the first run's measured cost and how a consumer's tests name logback.",
              "steps": [
                {
                  "id": "listener",
                  "name": "Write LogbackProviderSessionListener, its service file and its component test",
                  "state": "done",
                  "finished": "2026-12-08T04:04:22Z"
                },
                {
                  "id": "build-script",
                  "name": "Replace the Test tasks' slf4j.provider property with the launcher dependency",
                  "state": "done",
                  "finished": "2026-12-08T04:04:45Z"
                },
                {
                  "id": "module-metadata",
                  "name": "Make ModuleMetadata fail on a missing mandatory value, with its component test",
                  "state": "done",
                  "finished": "2026-12-08T04:05:40Z"
                },
                {
                  "id": "readme",
                  "name": "Reword the README's first-run sentence",
                  "state": "done",
                  "finished": "2026-12-08T04:05:51Z"
                },
                {
                  "id": "contributing",
                  "name": "Reword CONTRIBUTING's first-run cell and logging point",
                  "state": "done",
                  "finished": "2026-12-08T04:06:04Z"
                },
                {
                  "id": "record",
                  "name": "Run the first-run check and record its outcome",
                  "state": "done",
                  "finished": "2026-12-08T04:09:33Z"
                }
              ],
              "started": "2026-12-08T04:02:55Z",
              "finished": "2026-12-08T04:10:06Z",
              "report": "The tests of test-harness now name logback from a JUnit Platform launcher session listener, LogbackProviderSessionListener, registered by a META-INF/services file in the test resources: when the launcher session opens it sets slf4j.provider and slf4j.internal.verbosity, makes slf4j bind, checks that it bound logback and puts both properties back. The build script no longer sets slf4j.provider on the Test tasks and has junit-platform-launcher as testImplementation. ModuleMetadata.parse fails with an IllegalArgumentException that names the entry, the file and the key when a variant's name, a capability's group, name or version, a dependency's or dependency constraint's group or module, or a file's name is absent or JSON null. README.md and CONTRIBUTING.md give the first run's measured cost, about 1 GB and two to three minutes on a fast connection, and CONTRIBUTING.md tells a module whose tests want logback to name it with a copy of the listener. ./gradlew :test-harness:componentTest passed with 129 tests in twelve classes. The first-run check held in each of its five steps: after ./gradlew :test-harness:clean, ./gradlew build and ./gradlew integrationTest nonfunctionalTest both passed (129 component, 19 integration and 4 nonfunctional tests; the second command took 1 minute 35 seconds with the TestKit home filled) and neither console output holds a line containing SLF4J(; no file under test-harness/build/test-results/ holds one; the listener's three component tests passed in test; and the smoke test's standard output holds thirteen of the harness's info lines in logback-test.xml's pattern, the first from ProjectWorkspace, created TestKit project. The plugin module sample's integration tests parse the module metadata Gradle writes and pass with the stricter reader. The one line of a report that mentions slf4j is kotlin-logging's own startup line, printed once per test JVM. The stage was built to the plan's texts as written, with no departure. A final ./gradlew build passed with the configuration cache reused."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-08T04:11:14Z",
          "ended": "2026-12-08T05:18:13Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-08T04:11:14Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            }
          ],
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-08",
              "at": "2026-12-08T05:18:13Z",
              "findings": {
                "test": 14,
                "code": 1
              },
              "severity": {
                "minor": 10,
                "other": 5
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 15 findings, 14 on the tests and 1 on the code, 10 of them minor. They touch seven Rows: the `test-harness` module, the harness's component tests, the nested-build smoke test, the sample projects and the plugin source, the workspace and nested builds, the report readers, and the throwaway signing key. Nine findings are untested branches and boundary paths, and one is a path check missing from two functions of the sample project. Five ask for a gating set and a deterministic set in the module, security tests in its nonfunctional set, and another shape for the component tests on real files and for the listener's test. The test check ran every test and all 252 passed: 152 in `test-harness` (129 component, 19 integration, 4 nonfunctional) and 100 in `build-logic` (33 gating, 57 component, 10 deterministic). The plan is re-passed on those five, the four fixes the re-pass cannot change are made beside it, then come the fixes that follow the re-pass, then Quality Review 2.",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-08T14:55:32Z",
          "ended": "2026-12-08T16:49:43Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-08T14:55:32Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
              "raised": "implementation-stage sets",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T14:45:12Z"
            }
          ],
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-08",
              "at": "2026-12-08T16:49:43Z",
              "findings": {
                "test": 8,
                "code": 0
              },
              "severity": {
                "minor": 5,
                "other": 3
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 8 findings, all on the tests, 5 of them minor; the code check found nothing, and the fifteen findings of Quality Review 1 are closed. They touch six Rows: the workspace and nested builds, the harness's component tests, the throwaway signing key, the nested-build smoke test, the report readers, and the sample projects and the plugin source. Five findings are documented behaviours with no assertion and parts of the generated settings text that no nested build reads. Three need a decision in the plan: no test can reach the failure on a workspace name already in use, the component tests of the throwaway key read the wall clock, and three deterministic classes render a file repository through a look at the file system. The test check ran every test and all 302 passed: 201 in `test-harness` (16 gating, 79 component, 25 integration, 70 deterministic, 11 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic). The plan is re-passed on all eight, then the fixes are made, then Quality Review 3.",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/949b5d33/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-08T22:43:54Z",
          "ended": "2026-12-09T00:35:44Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-08T22:43:54Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
              "raised": "implementation-stage sets",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T14:45:12Z"
            }
          ],
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-09",
              "at": "2026-12-09T00:35:44Z",
              "findings": {
                "test": 4,
                "code": 2
              },
              "severity": {
                "minor": 6,
                "other": 0
              },
              "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, all of them minor; every finding of Quality Review 2 is closed. They touch three Rows: the workspace and nested builds, the sample projects and the plugin source, and the harness's component tests. In the code, closing a workspace leaves a read-only file on Windows, and a multi-project sample accepts a module named `buildSrc`. In the tests, the shared log recorder of the tests has no test of its own, and three documented behaviours have neither a case nor an entry among the checks that are not automated. The test check ran every test and all 385 passed: 284 in `test-harness` (16 gating, 120 component, 31 integration, 90 deterministic, 27 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic).",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/dda89436/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-08T05:18:13Z",
          "ended": "2026-12-08T14:10:30Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-08T05:31:43Z",
            "note": "1 of 3 sub-steps done; the next current"
          },
          "detail": "The four fixes the plan's re-pass does not change are made. A gating test pins the root settings' included projects to test-harness alone. The smoke test has five more cases: the nested build's Gradle user home is the TestKit directory the system property names; run returns the result of a failing and of a passing build; build on a failing build throws TestKit's UnexpectedBuildFailure; a multi-line value written with withGradleProperty and asPropertyValue is the property the build reads; and a two-module sample builds with both projects in the result. build-logic's 101 tests and the 24 integration tests pass, and the build passes.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The plan's sections 6.8 and 9 give the smoke test eight cases and its section 7 no gating test of the included projects. The build now holds thirteen cases, with two more samples and a Gradle user home line in the producer's script, and that gating test. The as-built record logs them as deviations until the plan holds them.",
              "raised": "implementation-stage",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T05:31:43Z"
            }
          ],
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan re-pass",
                "state": "current",
                "started": "2026-12-08T05:18:13Z"
              },
              {
                "name": "The gating test of the include and three integration cases of the smoke test",
                "state": "done",
                "started": "2026-12-08T05:18:13Z",
                "finished": "2026-12-08T05:31:43Z",
                "report": "The four fixes the plan's re-pass does not change are made. A gating test pins the root settings' included projects to test-harness alone. The smoke test has five more cases: the nested build's Gradle user home is the TestKit directory the system property names; run returns the result of a failing and of a passing build; build on a failing build throws TestKit's UnexpectedBuildFailure; a multi-line value written with withGradleProperty and asPropertyValue is the property the build reads; and a two-module sample builds with both projects in the result. build-logic's 101 tests and the 24 integration tests pass, and the build passes."
              },
              {
                "name": "The fixes that follow the plan re-pass",
                "state": "todo"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-08",
              "at": "2026-12-08T05:18:13Z",
              "findings": {
                "test": 14,
                "code": 1
              },
              "severity": {
                "minor": 10,
                "other": 5
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 15 findings, 14 on the tests and 1 on the code, 10 of them minor. They touch seven Rows: the `test-harness` module, the harness's component tests, the nested-build smoke test, the sample projects and the plugin source, the workspace and nested builds, the report readers, and the throwaway signing key. Nine findings are untested branches and boundary paths, and one is a path check missing from two functions of the sample project. Five ask for a gating set and a deterministic set in the module, security tests in its nonfunctional set, and another shape for the component tests on real files and for the listener's test. The test check ran every test and all 252 passed: 152 in `test-harness` (129 component, 19 integration, 4 nonfunctional) and 100 in `build-logic` (33 gating, 57 component, 10 deterministic). The plan is re-passed on those five, the four fixes the re-pass cannot change are made beside it, then come the fixes that follow the re-pass, then Quality Review 2.",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/ca070e8d/tests/index.html"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "May the harness's component tests keep working on real files in a temporary directory the test creates itself? Eight component classes do, the review's rubric counts a real file as an external interface, and the landed component tests of build-logic use such directories too. The four other findings that change the plan are settled without it.",
              "options": [
                "a. Yes: a test's own temporary directory counts as part of the isolated unit, and the eight classes stay in the component set",
                "b. No: real files are an external interface, so parsing is separated from file access in the readers, about 33 parsing cases move to the deterministic set and about 30 file cases move to the integration set, off check"
              ],
              "answer": null,
              "asked": "2026-12-08T14:10:30Z",
              "answered": "2026-12-08T14:10:30Z"
            }
          ]
        },
        {
          "since": "2026-12-08T14:10:30Z",
          "ended": "2026-12-08T14:55:32Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-08T14:45:12Z",
            "note": "3 of 3 sub-steps done"
          },
          "detail": "Stage Test sets and security controls is built. The module declares the gating, component, deterministic, integration and nonfunctional sets, and each test is in the set whose definition it meets: three gating classes, nine deterministic classes holding the pure cases moved out of the component set with fourteen new ones, and five nonfunctional classes for the security controls. NestedBuild takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the launcher session listener has a constructor for its bind; the smoke test shows buildAndFail throwing on a passing build; and the README, CONTRIBUTING and the CHANGELOG name the sets. The build passes with the 165 gating, component and deterministic tests, the 11 nonfunctional tests and the 25 integration tests pass, and no result holds an slf4j error. A project property planted in the test JVM's environment does not reach a nested build, and the same build reads it when its variable is passed to it.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
              "raised": "implementation-stage sets",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T14:45:12Z"
            }
          ],
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Plan re-pass",
                "state": "done",
                "started": "2026-12-08T05:18:13Z",
                "finished": "2026-12-08T14:23:18Z",
                "report": "The plan is revised after the review. A new last stage, Test sets and security controls, declares the gating and deterministic sets and puts each of the module's tests in the set whose definition it meets; gives NestedBuild the environment a nested build starts from; names workspaces at random, a name in use failing; keeps every path a sample holds inside its workspace; adds nonfunctional tests of the security controls and one more case to the smoke test; and names the sets in the README, CONTRIBUTING and the CHANGELOG. The component tests keep working on the test's own temporary directories, which the plan now states with its reason. The plan also holds the gating test of the included projects and the smoke-test cases built beside the re-pass. The replaced plan is kept under superseded."
              },
              {
                "name": "The gating test of the include and three integration cases of the smoke test",
                "state": "done",
                "started": "2026-12-08T05:18:13Z",
                "finished": "2026-12-08T05:31:43Z",
                "report": "The four fixes the plan's re-pass does not change are made. A gating test pins the root settings' included projects to test-harness alone. The smoke test has five more cases: the nested build's Gradle user home is the TestKit directory the system property names; run returns the result of a failing and of a passing build; build on a failing build throws TestKit's UnexpectedBuildFailure; a multi-line value written with withGradleProperty and asPropertyValue is the property the build reads; and a two-module sample builds with both projects in the result. build-logic's 101 tests and the 24 integration tests pass, and the build passes."
              },
              {
                "name": "The fixes that follow the plan re-pass",
                "state": "done",
                "started": "2026-12-08T14:23:18Z",
                "finished": "2026-12-08T14:45:12Z",
                "report": "Stage Test sets and security controls is built. The module declares the gating, component, deterministic, integration and nonfunctional sets, and each test is in the set whose definition it meets: three gating classes, nine deterministic classes holding the pure cases moved out of the component set with fourteen new ones, and five nonfunctional classes for the security controls. NestedBuild takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the launcher session listener has a constructor for its bind; the smoke test shows buildAndFail throwing on a passing build; and the README, CONTRIBUTING and the CHANGELOG name the sets. The build passes with the 165 gating, component and deterministic tests, the 11 nonfunctional tests and the 25 integration tests pass, and no result holds an slf4j error. A project property planted in the test JVM's environment does not reach a nested build, and the same build reads it when its variable is passed to it."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-08",
              "at": "2026-12-08T05:18:13Z",
              "findings": {
                "test": 14,
                "code": 1
              },
              "severity": {
                "minor": 10,
                "other": 5
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 15 findings, 14 on the tests and 1 on the code, 10 of them minor. They touch seven Rows: the `test-harness` module, the harness's component tests, the nested-build smoke test, the sample projects and the plugin source, the workspace and nested builds, the report readers, and the throwaway signing key. Nine findings are untested branches and boundary paths, and one is a path check missing from two functions of the sample project. Five ask for a gating set and a deterministic set in the module, security tests in its nonfunctional set, and another shape for the component tests on real files and for the listener's test. The test check ran every test and all 252 passed: 152 in `test-harness` (129 component, 19 integration, 4 nonfunctional) and 100 in `build-logic` (33 gating, 57 component, 10 deterministic). The plan is re-passed on those five, the four fixes the re-pass cannot change are made beside it, then come the fixes that follow the re-pass, then Quality Review 2.",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-08T16:49:43Z",
          "ended": "2026-12-08T22:43:54Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-08T22:41:23Z",
            "note": "3 of 3 sub-steps done"
          },
          "detail": "Stage Seams and coverage is built. Every input from outside a test of the harness is one the test gives: ProjectWorkspace.create takes the random source of a workspace's name, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given, or takes it from a directory once, when it is made. Closing a workspace deletes it without following a link, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is out of TestKit's debug mode, and a resolution report needs at least one configuration. Each documented branch, text form and log line of the harness and of its test support has a case. The nonfunctional tests show the repository controls, the environment scrub and the report script under the configuration cache in nested builds. The smoke test has nineteen methods, among them a source over two repositories, a plugin version taken from the settings, every shape of module name a sample accepts and a report that runs after the jar it resolves. gatingTest and test take the set folders of the test sources as an input, empty folders counted: with an empty set folder added the gating tests run and fail, and with it removed they run and pass. The build passes with the 226 gating, component and deterministic tests, and the 31 integration tests and the 27 nonfunctional tests pass. With the TestKit home filled the two nested-build tasks took 1 minute 35 seconds and 58 seconds, which puts a first run at about 2 minutes 42 seconds, within the two to three minutes the README and CONTRIBUTING give.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
              "raised": "implementation-stage sets",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T14:45:12Z"
            }
          ],
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Second plan re-pass",
                "state": "done",
                "started": "2026-12-08T16:49:43Z",
                "finished": "2026-12-08T20:16:22Z",
                "report": "The plan is revised a second time after the review. A new last stage, Seams and coverage, gives the harness the inputs its tests could not fix: ProjectWorkspace.create takes a random source, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given or takes from a directory when it is made. Closing a workspace deletes it without following a link inside it, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is kept out of TestKit's debug mode, and a resolution report needs at least one configuration. The stage adds a case for each documented branch, text form and log line of the harness and of its test support, nonfunctional tests of the repository controls, the environment scrub and the report under the configuration cache in real nested builds, and five more methods in the smoke test. The replaced plan is kept under superseded."
              },
              {
                "name": "The fixes that follow the second plan re-pass",
                "state": "done",
                "started": "2026-12-08T20:16:22Z",
                "finished": "2026-12-08T22:41:23Z",
                "report": "Stage Seams and coverage is built. Every input from outside a test of the harness is one the test gives: ProjectWorkspace.create takes the random source of a workspace's name, ThrowawayPgpKey.generate takes the key's creation time and its random source, and a FileRepository holds the URL it is given, or takes it from a directory once, when it is made. Closing a workspace deletes it without following a link, a sample refuses a path segment Windows keeps for a device and a module name that ends with a dot, every runner is out of TestKit's debug mode, and a resolution report needs at least one configuration. Each documented branch, text form and log line of the harness and of its test support has a case. The nonfunctional tests show the repository controls, the environment scrub and the report script under the configuration cache in nested builds. The smoke test has nineteen methods, among them a source over two repositories, a plugin version taken from the settings, every shape of module name a sample accepts and a report that runs after the jar it resolves. gatingTest and test take the set folders of the test sources as an input, empty folders counted: with an empty set folder added the gating tests run and fail, and with it removed they run and pass. The build passes with the 226 gating, component and deterministic tests, and the 31 integration tests and the 27 nonfunctional tests pass. With the TestKit home filled the two nested-build tasks took 1 minute 35 seconds and 58 seconds, which puts a first run at about 2 minutes 42 seconds, within the two to three minutes the README and CONTRIBUTING give."
              },
              {
                "name": "The details of the stage the plan gives in prose",
                "state": "done",
                "started": "2026-12-08T21:10:01Z",
                "finished": "2026-12-08T22:17:55Z",
                "report": "The plan now gives every declaration, test case, KDoc and comment of the stage as its text, the seven open details among them. The gating tasks count an empty set folder as an input, since a directory input leaves empty folders out unless told otherwise, and the hand check of that input is four runs: up to date, failing on an added empty folder, passing once it is removed, and up to date again. The stage gains a step for the KDoc of the scrub's deterministic test, after the step on the runners and the report. The plan also states how the first run's two to three minutes are derived from the measured times, to be checked when the stage's outcome is recorded. The replaced plan is kept under superseded. The open steps are finished from the plan as it now stands."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-08",
              "at": "2026-12-08T16:49:43Z",
              "findings": {
                "test": 8,
                "code": 0
              },
              "severity": {
                "minor": 5,
                "other": 3
              },
              "route": "re-plan-then-remediation",
              "note": "Changes requested on 8 findings, all on the tests, 5 of them minor; the code check found nothing, and the fifteen findings of Quality Review 1 are closed. They touch six Rows: the workspace and nested builds, the harness's component tests, the throwaway signing key, the nested-build smoke test, the report readers, and the sample projects and the plugin source. Five findings are documented behaviours with no assertion and parts of the generated settings text that no nested build reads. Three need a decision in the plan: no test can reach the failure on a workspace name already in use, the component tests of the throwaway key read the wall clock, and three deterministic classes render a file repository through a look at the file system. The test check ran every test and all 302 passed: 201 in `test-harness` (16 gating, 79 component, 25 integration, 70 deterministic, 11 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic). The plan is re-passed on all eight, then the fixes are made, then Quality Review 3.",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/949b5d33/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-09T00:35:44Z",
          "ended": "2026-12-09T00:45:08Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-09T00:35:44Z",
            "note": "Quality Review 3: changes-requested"
          },
          "detail": "Quality Review 3: changes requested, 6 findings (6 minor; 4 test, 2 code).",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
              "raised": "implementation-stage sets",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T14:45:12Z"
            }
          ],
          "remediation": {
            "pass": 3
          },
          "qa": [
            {
              "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, all of them minor; every finding of Quality Review 2 is closed. They touch three Rows: the workspace and nested builds, the sample projects and the plugin source, and the harness's component tests. In the code, closing a workspace leaves a read-only file on Windows, and a multi-project sample accepts a module named `buildSrc`. In the tests, the shared log recorder of the tests has no test of its own, and three documented behaviours have neither a case nor an entry among the checks that are not automated. The test check ran every test and all 385 passed: 284 in `test-harness` (16 gating, 120 component, 31 integration, 90 deterministic, 27 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic).",
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-09",
              "at": "2026-12-09T00:35:44Z",
              "findings": {
                "test": 4,
                "code": 2
              },
              "severity": {
                "minor": 6,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/dda89436/tests/index.html"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "The third quality review, the last one allowed, asked for changes: six small findings, with all 385 tests passing and every finding of the second review closed. Two are defects in the code, and fixing them changes what the code does: closing a workspace leaves a read-only file behind on Windows, and a multi-project sample accepts a module named buildSrc, which Gradle refuses as a project name. Four are in the tests: the log recorder the tests share has no test of its own, a multi-project sample's gradle.properties text is given by no test, and two documented behaviours have neither a test nor an entry among the checks that are not automated. How does the run go on?",
              "options": [
                "a. All six are fixed, the plan corrected first where its own text is wrong, and the change is documented and landed with no further review",
                "b. All six are fixed in the same way, then one more review reads the fixes before the change is documented and landed",
                "c. The four test findings are fixed now; the two code defects stay, recorded as known gaps and follow-ups; then the change is documented and landed",
                "d. The work stops here as it stands: built, uncommitted, on its branch"
              ],
              "answer": null,
              "asked": "2026-12-09T00:45:08Z",
              "answered": "2026-12-13T04:01:33Z"
            }
          ]
        },
        {
          "since": "2026-12-13T04:01:33Z",
          "ended": "2026-12-13T04:54:25Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-13T04:54:04Z",
            "note": "3 of 3 sub-steps done"
          },
          "detail": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic.",
          "open": [
            {
              "text": "The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
              "raised": "implementation-stage module",
              "ref": "plan.md section 7",
              "shownOpen": "2026-12-08T02:14:08Z"
            },
            {
              "text": "The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
              "raised": "implementation-stage sets",
              "ref": "final-implementation.md",
              "shownOpen": "2026-12-08T14:45:12Z"
            }
          ],
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "The plan corrected for the six findings",
                "state": "done",
                "started": "2026-12-13T04:04:58Z",
                "finished": "2026-12-13T04:47:47Z",
                "report": "The plan now gives the text of every fix. Closing a workspace takes the read-only mark off an entry Windows refuses to delete and tries again, never through a link. A multi-project sample refuses the module name buildSrc in any case, since a file system that ignores case makes such a module the build logic as well. The log recorder of the tests gets a test of its own."
              },
              {
                "name": "The six fixes",
                "state": "done",
                "started": "2026-12-13T04:47:47Z",
                "finished": "2026-12-13T04:54:04Z",
                "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
              },
              {
                "name": "Every test set run again",
                "state": "done",
                "finished": "2026-12-13T04:54:04Z",
                "report": "All six findings are fixed as the plan now says, with no deviation. Every test set passes: 292 tests in test-harness and 101 in build-logic."
              }
            ]
          },
          "qa": [
            {
              "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, all of them minor; every finding of Quality Review 2 is closed. They touch three Rows: the workspace and nested builds, the sample projects and the plugin source, and the harness's component tests. In the code, closing a workspace leaves a read-only file on Windows, and a multi-project sample accepts a module named `buildSrc`. In the tests, the shared log recorder of the tests has no test of its own, and three documented behaviours have neither a case nor an entry among the checks that are not automated. The test check ran every test and all 385 passed: 284 in `test-harness` (16 gating, 120 component, 31 integration, 90 deterministic, 27 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic).",
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-09",
              "at": "2026-12-09T00:35:44Z",
              "findings": {
                "test": 4,
                "code": 2
              },
              "severity": {
                "minor": 6,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/4-test-harness/dda89436/tests/index.html",
              "route": "on-the-spot"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-13T04:54:25Z",
          "ended": "2026-12-13T06:45:32Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-13T06:43:20Z",
            "note": "7 of 7 tasks done"
          },
          "detail": "Document: 7 of 7 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-13T04:54:25Z",
                "finished": "2026-12-13T05:14:33Z",
                "report": "The code is committed at cda54cc. The documentation check found 31 points, all in KDoc, comments and editor hints: mostly failures a function's KDoc leaves out, and comments that state something the code does not do. They are being applied, with no change to behaviour, API or tests."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-13T05:14:33Z",
                "finished": "2026-12-13T05:53:17Z",
                "report": "KDoc, comments and editor hints are settled, with no change to behaviour, and the API reference generates with no warning. The plan's documents are being brought in line with what was built."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-13T05:53:17Z",
                "report": "KDoc, comments and editor hints are settled, with no change to behaviour, and the API reference generates with no warning. The plan's documents are being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T05:53:17Z",
                "finished": "2026-12-13T06:28:22Z",
                "report": "The plan's documents state the module as it was built, with three deviations and two known gaps. The early arrival of a part of SampleProject.kt is the first deviation. The nineteen smoke cases and the gating test of the included projects are in the plan, so they are no deviations. README, CHANGELOG and CONTRIBUTING came with the code and match it."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-13T06:28:22Z",
                "report": "The plan's documents state the module as it was built, with three deviations and two known gaps. The early arrival of a part of SampleProject.kt is the first deviation. The nineteen smoke cases and the gating test of the included projects are in the plan, so they are no deviations. README, CHANGELOG and CONTRIBUTING came with the code and match it."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T06:28:22Z",
                "finished": "2026-12-13T06:35:45Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T06:35:45Z",
                "finished": "2026-12-13T06:43:20Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-13T06:45:32Z",
          "ended": "2026-12-13T06:46:14Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-13T06:45:32Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-13T06:46:14Z",
          "ended": "2026-12-13T06:53:38Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-13T06:47:09Z"
          },
          "detail": "Landed in PR #25."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-08",
        "at": "2026-12-08T05:18:13Z",
        "findings": {
          "test": 14,
          "code": 1
        },
        "severity": {
          "minor": 10,
          "other": 5
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 15 findings, 14 on the tests and 1 on the code, 10 of them minor. They touch seven Rows: the `test-harness` module, the harness's component tests, the nested-build smoke test, the sample projects and the plugin source, the workspace and nested builds, the report readers, and the throwaway signing key. Nine findings are untested branches and boundary paths, and one is a path check missing from two functions of the sample project. Five ask for a gating set and a deterministic set in the module, security tests in its nonfunctional set, and another shape for the component tests on real files and for the listener's test. The test check ran every test and all 252 passed: 152 in `test-harness` (129 component, 19 integration, 4 nonfunctional) and 100 in `build-logic` (33 gating, 57 component, 10 deterministic). The plan is re-passed on those five, the four fixes the re-pass cannot change are made beside it, then come the fixes that follow the re-pass, then Quality Review 2.",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/4-test-harness/ca070e8d/tests/index.html"
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-08",
        "at": "2026-12-08T16:49:43Z",
        "findings": {
          "test": 8,
          "code": 0
        },
        "severity": {
          "minor": 5,
          "other": 3
        },
        "route": "re-plan-then-remediation",
        "note": "Changes requested on 8 findings, all on the tests, 5 of them minor; the code check found nothing, and the fifteen findings of Quality Review 1 are closed. They touch six Rows: the workspace and nested builds, the harness's component tests, the throwaway signing key, the nested-build smoke test, the report readers, and the sample projects and the plugin source. Five findings are documented behaviours with no assertion and parts of the generated settings text that no nested build reads. Three need a decision in the plan: no test can reach the failure on a workspace name already in use, the component tests of the throwaway key read the wall clock, and three deterministic classes render a file repository through a look at the file system. The test check ran every test and all 302 passed: 201 in `test-harness` (16 gating, 79 component, 25 integration, 70 deterministic, 11 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic). The plan is re-passed on all eight, then the fixes are made, then Quality Review 3.",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/4-test-harness/949b5d33/tests/index.html"
      },
      {
        "note": "Changes requested on 6 findings, 4 on the tests and 2 on the code, all of them minor; every finding of Quality Review 2 is closed. They touch three Rows: the workspace and nested builds, the sample projects and the plugin source, and the harness's component tests. In the code, closing a workspace leaves a read-only file on Windows, and a multi-project sample accepts a module named `buildSrc`. In the tests, the shared log recorder of the tests has no test of its own, and three documented behaviours have neither a case nor an entry among the checks that are not automated. The test check ran every test and all 385 passed: 284 in `test-harness` (16 gating, 120 component, 31 integration, 90 deterministic, 27 nonfunctional) and 101 in `build-logic` (34 gating, 57 component, 10 deterministic).",
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-09",
        "at": "2026-12-09T00:35:44Z",
        "findings": {
          "test": 4,
          "code": 2
        },
        "severity": {
          "minor": 6,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/4-test-harness/dda89436/tests/index.html",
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
    "asked": [
      {
        "step": "plan",
        "text": "How far should this unit put build-logic's conventions under nested-build test? The record of #3 leaves five behaviours its in-memory tests cannot show and addresses them to the nested-build tests, from #4 on: configuration-cache store and reuse, task execution, dependency resolution, the published plugin markers, and deleting the test repository before a publication. #4's own scope names only a smoke test.",
        "options": [
          "a. Every behaviour, on every convention and every module kind: each of the five behaviours asserted on an unpublished Kotlin module, a published Gradle plugin module, a published version catalog and a multi-module sample. About six test classes over four or more sample builds in test-harness's integration and nonfunctional sets, each sample with a copy of build-logic; the longest nested-build time of the three; it overlaps what the acceptance tests (#12) check on the published plugins.",
          "b. Each behaviour once, on the two smallest samples: an unpublished Kotlin module applying buildframework.kotlin-jvm, buildframework.test-sets and buildframework.nested-build-tests, covering task execution and set selection, dependency resolution, and configuration-cache store and reuse; and a Gradle plugin module applying buildframework.plugin-module and buildframework.publication, published twice to its build/test-repo, covering the marker artifacts and the deletion. It needs a port of KotlinBottools' BuildLogicSource that copies build-logic's sources and the two catalog files into the sample. Three or four test classes in the integration and nonfunctional sets; it closes #3's follow-up row in full.",
          "c. Only the conventions test-harness applies itself: the unpublished Kotlin module sample alone, covering configuration-cache store and reuse, task execution and dependency resolution. Two test classes and no plugin-module sample; the markers and the deletion stay open and move to #6, whose module build-base is the first to apply buildframework.publication."
        ],
        "answer": null,
        "asked": "2026-12-08T00:39:25Z",
        "answered": "2026-12-08T00:42:08Z"
      },
      {
        "step": "plan",
        "text": "Do the six assumptions the plan proceeds on stand? 1. The smoke test publishes a stand-in plugin to a file repository and resolves it by its marker, on Gradle 9.7.1 with the JDK 21 toolchain. 2. The walkthrough of CONTRIBUTING.md's test-set instructions is done by hand on test-harness and recorded in the as-built record, CONTRIBUTING.md corrected if it diverges, and #3's row for it marked closed by #4. 3. Both build-logic wording fixes land as one change in this unit. 4. The README's Building sentence is reworded to stay true: no published module is in the build yet, so no page is written. 5. The harness takes plugin ids, versions and repositories from its callers and holds no expected values; test-harness is unpublished and stays out of the Dokka aggregate; KotlinBottools' ModuleSource is not ported. 6. The follow-ups of #3 this unit closes are recorded in #4's consequences.md, and #3's rows get closed marks with links.",
        "options": [
          "They stand",
          "Change one or more"
        ],
        "answer": null,
        "asked": "2026-12-08T00:39:25Z",
        "answered": "2026-12-08T00:42:08Z"
      },
      {
        "step": "implementation",
        "text": "The build is complete and every command the plan names passes. It leaves open points the plan does not settle. The slf4j.provider system property on test-harness's Test tasks makes Gradle's own test worker print an slf4j error with a stack trace as each test JVM starts, and CONTRIBUTING.md recommends the same property to a module that depends on the harness. Seven details the plan does not pin were chosen during the build. README.md and CONTRIBUTING.md say the first run of the nested-build tests takes several minutes, where it measured 2 minutes 10 seconds. consequences.md says test-harness sets no group, where it inherits the root's. Whether gradleTestKit() reaches a module that depends on the harness is not shown by this module alone. How are they settled?",
        "options": [
          "One revision of the plan settles them, and the build then makes what the revision changes.",
          "The work stops here as it stands: built, uncommitted, on its branch."
        ],
        "answer": null,
        "asked": "2026-12-08T02:49:32Z",
        "answered": "2026-12-08T02:50:47Z"
      },
      {
        "step": "remediation",
        "text": "May the harness's component tests keep working on real files in a temporary directory the test creates itself? Eight component classes do, the review's rubric counts a real file as an external interface, and the landed component tests of build-logic use such directories too. The four other findings that change the plan are settled without it.",
        "options": [
          "a. Yes: a test's own temporary directory counts as part of the isolated unit, and the eight classes stay in the component set",
          "b. No: real files are an external interface, so parsing is separated from file access in the readers, about 33 parsing cases move to the deterministic set and about 30 file cases move to the integration set, off check"
        ],
        "answer": null,
        "asked": "2026-12-08T14:10:30Z",
        "answered": "2026-12-08T14:10:30Z"
      },
      {
        "step": "remediation",
        "text": "The third quality review, the last one allowed, asked for changes: six small findings, with all 385 tests passing and every finding of the second review closed. Two are defects in the code, and fixing them changes what the code does: closing a workspace leaves a read-only file behind on Windows, and a multi-project sample accepts a module named buildSrc, which Gradle refuses as a project name. Four are in the tests: the log recorder the tests share has no test of its own, a multi-project sample's gradle.properties text is given by no test, and two documented behaviours have neither a test nor an entry among the checks that are not automated. How does the run go on?",
        "options": [
          "a. All six are fixed, the plan corrected first where its own text is wrong, and the change is documented and landed with no further review",
          "b. All six are fixed in the same way, then one more review reads the fixes before the change is documented and landed",
          "c. The four test findings are fixed now; the two code defects stay, recorded as known gaps and follow-ups; then the change is documented and landed",
          "d. The work stops here as it stands: built, uncommitted, on its branch"
        ],
        "answer": null,
        "asked": "2026-12-09T00:45:08Z",
        "answered": "2026-12-13T04:01:33Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-08T00:39:25Z",
        "ended": "2026-12-08T00:42:08Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-12-08T02:49:32Z",
        "ended": "2026-12-08T02:50:47Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-08T14:10:30Z",
        "ended": "2026-12-08T14:10:30Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-09T00:45:08Z",
        "ended": "2026-12-13T04:01:33Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-13T04:54:25Z",
          "finished": "2026-12-13T05:14:33Z",
          "report": "The code is committed at cda54cc. The documentation check found 31 points, all in KDoc, comments and editor hints: mostly failures a function's KDoc leaves out, and comments that state something the code does not do. They are being applied, with no change to behaviour, API or tests."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-13T05:14:33Z",
          "finished": "2026-12-13T05:53:17Z",
          "report": "KDoc, comments and editor hints are settled, with no change to behaviour, and the API reference generates with no warning. The plan's documents are being brought in line with what was built."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-13T05:53:17Z",
          "report": "KDoc, comments and editor hints are settled, with no change to behaviour, and the API reference generates with no warning. The plan's documents are being brought in line with what was built."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-13T05:53:17Z",
          "finished": "2026-12-13T06:28:22Z",
          "report": "The plan's documents state the module as it was built, with three deviations and two known gaps. The early arrival of a part of SampleProject.kt is the first deviation. The nineteen smoke cases and the gating test of the included projects are in the plan, so they are no deviations. README, CHANGELOG and CONTRIBUTING came with the code and match it."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-13T06:28:22Z",
          "report": "The plan's documents state the module as it was built, with three deviations and two known gaps. The early arrival of a part of SampleProject.kt is the first deviation. The nineteen smoke cases and the gating test of the included projects are in the plan, so they are no deviations. README, CHANGELOG and CONTRIBUTING came with the code and match it."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-13T06:28:22Z",
          "finished": "2026-12-13T06:35:45Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-13T06:35:45Z",
          "finished": "2026-12-13T06:43:20Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-06",
      "ref": "../research/plugin-testing-harness.md#6-recommendation-for-this-repo",
      "note": "The parent's verified research on testing the plugins with TestKit, and its architecture's current state: the baseline's build carries the nested-build wiring and no harness, which sits in two libraries' build logic tests."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit second in the landing order, after the repository's own build, the harness of its section 6.8, the test sets of its section 7.3 and the options its research weighed for them."
    },
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-08",
      "ref": "research/README.md#verification-results",
      "note": "This unit's own research, on how a nested build finds its JDK 21, what the module's classpath holds and the published plugin source's settings: the nested build runs on the test JVM, which is the JDK 21, so the harness writes no JDK setting; the module adds kotlin-logging, slf4j-api, kotlinx-serialization-json and BouncyCastle 1.87 beside TestKit and compiles at Kotlin API version 2.4; the published plugin source renders one `exclusiveContent` block with a subgroup filter, then Maven Central. All 62 load-bearing claims held; every other point stands on the parent's research."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-08",
      "ref": "plan.md",
      "note": "The plan for the unpublished `test-harness` module: the workspace and nested builds, sample projects with a closed plugin source of two cases, the report readers and the throwaway key, each with component tests; a smoke test on Gradle 9.7.1 with the JDK 21 toolchain; nested-build tests of `build-logic`'s conventions on two samples; and two wording fixes in `build-logic`. Nothing is published."
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-08",
      "ref": "plan.md",
      "note": "The plan and this unit's research add options to five Rows and three Rows of their own: the convention samples, the wording fixes and `CONTRIBUTING.md`. On the nested build's JDK they decline the parent's route of writing the JDK's location into each sample, since the nested build already runs on the JDK 21 as its current JVM."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-13",
      "ref": "PR #25",
      "note": "merged as 753b937"
    }
  ],
  "trail": [
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-08",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (How far the nested-build tests of build-logic's conventions reach in this unit, and whether the six assumptions the plan proceeds on stand.)"
    },
    {
      "date": "2026-12-08",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Research started: `nested-build-jdk`, `harness-classpath`, `published-plugin-settings`"
    },
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Research returned: `nested-build-jdk`",
      "ref": "research/nested-build-jdk.md"
    },
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Research returned: `published-plugin-settings`",
      "ref": "research/published-plugin-settings.md"
    },
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Research returned: `harness-classpath`",
      "ref": "research/harness-classpath.md"
    },
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Verification started: 3 findings"
    },
    {
      "date": "2026-12-08",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-08",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's slice holds against the code as built: the harness attaches to the nested-build wiring, the per-module test repository and the two catalog files as they stand, its tests cover the five convention behaviours on two samples and a smoke test, and the research settled the nested build's JDK, the module's classpath and the published plugin settings."
    },
    {
      "date": "2026-12-08",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft plan builds test-harness in eight stages: the module and its catalog entries, the plugin source with the sample project and nested build, the report readers with the throwaway key, a smoke test that resolves a stand-in plugin by its marker on Gradle 9.7.1 and the JDK 21 toolchain, the two convention samples in the integration and nonfunctional sets, the two build-logic wording fixes, a verification of the whole build, and the README, CHANGELOG and CONTRIBUTING."
    },
    {
      "date": "2026-12-08",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check corrected six points in place, namely the claim that build-logic's environment filter also covers the harness's test JVMs, what the nested-build methods' KDoc states, an assertion that proved nothing about a missing task, the repositories of the two failing consumers, the metadata file beside the published jars, and the Kotlin API version that modules whose tests use the harness compile at, and the plan is accepted."
    },
    {
      "date": "2026-12-08",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records that nothing is published, that the root settings, the second catalog file and two build-logic texts change while build-logic's conventions come under nested-build test from test-harness, the seams each later unit takes, the two follow-ups and two known gaps of the repository build that this change closes and the three rows it leaves with their units, and five follow-ups for later units."
    },
    {
      "date": "2026-12-08",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Branch `feat/issue-4-test-harness` cut; implementation starts at module"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "module done; samples current: Samples and nested builds"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "samples done; readers current: Readers and the key"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "readers done; smoke current: Smoke test"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "smoke done; conventions current: Convention samples"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "conventions done; wording current: Wording fixes"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "wording done; verification current: Verification"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "verification done; prose current: Prose"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Halted at implementation: waiting on you (How the open points the build leaves are settled: by one revision of the plan, or by stopping with the work as it stands.)"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "prose done; corrections current: Logging and corrections"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: Whether gradleTestKit() reaches a consumer through the harness's api configuration is not shown by this module alone; the first module that depends on the harness shows it."
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: consequences.md says test-harness sets no group; its apiElements capability carries the group io.github.spartanlaboratories, which every project of the build inherits from the root gradle.properties.",
      "ref": "consequences.md section 1"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Implementation done (9 stages); Quality Review next"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: The slf4j.provider system property of the module's Test tasks makes Gradle's test worker print an SLF4J error with a stack trace at the start of every test JVM of test-harness; the build script is the plan's and is unchanged.",
      "ref": "plan.md section 6.1"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: The system property slf4j.provider on test-harness's Test tasks makes Gradle's own test worker print an slf4j error and a ClassNotFoundException stack trace at the start of every test JVM; the tasks pass. The build script and CONTRIBUTING.md's sentence recommending the property are as planned."
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: Seven details the plan does not pin were chosen during the build: PluginSource.repositoryStatements() returns its block line by line and the generated settings indent those lines; every generated text ends with a line break; the three consumers of the smoke test share the root project name consumer; ModuleMetadata reads an absent group, module, capability part or file name as the text null; ResolutionReport.read and TestReports.resultClasses take an empty project directory for a project at the workspace's root; NestedBuildComponentTest reads the runner's TestKit directory through TestKit's internal DefaultGradleRunner; and CONTRIBUTING.md's section on the test harness sits between its build-logic section and its catalogs section.",
      "ref": "final-implementation.md, As built"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: README.md and CONTRIBUTING.md say the first run of the nested-build tests takes several minutes, in the plan's words; it measured 2 minutes 10 seconds on one machine with a fast connection.",
      "ref": "plan.md section 6.12"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Quality Review 1: changes requested, 15 findings (10 minor, 5 other; 14 test, 1 code)"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resolution: 1 sub-step done; Plan re-pass current"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (Whether the harness's component tests may keep working on real files in a temporary directory the test creates itself.)"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resumed at the Resolution"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resolution: 2 sub-steps done; The fixes that follow the plan re-pass current"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: The plan's sections 6.8 and 9 give the smoke test eight cases and its section 7 no gating test of the included projects. The build now holds thirteen cases, with two more samples and a Gradle user home line in the producer's script, and that gating test. The as-built record logs them as deviations until the plan holds them.",
      "ref": "final-implementation.md"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resolution: 3 sub-steps done; every sub-step done"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Quality Review 2: changes requested, 8 findings (5 minor, 3 other; 8 test)"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resolution of Quality Review 2: 1 sub-step done; The fixes that follow the second plan re-pass current"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resolution of Quality Review 2: 1 sub-step done; 2 sub-steps current in parallel: The fixes that follow the second plan re-pass | The details of the stage the plan gives in prose"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resolution of Quality Review 2: 2 sub-steps done; The fixes that follow the second plan re-pass current"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Open point resolved: The plan gives seven details of this stage in prose where the code needs text: the wording of two KDoc changes and of one line comment, the code of two test cases (the plugin module sample's published files read back, and the output a failing nested build carries), the scripts of the smoke test's multi-project sample, and a hand check of the gating task's inputs that an empty folder cannot show, since Gradle leaves empty folders out of a directory input. The steps readers, support, smoke and record wait on them.",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Resolution of Quality Review 2: 3 sub-steps done; every sub-step done"
    },
    {
      "date": "2026-12-08",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-09",
      "column": "built",
      "label": "Quality Review 3: changes requested, 6 findings (6 minor; 4 test, 2 code)"
    },
    {
      "date": "2026-12-09",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (How the run goes on after the third quality review, the last one allowed, asked for changes.)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Resumed at the Resolution of Quality Review 3"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction of Quality Review 3: The plan corrected for the six findings current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 sub-step done; The six fixes current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Correction of Quality Review 3: 3 sub-steps done; every sub-step done"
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
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Open point resolved: The plan's stage table builds ProjectWorkspace.write(sample: SampleProject) and its test in the stage module and creates SampleProject.kt in the stage samples; the module stage cannot compile without the type, so a part of SampleProject.kt arrives one stage early.",
      "ref": "plan.md section 7"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Open point resolved: The as-built record's second and third deviations, and its sentence that the smoke test has five cases beside the plan's, were written before the plan held those tests. Its walkthrough of the test-set instructions and its first-run check were run before this stage and are marked so. The record is reconciled with the revised plan when the change is documented.",
      "ref": "final-implementation.md"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: every task done"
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
      "label": "Landed in PR #25, merge 753b937",
      "ref": "PR #25"
    }
  ],
  "rows": [
    {
      "id": "module",
      "group": "Code",
      "name": "The `test-harness` module",
      "system": "test-harness",
      "where": "settings.gradle.kts, test-harness/build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "The build has no `test-harness` project. The design lays the harness out as an unpublished module of the root build, and at the baseline the root settings include no project at all.",
        "evidence": [
          "`settings.gradle.kts:1-20` — the root settings include `build-logic` as an included build and no project",
          "#1's `architecture.md:257` — `test-harness/`, unpublished: the TestKit harness",
          "#1's `architecture.md:507` — an unpublished module, package `com.spartanlabs.testing.support.build`",
          "`gradle/build.versions.toml:4-7` — the build-only versions are the two versionless JUnit libraries; none of the harness's libraries has a version yet",
          "`research/harness-classpath.md:103` — `gradleTestKit()` adds Gradle's Kotlin standard library 2.4.0 as plain files, beside the module's 2.5.0 and not reconciled with it",
          "`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:32-33` — the plugin-module convention compiles at Kotlin language and API version 2.4 for the same reason"
        ],
        "source": "../architecture.md §5, §6.8",
        "link": "../architecture.md#68-the-test-harness-test-harness"
      },
      "options": [
        {
          "id": "unpublished-root-project",
          "name": "An unpublished project of the root build, on `build-logic`'s conventions",
          "summary": "The module is a project of the root build, built by this repository's own conventions for Kotlin/JVM, the test sets and nested-build tests, and taken by every plugin module's tests as a test dependency.",
          "verdict": "accepted",
          "why": "No module of the repository can apply the framework's plugins before the first release, and the conventions are laid out by concern so the module can later take one concern from a release.",
          "source": "../architecture.md §5, §6.1",
          "link": "../architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "latest-release-builds-it",
          "name": "Built by the latest release of the framework",
          "summary": "The module applies the JVM library plugin by catalog alias, at a pinned release, against the artifacts as Central serves them.",
          "verdict": "declined",
          "why": "Nothing is on Central before the first release; the design moves this module onto the latest release in its own issue once `1.0.0` is published.",
          "wins": "Once `1.0.0` is on Central, as the design's F10.",
          "source": "../architecture.md §4 F10, §5",
          "link": "../architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`test-harness` is an unpublished project of the root build, in package `com.spartanlabs.testing.support.build`.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "It applies `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`, and no publication convention.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "It declares the component, integration and nonfunctional test sets.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "It stays out of the root Dokka aggregate.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "`gradleTestKit()` is an API dependency, since `GradleRunner` and `BuildResult` appear in the harness's signatures.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "kotlin-logging, slf4j-api, kotlinx-serialization-json and BouncyCastle's `bcpg-jdk18on` are internal dependencies, at the versions pinned in `gradle/build.versions.toml`.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "The module compiles at Kotlin API version 2.4, because `gradleTestKit()` puts Gradle's Kotlin standard library 2.4.0 beside the module's 2.5.0.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "The harness ships no logging backend.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          },
          {
            "text": "The module's own tests log through logback, named with the `slf4j.provider` system property.",
            "ref": "plan.md#61-the-module-and-its-build-script",
            "excerpt": {
              "ref": "plan.md#61-the-module-and-its-build-script",
              "heading": "6.1 The module and its build script",
              "paragraph": "`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:",
              "hash": "f558ea27d5e3"
            }
          }
        ],
        "defense": "Build files and one new module. The harness is an unpublished project of the root build, built by this repository's own conventions, so it needs nothing released. Its libraries' versions live in the catalog file that is never published, and it compiles at Kotlin API version 2.4 because Gradle's own standard library sits beside the module's on every classpath it reaches.",
        "steps": [
          {
            "id": "settings",
            "what": "Include `test-harness` in the root settings, with its comment.",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "`./gradlew :build-logic:gatingTest` passes with the gating tests that read the settings",
            "link": "plan.md#61-the-module-and-its-build-script"
          },
          {
            "id": "catalogs",
            "what": "Add a `[versions]` table and the harness's four libraries to `gradle/build.versions.toml`, and pin the file's new contents in `CatalogsGatingTest`.",
            "files": [
              "gradle/build.versions.toml",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt"
            ],
            "check": "`./gradlew :build-logic:gatingTest`",
            "link": "plan.md#61-the-module-and-its-build-script"
          },
          {
            "id": "build-script",
            "what": "Write the module's build script: the three conventions, Kotlin API version 2.4, the dependencies, the three test sets and the `slf4j.provider` property on its test tasks.",
            "files": [
              "test-harness/build.gradle.kts"
            ],
            "check": "`./gradlew :test-harness:build`, with any compiler warning about the two standard libraries recorded",
            "link": "plan.md#61-the-module-and-its-build-script"
          },
          {
            "id": "logging",
            "what": "Write the test logging configuration, a console appender at INFO.",
            "files": [
              "test-harness/src/test/resources/logback-test.xml"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#61-the-module-and-its-build-script"
          }
        ],
        "tests": [
          "gating — `CatalogsGatingTest`: the second catalog file holds the two versionless JUnit libraries and the harness's four libraries at their pinned versions",
          "gating — `RootBuildFilesGatingTest`: the root settings still pass with the `include` line"
        ],
        "risks": [
          "`api(gradleTestKit())` in a module that does not apply `java-library` is assumed to reach a consumer's test classpath; the first consumer shows it, and the fix is one line of the build script.",
          "Gradle's Kotlin standard library 2.4.0 and the module's 2.5.0 sit on every classpath the harness reaches, in no guaranteed order; a consumer's tests compiled above API version 2.4 could fail with `NoSuchMethodError`.",
          "Gradle's API jar carries its own slf4j provider, so a consumer's tests see that provider alone and drop the harness's `info` lines."
        ],
        "source": "plan.md §6.1, §7, §10",
        "link": "plan.md#61-the-module-and-its-build-script"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The root settings included `test-harness` as an unpublished project, its sources in package `com.spartanlabs.testing.support.build`; `RootBuildFilesGatingTest` gained a test that pins the root settings' included projects to `test-harness` alone.",
            "state": "amended",
            "ref": "final-implementation.md#the-module",
            "excerpt": {
              "ref": "final-implementation.md#the-module",
              "heading": "The module",
              "paragraph": "`settings.gradle.kts` includes `test-harness`, the build's first project, and `RootBuildFilesGatingTest` pins the list of projects the root settings include, `test-harness` alone. `gradle/build.versions.toml` holds a `[versions]` table and, beside the two versionless JUnit libraries, the harness's four: kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0 and BouncyCastle's `bcpg-jdk18on` 1.87. `CatalogsGatingTest` pins its exact contents. · `test-harness/build.gradle.kts` is the script of `plan.md` section 6.1, with the repository-files region of section 6.9: · …",
              "hash": "8960859454b7"
            }
          },
          {
            "text": "Its build script applied `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`, and no publication convention.",
            "state": "as-planned"
          },
          {
            "text": "It declared the gating, component, deterministic, integration and nonfunctional sets, the gating and deterministic ones added by the plan's re-passes; `gatingTest` and `test` take the repository directory, the build script and the set folders of the test sources as inputs, an empty set folder counted, so adding or removing one runs the gating tests again; and `nonfunctionalTest` adds two variables to its test JVM's environment as the task runs, `ORG_GRADLE_PROJECT_harnessCanary`, which the environment scrub removes, and `HARNESS_KEPT`, which it passes on.",
            "state": "amended",
            "ref": "final-implementation.md#the-module",
            "excerpt": {
              "ref": "final-implementation.md#the-module",
              "heading": "The module",
              "paragraph": "`settings.gradle.kts` includes `test-harness`, the build's first project, and `RootBuildFilesGatingTest` pins the list of projects the root settings include, `test-harness` alone. `gradle/build.versions.toml` holds a `[versions]` table and, beside the two versionless JUnit libraries, the harness's four: kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0 and BouncyCastle's `bcpg-jdk18on` 1.87. `CatalogsGatingTest` pins its exact contents. · `test-harness/build.gradle.kts` is the script of `plan.md` section 6.1, with the repository-files region of section 6.9: · …",
              "hash": "8960859454b7"
            }
          },
          {
            "text": "It stayed out of the root Dokka aggregate: the root `build.gradle.kts` was not changed.",
            "state": "as-planned"
          },
          {
            "text": "`gradleTestKit()` was declared as `api`; whether it reaches a consumer's test classpath is left to the first consumer, since the variant report does not list a file dependency.",
            "state": "as-planned",
            "ref": "final-implementation.md#assumptions",
            "excerpt": {
              "ref": "final-implementation.md#assumptions",
              "heading": "Assumptions",
              "paragraph": "What the runs show of each assumption of `plan.md` section 3. Their outcome is in `consequences.md` section 9.",
              "hash": "9eb7611a3d7a"
            }
          },
          {
            "text": "kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0 and `bcpg-jdk18on` 1.87 were declared as `implementation`, their versions in `gradle/build.versions.toml`, which `CatalogsGatingTest` now pins.",
            "state": "as-planned"
          },
          {
            "text": "The module compiled at Kotlin API version 2.4 beside both standard libraries, with no warning.",
            "state": "as-planned",
            "ref": "final-implementation.md#assumptions",
            "excerpt": {
              "ref": "final-implementation.md#assumptions",
              "heading": "Assumptions",
              "paragraph": "What the runs show of each assumption of `plan.md` section 3. Their outcome is in `consequences.md` section 9.",
              "hash": "9eb7611a3d7a"
            }
          },
          {
            "text": "logback was declared as `testImplementation`, on the tests' classpaths alone, so the harness ships no logging backend; it is on the compile classpath because the listener's component test binds to a logback context of its own and the tests record the harness's log events.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-module",
            "excerpt": {
              "ref": "final-implementation.md#the-module",
              "heading": "The module",
              "paragraph": "`settings.gradle.kts` includes `test-harness`, the build's first project, and `RootBuildFilesGatingTest` pins the list of projects the root settings include, `test-harness` alone. `gradle/build.versions.toml` holds a `[versions]` table and, beside the two versionless JUnit libraries, the harness's four: kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0 and BouncyCastle's `bcpg-jdk18on` 1.87. `CatalogsGatingTest` pins its exact contents. · `test-harness/build.gradle.kts` is the script of `plan.md` section 6.1, with the repository-files region of section 6.9: · …",
              "hash": "8960859454b7"
            }
          },
          {
            "text": "The tests named logback from `LogbackProviderSessionListener`, a JUnit Platform launcher session listener registered by a `META-INF/services` file in the test resources, which set `slf4j.provider` only while slf4j bound, checked that it bound logback and put the property back; no `Test` task set a logging system property, `junit-platform-launcher` was added as `testImplementation`, and no test JVM printed an SLF4J line. Its internal constructor takes the properties and the bind, and its three checks of the running test JVM are a gating test.",
            "state": "amended",
            "ref": "final-implementation.md#the-first-run-check-of-the-tests-logging-provider",
            "excerpt": {
              "ref": "final-implementation.md#the-first-run-check-of-the-tests-logging-provider",
              "heading": "The first-run check of the tests' logging provider",
              "paragraph": "The five steps of `plan.md` section 6.14, in their order, with the listener in place and no logging system property on a `Test` task.",
              "hash": "d6fff758380b"
            }
          }
        ],
        "files": [
          "settings.gradle.kts",
          "gradle/build.versions.toml",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
          "test-harness/build.gradle.kts",
          "test-harness/src/test/resources/logback-test.xml",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/LogbackProviderSessionListener.kt",
          "test-harness/src/test/resources/META-INF/services/org.junit.platform.launcher.LauncherSessionListener",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/LogbackProviderSessionListenerComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/LogbackProviderSessionListenerGatingTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt"
        ],
        "changes": [
          {
            "what": "The tests name logback from `LogbackProviderSessionListener`, a JUnit Platform launcher session listener, instead of the `slf4j.provider` system property on the module's `Test` tasks; the build script sets no logging system property and adds `junit-platform-launcher` as `testImplementation`.",
            "why": "Set on the `Test` tasks, the property also reached the copies of slf4j in Gradle's test worker and in the Tooling API, which cannot load logback and printed an SLF4J error with a stack trace as each test JVM started, and it reached every nested build. The plan was revised to name the provider from the listener while slf4j binds, before any test class loads.",
            "when": "The corrections stage",
            "link": "research/test-logging-backend.md#6-recommendation-for-this-repository"
          },
          {
            "what": "`RootBuildFilesGatingTest` has one test more, `the root settings include the project test-harness alone`, beside the one that pins the included builds; the plan's section 7 changed `CatalogsGatingTest` alone among `build-logic`'s gating tests.",
            "why": "Without it the root settings' `include(\"test-harness\")` could be dropped, and the module with its tests leave `./gradlew build`, with every gating test passing.",
            "when": "Remediation 1, after Quality Review 1"
          },
          {
            "what": "The module declares the gating and deterministic sets beside the three the verdict names; `gatingTest` and `test` take the repository directory and the build script as inputs, and `nonfunctionalTest` plants a project-property variable in its test JVM's environment. logback moves from `testRuntimeOnly` to `testImplementation`, and `LogbackProviderSessionListener` gains an internal constructor taking the properties and the bind, its checks of the running test JVM moving to `LogbackProviderSessionListenerGatingTest`.",
            "why": "Quality Review 1 asked for each of the module's tests to be in the set whose definition it meets and for tests of the harness's security controls, and the plan was re-passed with a last stage that builds them: the gating tests read the build script and the set folders, the planted variable is what the environment scrub's nonfunctional test looks for, and the listener's bind is now tested on properties of the test's own.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#67-the-modules-test-sets"
          },
          {
            "what": "The set folders of the test sources are an input of `gatingTest` and `test`, empty folders counted, so adding or removing one runs the gating tests again; `nonfunctionalTest`'s test JVM holds a second planted variable, `HARNESS_KEPT`, which the environment scrub passes on; and logback's comment says the tests record the harness's log events.",
            "why": "The plan's second re-pass after Quality Review 2: a set folder added or removed with no change to a compiled class would otherwise leave `gatingTest` up to date, and a directory input leaves out a folder that holds no file unless told otherwise; the scrub's test needs a variable the scrub keeps. Four runs by hand show the input: up to date, failing on an added empty folder, passing once it is removed, and up to date again.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#61-the-module-and-its-build-script"
          }
        ],
        "summary": null
      }
    },
    {
      "id": "workspace-nested-build",
      "group": "Code",
      "name": "The workspace and nested builds",
      "system": "test-harness",
      "where": "test-harness/src/main/kotlin/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing here can make a sample build's directory or run a nested build. `build-logic` already hands every nested-build task the TestKit home and a projects directory, as a contract with the harness, but no code reads them; the classes that do sit in KotlinBottools' build logic tests, tied to that library.",
        "evidence": [
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:67-77` — the TestKit home and projects properties, each \"a contract with the TestKit harness\"",
          "`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestKitHomeLock.kt:40-55` — every nested-build task takes the one lock and both properties",
          "#1's `architecture.md:508-509` — KotlinBottools' `ProjectWorkspace` and `NestedBuild`, in its `build-logic` tests, to be made generic"
        ],
        "source": "../research/plugin-testing-harness.md §4, §6",
        "link": "../research/plugin-testing-harness.md#4-how-comparable-projects-do-it"
      },
      "options": [
        {
          "id": "harness-owned-directory",
          "name": "Port KotlinBottools' workspace and nested-build runner, made generic",
          "summary": "Generated projects live in a harness-owned directory under the build directory and are deleted best-effort on close; every nested build shares the one TestKit home, with the environment scrubbed.",
          "verdict": "accepted",
          "why": "The organization's two harnesses already work this way, and the directories and the lock come from `build-logic`'s nested-build convention.",
          "source": "../research/plugin-testing-harness.md §6",
          "link": "../research/plugin-testing-harness.md#6-recommendation-for-this-repo"
        },
        {
          "id": "junit-tempdir",
          "name": "Generated projects in JUnit's `@TempDir`",
          "summary": "Each test's projects in a temporary directory JUnit makes and deletes.",
          "verdict": "declined",
          "why": "The JUnit extension fails the test when Windows still holds a file a nested daemon opened; the harness-owned directory does not.",
          "source": "../research/plugin-testing-harness.md §5",
          "link": "../research/plugin-testing-harness.md#5-pitfalls--regrets"
        },
        {
          "id": "debug-mode",
          "name": "Nested builds in the test JVM, TestKit's debug mode",
          "summary": "`withDebug(true)` runs the nested build in the test's own JVM.",
          "verdict": "declined",
          "why": "Debug mode forbids setting the environment, so the scrub, and needs extra JVM arguments; the default daemon mode is the isolation these tests want.",
          "source": "../research/plugin-testing-harness.md §5",
          "link": "../research/plugin-testing-harness.md#5-pitfalls--regrets"
        },
        {
          "id": "result-from-build",
          "name": "A `Result` from every nested-build run",
          "summary": "`build` and `buildAndFail` return a `Result`, as the harness's other expected failures do.",
          "verdict": "declined",
          "why": "Every test would have to unwrap it, and TestKit's message, which holds the nested build's full output, would be lost.",
          "source": "plan.md §5",
          "link": "plan.md#5-design-overview"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`ProjectWorkspace` is a directory the harness owns under the module's `build/testkit/projects`, named from a short label, rather than a JUnit temporary directory.",
            "ref": "plan.md#62-the-workspace-and-nested-builds",
            "excerpt": {
              "ref": "plan.md#62-the-workspace-and-nested-builds",
              "heading": "6.2 The workspace and nested builds",
              "paragraph": "Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`. Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on). Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}` (`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's sources (the module's only ones are in its test sources: the launcher session listener with its component …",
              "hash": "5b3153989d82"
            }
          },
          {
            "text": "Creating or writing a workspace returns a `Result`, with a missing projects property or an I/O error as its failure.",
            "ref": "plan.md#62-the-workspace-and-nested-builds",
            "excerpt": {
              "ref": "plan.md#62-the-workspace-and-nested-builds",
              "heading": "6.2 The workspace and nested builds",
              "paragraph": "Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`. Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on). Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}` (`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's sources (the module's only ones are in its test sources: the launcher session listener with its component …",
              "hash": "5b3153989d82"
            }
          },
          {
            "text": "Closing a workspace deletes what it can and never throws, leaving a file a daemon still holds for `clean`.",
            "ref": "plan.md#62-the-workspace-and-nested-builds",
            "excerpt": {
              "ref": "plan.md#62-the-workspace-and-nested-builds",
              "heading": "6.2 The workspace and nested builds",
              "paragraph": "Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`. Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on). Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}` (`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's sources (the module's only ones are in its test sources: the launcher session listener with its component …",
              "hash": "5b3153989d82"
            }
          },
          {
            "text": "`NestedBuild` runs a sample with Gradle TestKit on the running Gradle and the build's shared TestKit home, never with `withGradleVersion`.",
            "ref": "plan.md#62-the-workspace-and-nested-builds",
            "excerpt": {
              "ref": "plan.md#62-the-workspace-and-nested-builds",
              "heading": "6.2 The workspace and nested builds",
              "paragraph": "Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`. Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on). Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}` (`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's sources (the module's only ones are in its test sources: the launcher session listener with its component …",
              "hash": "5b3153989d82"
            }
          },
          {
            "text": "`NestedBuild` removes every `ORG_GRADLE_PROJECT_` variable from the nested build's environment.",
            "ref": "plan.md#62-the-workspace-and-nested-builds",
            "excerpt": {
              "ref": "plan.md#62-the-workspace-and-nested-builds",
              "heading": "6.2 The workspace and nested builds",
              "paragraph": "Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`. Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on). Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}` (`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's sources (the module's only ones are in its test sources: the launcher session listener with its component …",
              "hash": "5b3153989d82"
            }
          },
          {
            "text": "`build` and `buildAndFail` throw TestKit's own exceptions, which carry the nested build's full output.",
            "ref": "plan.md#62-the-workspace-and-nested-builds",
            "excerpt": {
              "ref": "plan.md#62-the-workspace-and-nested-builds",
              "heading": "6.2 The workspace and nested builds",
              "paragraph": "Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`. Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on). Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}` (`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's sources (the module's only ones are in its test sources: the launcher session listener with its component …",
              "hash": "5b3153989d82"
            }
          },
          {
            "text": "The plugin-under-test classpath is injected only when the test asks for it, directly or through an `Injected` plugin source.",
            "ref": "plan.md#62-the-workspace-and-nested-builds",
            "excerpt": {
              "ref": "plan.md#62-the-workspace-and-nested-builds",
              "heading": "6.2 The workspace and nested builds",
              "paragraph": "Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`. Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on). Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}` (`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's sources (the module's only ones are in its test sources: the launcher session listener with its component …",
              "hash": "5b3153989d82"
            }
          }
        ],
        "defense": "One part of the harness, ported from KotlinBottools and made generic. The workspace is a directory the harness owns, so a file a Windows daemon still holds never fails a test, and an expected failure comes back as a `Result`. The nested-build runs alone throw, because TestKit's exceptions carry the nested build's whole output and are the test failure itself.",
        "steps": [
          {
            "id": "workspace",
            "what": "Write `ProjectWorkspace` and its component test.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ProjectWorkspace.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#62-the-workspace-and-nested-builds"
          },
          {
            "id": "nested-build",
            "what": "Write `NestedBuild`, with its environment scrub, and its component test.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/NestedBuild.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/NestedBuildComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#62-the-workspace-and-nested-builds"
          }
        ],
        "tests": [
          "component — `ProjectWorkspaceComponentTest`: the directory's name and place, the failure without the projects property, a label that would leave the directory refused, writing, replacing and closing",
          "component — `NestedBuildComponentTest`: the environment scrub, the two constants, and the runner's directory, arguments, TestKit home and environment, with no build started"
        ],
        "risks": [
          "On Windows a daemon still holding a file leaves the workspace behind on close; it is logged and left for `clean`.",
          "`JAVA_TOOL_OPTIONS` and `GRADLE_OPTS` reach the nested daemon unchanged: only the `ORG_GRADLE_PROJECT_` variables are removed.",
          "The runs have no timeout of their own; the calling task's 30-minute timeout bounds them."
        ],
        "source": "plan.md §5, §6.2",
        "link": "plan.md#62-the-workspace-and-nested-builds"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`ProjectWorkspace` was written as a directory the harness owns under the projects directory that `buildframework.testkit.projects` names (the module's `build/testkit/projects`), rather than a JUnit temporary directory; it is named `p-<label>-` and eight characters drawn from `0-9` and `a-z` by the random source `create` takes last, Kotlin's default one unless the test gives its own, and a name already in use is a failure, a `FileAlreadyExistsException`.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`create` and `write` returned a `Result`: a missing projects property failed with an `IllegalStateException` naming it, an I/O error with its `IOException`, and a path the file system refuses with its `InvalidPathException`; a label outside `A-Z`, `a-z`, `0-9` and `-` threw before anything was created.",
            "state": "as-planned"
          },
          {
            "text": "`close` deleted the directory on a best-effort basis, read-only files included, and never threw, logging an incomplete deletion as a warning and leaving it for `clean`; it reads each entry without following a link, so a link inside a workspace is removed and the directory it points at is left with its file, as `ProjectWorkspaceNonFunctionalTest` shows, and an entry Windows refuses to delete for its read-only mark has the mark taken off that entry alone, never off what a link points at, and is deleted at a second try.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`NestedBuild`'s runner used the running Gradle and the TestKit directory `buildframework.testkit.home` names and never called `withGradleVersion`; it calls `withDebug(false)` once it is created, so no runner is in TestKit's debug mode, which forbids an environment, whatever the test JVM's `org.gradle.testkit.debug` says. Its component test checked the runner without starting a build, so the smoke test is the first nested build run.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`NestedBuild` takes the environment a nested build starts from as the last parameter of both constructors, the process environment by default, and `scrubbedEnvironment` removes from it every variable starting with `ORG_GRADLE_PROJECT_`, compared without regard to ASCII case, logging only how many it removed. Seven nested builds show it: a project property planted in the test JVM's environment reaches no build started through `build`, `run` or the constructor that takes a published source, a variable without the prefix does, and the planted property is read again when its variable is passed back, over the workspace's own `gradle.properties`.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`build` and `buildAndFail` logged and rethrew TestKit's `UnexpectedBuildFailure` and `UnexpectedBuildSuccess`, whose messages carry the nested build's full output; `run` returned the result whatever the outcome.",
            "state": "as-planned"
          },
          {
            "text": "The plugin-under-test classpath was injected only with `injectPluginClasspath = true`, or through the constructor that takes a `PluginSource`, which injects it for `Injected` alone.",
            "state": "as-planned"
          }
        ],
        "files": [
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ProjectWorkspace.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/NestedBuild.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/NestedBuildComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/NestedBuildDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/NestedBuildNonFunctionalTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ProjectWorkspaceNonFunctionalTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/HarnessLogs.kt"
        ],
        "summary": null,
        "changes": [
          {
            "what": "`ProjectWorkspace.create` names a workspace with eight characters drawn at random and creates its directory so that a name in use fails, where it was first named with a base-36 suffix; `NestedBuild` takes the environment a nested build starts from as a parameter and scrubs that map, where it read the process environment itself. `NestedBuildComponentTest` gives each `NestedBuild` an environment of its own and gains three runner cases, `ProjectWorkspaceComponentTest` a case of the projects directory running through a regular file, and the scrub a nonfunctional test.",
            "why": "Quality Review 1 asked for each of the module's tests to be in the set whose definition it meets and for tests of the harness's security controls, and the plan was re-passed with a last stage that builds them: two workspaces must never share a directory, and the scrub must be testable on a given environment and shown, from a nested build, to keep a planted project property out.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#62-the-workspace-and-nested-builds"
          },
          {
            "what": "`ProjectWorkspace.create` takes the random source of a workspace's name, last; closing a workspace deletes it without following a link inside it; and every runner `NestedBuild` makes calls `withDebug(false)`. `ProjectWorkspaceComponentTest` makes every workspace from a seeded source with eight new cases, `ProjectWorkspaceNonFunctionalTest` is new, `NestedBuildComponentTest` gains a case on what the scrub logs, `NestedBuildDeterministicTest`'s KDoc names what the scrub removes and keeps, and `NestedBuildNonFunctionalTest` is rewritten over seven nested builds.",
            "why": "Quality Review 2 found that no test could reach the failure on a workspace name already in use, and documented behaviours with no assertion; the plan's second re-pass gave the workspace its random source as a parameter, made the deletion follow no link and kept every runner out of debug mode, whatever the test JVM's properties say, with a last stage that builds them.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#62-the-workspace-and-nested-builds"
          },
          {
            "what": "Closing a workspace deletes an entry Windows refuses for its read-only mark: when `Files.delete` fails with an `AccessDeniedException`, `deleteEntry` takes the mark off that entry, without following a link, and tries once more. `ProjectWorkspaceComponentTest` gains a case closing a workspace that holds a read-only file in a sub-directory, which leaves nothing and logs nothing.",
            "why": "Quality Review 3 found that closing a workspace left a read-only file on Windows, with the directories above it. The plan was corrected for the review's six findings and the fixes were made as it now says, with no deviation from it.",
            "when": "The Correction of Quality Review 3, on the spot",
            "link": "plan.md#62-the-workspace-and-nested-builds"
          }
        ]
      }
    },
    {
      "id": "sample-project-plugin-source",
      "group": "Code",
      "name": "Sample projects and the plugin source",
      "system": "test-harness",
      "where": "test-harness/src/main/kotlin/",
      "gap": {
        "kind": "missing",
        "summary": "No sample build can be described here, and none can be given the framework's plugins the way a library gets them. TestKit's injected classpath puts every plugin in one build-wide classloader scope, so the root `apply false` rule, a library's own Kotlin plugin version, the catalog import and resolution from Central alone can be tested only against published artifacts.",
        "evidence": [
          "#1's `research/plugin-testing-harness.md:37` — F1: injected plugins live in one class-loader scope for the whole build",
          "#1's `research/README.md:856-861` — the four behaviours only published artifacts can test",
          "#1's `architecture.md:512-513` — the plugin source, a closed choice of two, decides the sample's generated settings",
          "`research/published-plugin-settings.md:43` — a marker's group is the plugin id, not the implementation's group, so a repository filter has to cover both",
          "`research/published-plugin-settings.md:73` — declaring any plugin repository removes the Gradle Plugin Portal default"
        ],
        "source": "../research/README.md, Testing the plugins",
        "link": "../research/README.md#testing-the-plugins"
      },
      "options": [
        {
          "id": "two-sources",
          "name": "A closed choice of two plugin sources",
          "summary": "An immutable sample-project description whose factories take the plugin source: a module's injected classpath, or a file repository at a version; the source decides the runner's injection and the generated settings.",
          "verdict": "accepted",
          "why": "Per-plugin behaviour runs on the injected classpath with no publish before it, and everything about being a consumer runs against the published file repository.",
          "source": "../architecture.md §6.8, §7.3",
          "link": "../architecture.md#73-where-each-plugin-gets-tested"
        },
        {
          "id": "injected-only",
          "name": "The injected classpath alone",
          "summary": "Every nested build takes the plugins from the module's injected classpath.",
          "verdict": "declined",
          "why": "The multi-module classloader rule, the catalog and the plugin markers cannot be reached through it.",
          "source": "../research/plugin-testing-harness.md §6",
          "link": "../research/plugin-testing-harness.md#6-recommendation-for-this-repo"
        },
        {
          "id": "published-only",
          "name": "The published file repository alone",
          "summary": "Every nested build resolves the plugins and their markers from a file repository the build publishes to first.",
          "verdict": "declined",
          "why": "Every plugin edit would pay a publish of three modules with their Dokka jars before the first assertion, and most per-plugin cases do not need it.",
          "source": "../research/plugin-testing-harness.md §6",
          "link": "../research/plugin-testing-harness.md#6-recommendation-for-this-repo"
        },
        {
          "id": "included-copy",
          "name": "An included copy of the plugin modules",
          "summary": "The sample build includes a copy of the plugin sources as a build, KotlinBottools' end-to-end route.",
          "verdict": "declined",
          "why": "It replaces the published artifacts with project coordinates and skips the markers.",
          "source": "../research/plugin-testing-harness.md §6",
          "link": "../research/plugin-testing-harness.md#6-recommendation-for-this-repo"
        },
        {
          "id": "block-per-repository",
          "name": "One `exclusiveContent` block per file repository",
          "summary": "Each file repository gets a block and a filter of its own.",
          "verdict": "declined",
          "why": "Two blocks over one group exclude each other, and the group then resolves from nowhere.",
          "source": "research/published-plugin-settings.md §3, §6",
          "link": "research/README.md#the-published-plugin-sources-settings"
        },
        {
          "id": "group-regex",
          "name": "A regex filter over the groups",
          "summary": "The filter matches the organization's groups and the marker groups by regular expression, as the parent's research proposed.",
          "verdict": "declined",
          "why": "A regex must match the whole group, so one that names the group alone misses the markers; `includeGroupAndSubgroups` covers them with no pattern to escape.",
          "source": "research/published-plugin-settings.md §5",
          "link": "research/README.md#the-published-plugin-sources-settings"
        },
        {
          "id": "repository-order",
          "name": "Repository order alone",
          "summary": "The file repository is declared before Maven Central, with no filter.",
          "verdict": "declined",
          "why": "A missing marker falls through to Maven Central, and a test can pass for the wrong reason.",
          "source": "research/published-plugin-settings.md §6",
          "link": "research/README.md#the-published-plugin-sources-settings"
        },
        {
          "id": "content-filters",
          "name": "`content { }` filters on each repository",
          "summary": "Each repository carries its own include, with an exclusion on Maven Central.",
          "verdict": "declined",
          "why": "They write `exclusiveContent`'s meaning by hand, and have to be repeated on every repository added later.",
          "source": "research/published-plugin-settings.md §6",
          "link": "research/README.md#the-published-plugin-sources-settings"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A `SampleProject` is an immutable value mapping file paths to text, and only `ProjectWorkspace.write` touches the disk.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          },
          {
            "text": "`PluginSource` is a sealed interface with two cases: `Injected`, the module's own classpath, and `Published`, file repositories at a version.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          },
          {
            "text": "The plugin source decides the repositories of the generated settings and how a build script requests a plugin.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          },
          {
            "text": "`Published` renders one `exclusiveContent` block over all its file repositories, filtered with `includeGroupAndSubgroups` on their groups, followed by Maven Central.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          },
          {
            "text": "The same repositories serve `pluginManagement` and `dependencyResolutionManagement`.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          },
          {
            "text": "No generated settings file declares the Gradle Plugin Portal.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          },
          {
            "text": "Every generated settings file fails the build on a repository declared in a project.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          },
          {
            "text": "The harness holds no expected plugin id, version or group: each comes from the test that calls it.",
            "ref": "plan.md#63-sample-projects-and-the-plugin-source",
            "excerpt": {
              "ref": "plan.md#63-sample-projects-and-the-plugin-source",
              "heading": "6.3 Sample projects and the plugin source",
              "paragraph": "`KotlinText.kt`: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`, with `\\`, `\"` and `$` escaped (`\\\\`, `\\\"`, `\\$`) and line breaks and tabs written as `\\n`, `\\r`, `\\t`. Pure; total.",
              "hash": "216071091296"
            }
          }
        ],
        "defense": "The central part of the harness. A sample is an immutable value rendered with no I/O, and the plugin source, a closed choice of two, decides both whether a nested build gets the injected classpath and which repositories its settings declare. One `exclusiveContent` block with a subgroup filter is the rendering this unit's research found to cover the marker groups while keeping the Plugin Portal out.",
        "steps": [
          {
            "id": "file-repository",
            "what": "Write the Kotlin string quoting and `FileRepository`.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/KotlinText.kt",
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/FileRepository.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#63-sample-projects-and-the-plugin-source"
          },
          {
            "id": "plugin-source",
            "what": "Write `PluginSource` and its component test.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PluginSourceComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#63-sample-projects-and-the-plugin-source"
          },
          {
            "id": "sample-project",
            "what": "Write `SampleProject` and its component test; `withResolutionReport` follows with the readers.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/SampleProjectComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#63-sample-projects-and-the-plugin-source"
          }
        ],
        "tests": [
          "component — `PluginSourceComponentTest`: each source's injection flag, repository statements and plugin request, one `exclusiveContent` block over every repository, no Plugin Portal, and every malformed value refused",
          "component — `SampleProjectComponentTest`: every file operation, the generated settings for both sources with `FAIL_ON_PROJECT_REPOS` once, escaping, the factories and the default `gradle.properties`"
        ],
        "risks": [
          "The text Gradle prints for an unresolved plugin is read from its source, not observed; the smoke test is its first observation.",
          "A `Published` sample's build script must declare no `buildscript { repositories }`, which Gradle rejects beside `exclusiveContent`; the factories declare none.",
          "A third plugin source is a deliberate edit of the harness, which every `when` over the sealed interface makes visible."
        ],
        "source": "plan.md §5, §6.3",
        "link": "plan.md#63-sample-projects-and-the-plugin-source"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "`SampleProject.kt` arrived in part with the module stage: the class with `files`, `withFile` and `EMPTY`; the samples stage added the rest of §6.3.",
            "why": "`ProjectWorkspace.write` takes a `SampleProject`, so the module stage's workspace and its component test could not compile without the type. The finished file is the plan's; only the stage a part of it arrives in differs.",
            "when": "The module stage"
          },
          {
            "what": "One containment check, which `withFile` and `under` call first, refuses a sample's path or directory that is blank, absolute, holds a backslash or a `..` segment, and `under` a directory ending with a slash; `multiProject` checks each module's name. The tests of `PluginSource` and `SampleProject`, which are pure, are in the deterministic set, with new cases of the Kotlin quoting, a repository's statement and the settings' indentation, and the containment has a nonfunctional test.",
            "why": "Quality Review 1 asked for each of the module's tests to be in the set whose definition it meets and for tests of the harness's security controls, and the plan was re-passed with a last stage that builds them: two functions of the sample project lacked the path check, and the pure cases belong in the deterministic set.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#63-sample-projects-and-the-plugin-source"
          },
          {
            "what": "A `FileRepository` holds its URL: its primary constructor takes the URL, a secondary one takes a directory and renders its file URI once, when it is made, and its statement writes the URL as given. `SampleProject` refuses a path segment Windows keeps for a device and a module name that ends with a dot, and checks each module's name as a path too. The deterministic tests of the file repository, the plugin source and the sample take literal URIs with their expected texts written out, `FileRepositoryComponentTest` is new, and `PluginSourceNonFunctionalTest` and two cases of `SampleProjectNonFunctionalTest` show the repository controls in nested builds.",
            "why": "Quality Review 2 found three deterministic classes rendering a file repository through a look at the file system, and parts of the generated settings text that no nested build read; the plan's second re-pass made the repository hold its URL and refused the two names Windows and Gradle cannot take, with a last stage that builds them.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#63-sample-projects-and-the-plugin-source"
          },
          {
            "what": "`multiProject` refuses the module name `buildSrc` in any case (`BUILD_LOGIC_DIRECTORY`). `SampleProjectDeterministicTest` (42) refuses six more module names, `buildSrc` and `BuildSrc` among them, accepts four more, `buildSrc2` among them, and has a case of the Gradle properties a multi-project sample is given.",
            "why": "Quality Review 3 found that a multi-project sample took `buildSrc` as a module's name, which Gradle refuses as a project's name or, on a file system that ignores case, builds as the build logic, and that no test gave a multi-project sample Gradle properties of its own. The plan was corrected for the review's six findings and the fixes were made as it now says, with no deviation from it.",
            "when": "The Correction of Quality Review 3, on the spot",
            "link": "plan.md#63-sample-projects-and-the-plugin-source"
          }
        ],
        "files": [
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/KotlinText.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/FileRepository.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinTextDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/FileRepositoryDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/SampleProjectDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/SampleProjectNonFunctionalTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/FileRepositoryComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PluginSourceNonFunctionalTest.kt"
        ],
        "link": "final-implementation.md#deviations",
        "statements": [
          {
            "text": "`SampleProject` was written as an immutable map of relative paths to text: every function returned a new sample, and only `ProjectWorkspace.write` touched the disk. It holds no path that leaves the build: `withFile` and `under` refuse a blank path, a backslash, an absolute path, a `..` segment and a segment Windows keeps for a device, `under` also a directory ending with a slash, and `multiProject` a module name that is not a letter or digit followed by letters, digits, `.`, `_` or `-`, or that ends with a dot, or that is `buildSrc` in any case, the directory Gradle keeps for a build's own build logic, each name also checked as a path.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`PluginSource` was written as a sealed interface with `Injected` and `Published`, the latter taking its file repositories and one version and refusing none, two of one name or a blank version.",
            "state": "as-planned"
          },
          {
            "text": "The source rendered the settings' repositories and each plugin request: `Injected` by id alone with the classpath injected, `Published` by id at its version with nothing injected.",
            "state": "as-planned"
          },
          {
            "text": "`Published` rendered one `exclusiveContent` block over all its file repositories, filtered with `includeGroupAndSubgroups` on the union of their groups, then `mavenCentral()`. Each `FileRepository` holds its URL, given or taken once from a directory when it is made, and its statement writes that URL as given; in nested builds neither a plugin nor a library of a group the file repository lists resolves from Maven Central.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`settings` wrote the source's repositories into both `pluginManagement` and `dependencyResolutionManagement`.",
            "state": "as-planned"
          },
          {
            "text": "No generated settings declared the Gradle Plugin Portal: `Injected` rendered Maven Central alone, and `Published` its file repositories and Maven Central.",
            "state": "as-planned"
          },
          {
            "text": "Every settings text set `RepositoriesMode.FAIL_ON_PROJECT_REPOS`, and in nested builds a repository a build script declares, or a plugin adds when a project applies it, failed the build under the settings of either source.",
            "state": "as-planned"
          },
          {
            "text": "The factories, `settings` and both sources held no plugin id, version or task name: each came from the calling test.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "nested-jdk",
      "group": "Code",
      "name": "The nested build's JDK 21",
      "system": "test-harness",
      "where": "test-harness/src/main/kotlin/",
      "gap": {
        "kind": "risk",
        "summary": "A nested build cannot be told which JDK to run on, and it must still find the JDK 21 toolchain. TestKit gives no control over the nested build's JDK, the repository never downloads a toolchain, and KotlinBottools' generated settings find one through a resolver plugin served by the Plugin Portal.",
        "evidence": [
          "#1's `research/plugin-testing-harness.md:92` — F8: TestKit does not expose selecting a JDK for the executed build",
          "`gradle.properties:22` — `org.gradle.java.installations.auto-download=false`",
          "#1's `research/plugin-testing-harness.md:129` — a resolver from the Portal in the generated settings hides a dependency only the Portal serves",
          "`research/nested-build-jdk.md:56` — TestKit never sets the nested daemon's Java home",
          "`research/nested-build-jdk.md:98` — the TestKit home has no `jdks/`, so the JDK 21 the outer build found is not visible to a nested build"
        ],
        "source": "../research/plugin-testing-harness.md F8",
        "link": "../research/plugin-testing-harness.md#f8-testkits-environment-limits-that-shape-the-harness-documented"
      },
      "options": [
        {
          "id": "test-jvm",
          "name": "The test JVM, found as the current JVM",
          "summary": "The harness writes nothing about the JDK into a sample. The nested daemon runs on the test JVM, the JDK 21 toolchain's launcher, which the sample and its included copy of `build-logic` both find as the current JVM.",
          "verdict": "accepted",
          "why": "It needs no setting, no plugin and no download, and serves the sample and its included build alike.",
          "source": "research/nested-build-jdk.md §6",
          "link": "research/nested-build-jdk.md#6-recommendation-for-this-repo"
        },
        {
          "id": "installation-path",
          "name": "The JDK's location from the build's launcher",
          "summary": "The generated `gradle.properties` names the JDK 21 location as `org.gradle.java.installations.paths`, read from the build JVM's resolved launcher.",
          "verdict": "declined",
          "why": "This unit's research found the property redundant for a sample's root build, which already finds the current JVM, and a sample's `gradle.properties` does not reach the included copy of `build-logic`.",
          "source": "../research/plugin-testing-harness.md §6; research/README.md, The nested build's JDK 21",
          "link": "../research/plugin-testing-harness.md#6-recommendation-for-this-repo"
        },
        {
          "id": "java-home",
          "name": "`org.gradle.java.home` in the sample's `gradle.properties`",
          "summary": "The generated properties pin the nested daemon's JVM.",
          "verdict": "declined",
          "why": "Gradle honours it, but it only restates the JVM the daemon already runs on.",
          "source": "research/nested-build-jdk.md §6",
          "link": "research/README.md#the-nested-builds-jdk-21"
        },
        {
          "id": "testkit-home-properties",
          "name": "A `gradle.properties` in the TestKit home",
          "summary": "One file in the shared TestKit home turns off toolchain detection and downloads for every nested build.",
          "verdict": "declined",
          "why": "While the current JVM ranks first and nothing can be downloaded it adds nothing, at the cost of a file every nested-build task shares; it stays the remedy if a nested build is ever seen to pick another JDK 21.",
          "source": "research/nested-build-jdk.md §6",
          "link": "research/README.md#the-nested-builds-jdk-21"
        },
        {
          "id": "portal-resolver",
          "name": "A toolchain resolver plugin from the Plugin Portal",
          "summary": "The generated settings apply the foojay resolver plugin, as KotlinBottools' do.",
          "verdict": "declined",
          "why": "In a sample that resolves from a file repository and Central alone, a Portal plugin would hide a dependency only the Portal serves.",
          "source": "../research/plugin-testing-harness.md §5",
          "link": "../research/plugin-testing-harness.md#5-pitfalls--regrets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A nested build runs on the test JVM, which Gradle starts from `test-harness`'s JDK 21 toolchain.",
            "ref": "plan.md#64-the-nested-builds-jdk",
            "excerpt": {
              "ref": "plan.md#64-the-nested-builds-jdk",
              "heading": "6.4 The nested build's JDK",
              "paragraph": "The harness writes nothing about the JDK into any generated file, reads no JDK system property, and the outer build passes none (`configureNestedBuildTests` adds none). The nested daemon runs on the test JVM, which is the toolchain launcher of `test-harness`'s `jvmToolchain(21)`; inside the nested build that JVM is the current JVM, which Gradle ranks above every other installation, for the sample and for an included copy of `build-logic` alike. Why not the alternatives: a path in the sample's `gradle.properties` would be redundant for the root build and would not reach the included copy; …",
              "hash": "f942c984669f"
            }
          },
          {
            "text": "Inside the nested build that JVM is the current JVM, which Gradle ranks first for the sample and for its included copy of `build-logic` alike.",
            "ref": "plan.md#64-the-nested-builds-jdk",
            "excerpt": {
              "ref": "plan.md#64-the-nested-builds-jdk",
              "heading": "6.4 The nested build's JDK",
              "paragraph": "The harness writes nothing about the JDK into any generated file, reads no JDK system property, and the outer build passes none (`configureNestedBuildTests` adds none). The nested daemon runs on the test JVM, which is the toolchain launcher of `test-harness`'s `jvmToolchain(21)`; inside the nested build that JVM is the current JVM, which Gradle ranks above every other installation, for the sample and for an included copy of `build-logic` alike. Why not the alternatives: a path in the sample's `gradle.properties` would be redundant for the root build and would not reach the included copy; …",
              "hash": "f942c984669f"
            }
          },
          {
            "text": "No JDK location is written into a sample, since a path in its `gradle.properties` would not reach an included build and the daemon already runs on the JDK 21.",
            "ref": "plan.md#64-the-nested-builds-jdk",
            "excerpt": {
              "ref": "plan.md#64-the-nested-builds-jdk",
              "heading": "6.4 The nested build's JDK",
              "paragraph": "The harness writes nothing about the JDK into any generated file, reads no JDK system property, and the outer build passes none (`configureNestedBuildTests` adds none). The nested daemon runs on the test JVM, which is the toolchain launcher of `test-harness`'s `jvmToolchain(21)`; inside the nested build that JVM is the current JVM, which Gradle ranks above every other installation, for the sample and for an included copy of `build-logic` alike. Why not the alternatives: a path in the sample's `gradle.properties` would be redundant for the root build and would not reach the included copy; …",
              "hash": "f942c984669f"
            }
          },
          {
            "text": "No toolchain resolver plugin is applied.",
            "ref": "plan.md#64-the-nested-builds-jdk",
            "excerpt": {
              "ref": "plan.md#64-the-nested-builds-jdk",
              "heading": "6.4 The nested build's JDK",
              "paragraph": "The harness writes nothing about the JDK into any generated file, reads no JDK system property, and the outer build passes none (`configureNestedBuildTests` adds none). The nested daemon runs on the test JVM, which is the toolchain launcher of `test-harness`'s `jvmToolchain(21)`; inside the nested build that JVM is the current JVM, which Gradle ranks above every other installation, for the sample and for an included copy of `build-logic` alike. Why not the alternatives: a path in the sample's `gradle.properties` would be redundant for the root build and would not reach the included copy; …",
              "hash": "f942c984669f"
            }
          },
          {
            "text": "The smoke test reads from the nested build's own output that its JDK 21 toolchain is the JVM it runs on.",
            "ref": "plan.md#68-the-smoke-test",
            "excerpt": {
              "ref": "plan.md#68-the-smoke-test",
              "heading": "6.8 The smoke test",
              "paragraph": "Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is `@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory `empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the other four …",
              "hash": "e1c379ea15fb"
            }
          }
        ],
        "defense": "One decision of the harness, settled by this unit's research. TestKit starts the nested daemon on the test JVM, which Gradle starts from the JDK 21 toolchain, and inside the nested build that JVM is the current JVM, which Gradle ranks first. Nothing written into a sample would do better, and a path written there would not reach the included copy of `build-logic`.",
        "steps": [
          {
            "id": "jdk-proof",
            "what": "Show the reliance in the smoke test: a sample task prints the JDK 21 launcher's language version, whether it is the current JVM, and its path.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt"
            ],
            "check": "`./gradlew :test-harness:integrationTest`",
            "link": "plan.md#68-the-smoke-test"
          }
        ],
        "tests": [
          "integration — `NestedBuildSmokeIntegrationTest`: the JDK 21 toolchain is the JVM the nested build runs on, read from the nested build's own output"
        ],
        "risks": [
          "A nested-build test started from an IDE on a JDK other than 21 fails with Gradle's \"no matching toolchains\" message.",
          "A CI runner must run the build on a JDK 21, since GitHub's hosted images set `JAVA_HOME` to a JDK 17.",
          "`isCurrentJvm` is incubating; if it misreports, the test asserts the language version and the path only."
        ],
        "source": "plan.md §6.4, §6.8",
        "link": "plan.md#64-the-nested-builds-jdk"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The nested build ran on the test JVM: the JDK 21 launcher's path the producer printed is the test JVM's `java.home`.",
            "state": "as-planned"
          },
          {
            "text": "Inside the nested build `isCurrentJvm` printed `true` for the JDK 21 launcher; the included copy of `build-logic` is first exercised by the convention samples.",
            "state": "as-planned"
          },
          {
            "text": "No JDK location was written into a sample: the default `gradle.properties` holds nothing about the JDK.",
            "state": "as-planned"
          },
          {
            "text": "No toolchain resolver plugin was applied, neither in the samples' generated settings nor in the build.",
            "state": "as-planned"
          },
          {
            "text": "The sample's `printToolchain` task, with its nested `JavaLauncher` input, printed the language version, `isCurrentJvm` and the path from the nested build's own output, under the configuration cache the samples turn on.",
            "state": "as-planned"
          }
        ],
        "files": [
          "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt"
        ]
      }
    },
    {
      "id": "report-readers",
      "group": "Code",
      "name": "The report readers",
      "system": "test-harness",
      "where": "test-harness/src/main/kotlin/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing here reads what a nested build produced. The readers of test reports, module metadata, jar classes, POMs and resolution reports are near-copies in KotlinBottools' and WebTools' build logic tests, with each library's property prefix.",
        "evidence": [
          "#1's `architecture.md:508-511` — KotlinBottools' `TestReports`, `ModuleMetadata`, `JarClasses` and WebTools' `PomFile`, `ResolutionReport`, made generic",
          "#1's `research/plugin-testing-harness.md` §4 — the two harnesses are near-copies, with different system-property prefixes",
          "`research/harness-classpath.md:68` — the ported `ModuleMetadata` reads JSON with Groovy's `JsonSlurper`, tied to the Groovy that Gradle 9.7.1 embeds"
        ],
        "source": "../research/plugin-testing-harness.md §4",
        "link": "../research/plugin-testing-harness.md#4-how-comparable-projects-do-it"
      },
      "options": [
        {
          "id": "port-all-now",
          "name": "Port every reader in this unit, made generic",
          "summary": "KotlinBottools' and WebTools' readers come over together, with the property prefix changed.",
          "verdict": "accepted",
          "why": "The design's decomposition puts them in this unit, so every later unit whose tests start a nested build takes them from here.",
          "source": "../architecture.md §11, ../consequences.md §6",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "port-with-cases",
          "name": "Port WebTools' readers with the cases that use them",
          "summary": "`PomFile`, `ResolutionReport` and the throwaway key arrive when the signed-publication and resolution cases do.",
          "verdict": "declined",
          "why": "The research's recommendation, which the design's decomposition replaced: the harness lands whole, before the units whose tests take it.",
          "source": "../research/plugin-testing-harness.md §6",
          "link": "../research/plugin-testing-harness.md#6-recommendation-for-this-repo"
        },
        {
          "id": "json-slurper",
          "name": "Groovy's `JsonSlurper`, as ported",
          "summary": "`ModuleMetadata` keeps reading JSON through the Groovy inside `gradleTestKit()`.",
          "verdict": "declined",
          "why": "It still compiles and runs, but it is untyped and ties the harness to Gradle keeping Groovy in that notation.",
          "source": "research/harness-classpath.md §6",
          "link": "research/README.md#the-modules-classpath"
        },
        {
          "id": "jackson-tree",
          "name": "Jackson's tree model",
          "summary": "`ModuleMetadata` reads JSON with Jackson.",
          "verdict": "declined",
          "why": "A second JSON library for one reader.",
          "source": "research/harness-classpath.md §6",
          "link": "research/README.md#the-modules-classpath"
        },
        {
          "id": "hand-written-json",
          "name": "A hand-written JSON reader",
          "summary": "The harness parses `.module` files itself.",
          "verdict": "declined",
          "why": "Code to keep for a format a library already reads.",
          "source": "research/harness-classpath.md §6",
          "link": "research/README.md#the-modules-classpath"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`TestReports`, `ModuleMetadata` and `JarClasses` are ported from KotlinBottools, and `PomFile` and `ResolutionReport` from WebTools.",
            "ref": "plan.md#65-the-report-readers",
            "excerpt": {
              "ref": "plan.md#65-the-report-readers",
              "heading": "6.5 The report readers",
              "paragraph": "Same package and directory as 6.2. Each public declaration has KDoc with `@param`, `@return` and `@throws`.",
              "hash": "b7485cee6d12"
            }
          },
          {
            "text": "Each reader returns a `Result`, with a missing, unreadable or malformed file as its failure.",
            "ref": "plan.md#65-the-report-readers",
            "excerpt": {
              "ref": "plan.md#65-the-report-readers",
              "heading": "6.5 The report readers",
              "paragraph": "Same package and directory as 6.2. Each public declaration has KDoc with `@param`, `@return` and `@throws`.",
              "hash": "b7485cee6d12"
            }
          },
          {
            "text": "`ModuleMetadata` parses `.module` files with kotlinx-serialization-json's tree API, not Groovy's `JsonSlurper`.",
            "ref": "plan.md#65-the-report-readers",
            "excerpt": {
              "ref": "plan.md#65-the-report-readers",
              "heading": "6.5 The report readers",
              "paragraph": "Same package and directory as 6.2. Each public declaration has KDoc with `@param`, `@return` and `@throws`.",
              "hash": "b7485cee6d12"
            }
          },
          {
            "text": "The XML readers reject a document that declares a DOCTYPE.",
            "ref": "plan.md#65-the-report-readers",
            "excerpt": {
              "ref": "plan.md#65-the-report-readers",
              "heading": "6.5 The report readers",
              "paragraph": "Same package and directory as 6.2. Each public declaration has KDoc with `@param`, `@return` and `@throws`.",
              "hash": "b7485cee6d12"
            }
          },
          {
            "text": "A `PomFile` dependency carries its version.",
            "ref": "plan.md#65-the-report-readers",
            "excerpt": {
              "ref": "plan.md#65-the-report-readers",
              "heading": "6.5 The report readers",
              "paragraph": "Same package and directory as 6.2. Each public declaration has KDoc with `@param`, `@return` and `@throws`.",
              "hash": "b7485cee6d12"
            }
          },
          {
            "text": "The resolution-report script is a resource of the harness, added to a sample by `SampleProject.withResolutionReport`.",
            "ref": "plan.md#65-the-report-readers",
            "excerpt": {
              "ref": "plan.md#65-the-report-readers",
              "heading": "6.5 The report readers",
              "paragraph": "Same package and directory as 6.2. Each public declaration has KDoc with `@param`, `@return` and `@throws`.",
              "hash": "b7485cee6d12"
            }
          }
        ],
        "defense": "Five readers, ported and made generic. Each returns a `Result`, since a missing or malformed report is an operational failure the test unwraps. `ModuleMetadata` reads JSON with kotlinx-serialization's tree, so the harness does not depend on Gradle keeping Groovy inside `gradleTestKit()`, and the XML readers refuse a DOCTYPE.",
        "steps": [
          {
            "id": "xml-readers",
            "what": "Write `TestReports` and `PomFile` on the JDK's XML parser with DOCTYPE declarations refused, each with its component test.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/TestReports.kt",
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PomFile.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/TestReportsComponentTest.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PomFileComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#65-the-report-readers"
          },
          {
            "id": "module-metadata",
            "what": "Write `ModuleMetadata` on kotlinx-serialization's JSON tree, keeping its public types, and its component test.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ModuleMetadata.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#65-the-report-readers"
          },
          {
            "id": "jar-classes",
            "what": "Write `JarClasses`, which reads each class entry's major version from its header, and its component test.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/JarClasses.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#65-the-report-readers"
          },
          {
            "id": "resolution-report",
            "what": "Write `ResolutionReport`, its report script as a resource, and `SampleProject.withResolutionReport`, with their component tests.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ResolutionReport.kt",
              "test-harness/src/main/resources/com/spartanlabs/testing/support/build/resolution-report.gradle.kts",
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ResolutionReportComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#65-the-report-readers"
          }
        ],
        "tests": [
          "component — `TestReportsComponentTest`, `ModuleMetadataComponentTest`, `JarClassesComponentTest`, `PomFileComponentTest` and `ResolutionReportComponentTest`: each reader on files written in the test, and every missing, malformed or refused file a `Result.failure`",
          "component — `SampleProjectComponentTest`: `withResolutionReport` adds the script and appends its statements to the named build script"
        ],
        "risks": [
          "kotlinx-serialization-json 1.13.0 is assumed to compile and run at Kotlin API version 2.4; if it does not, the reader falls back to `JsonSlurper`."
        ],
        "source": "plan.md §6.5",
        "link": "plan.md#65-the-report-readers"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`TestReports`, `ModuleMetadata` and `JarClasses` were written to the public shapes the plan gives KotlinBottools' readers, and `PomFile` and `ResolutionReport` to WebTools', in the harness's package and with no library's property prefix.",
            "state": "as-planned"
          },
          {
            "text": "`TestReports.resultClasses`, `ModuleMetadata.parse`, `JarClasses.majors` and `entries`, `PomFile.parse` and `ResolutionReport.read` each returned a `Result`, a missing, unreadable or malformed file its failure; a test-report directory that is absent or holds no report read as an empty set, and `ModuleMetadata.parse` also failed with an `IllegalArgumentException` naming the entry, the file and the key when a value the module metadata specification makes mandatory was absent or JSON `null`.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`ModuleMetadata.parse` read the file as a tree with kotlinx-serialization-json 1.13.0, keeping the ported public types, each attribute value with its JSON type; it compiled and ran at Kotlin API version 2.4 with no warning.",
            "state": "as-planned",
            "ref": "final-implementation.md#assumptions",
            "excerpt": {
              "ref": "final-implementation.md#assumptions",
              "heading": "Assumptions",
              "paragraph": "What the runs show of each assumption of `plan.md` section 3. Their outcome is in `consequences.md` section 9.",
              "hash": "9eb7611a3d7a"
            }
          },
          {
            "text": "`TestReports` and `PomFile` parsed with the JDK's `DocumentBuilderFactory` with `disallow-doctype-decl` set, so a DOCTYPE is a failure; a POM and a JUnit report whose DOCTYPE declares an entity naming a planted file are refused, and no message along the failure's cause chain holds the file's text.",
            "state": "as-planned"
          },
          {
            "text": "`PomFile.Dependency` gained `version`, `null` when the POM writes none.",
            "state": "as-planned"
          },
          {
            "text": "`resolution-report.gradle.kts` was written as a resource beside the harness's classes and read once by `ResolutionReport.script`; `SampleProject.withResolutionReport` wrote it into a sample and appended `applyStatement`'s two statements to the named build script, failing on a script the sample does not hold, and `applyStatement` refuses an empty list of configurations. In a nested build the report script stores the configuration cache, then reuses it with no problem and the report up to date.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          }
        ],
        "files": [
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/TestReports.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PomFile.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ModuleMetadata.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/JarClasses.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ResolutionReport.kt",
          "test-harness/src/main/resources/com/spartanlabs/testing/support/build/resolution-report.gradle.kts",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/TestReportsComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PomFileComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ResolutionReportComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ResolutionReportDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ModuleMetadataDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PomFileDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PomFileNonFunctionalTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/TestReportsNonFunctionalTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ResolutionReportNonFunctionalTest.kt"
        ],
        "changes": [
          {
            "what": "`ModuleMetadata.parse` fails when a value the module metadata specification makes mandatory is absent or JSON `null`: a variant's name, a capability's group, name and version, a dependency's and a dependency constraint's group and module, and a file's name.",
            "why": "As first built, the reader checked a variant's name alone and read any other absent mandatory value as the text `null`, so a malformed file could parse; the plan was revised so that such a file fails, its message naming the entry, the file and the key. The plugin module sample's tests parse the metadata Gradle writes and pass with the stricter reader.",
            "when": "The corrections stage"
          },
          {
            "what": "`ModuleMetadataComponentTest` gains the case of a field that is not an array and an element that is not an object; the readers' pure cases are in the deterministic set, with new cases of `ModuleMetadata` and `PomFile`, and the refusal of external entities by `PomFile` and `TestReports` has nonfunctional tests.",
            "why": "Quality Review 1 asked for each of the module's tests to be in the set whose definition it meets and for tests of the harness's security controls, and the plan was re-passed with a last stage that builds them.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#67-the-modules-test-sets"
          },
          {
            "what": "`ResolutionReport.applyStatement` refuses an empty list of configurations, and the KDoc of `ModuleMetadata` and of `TestReports` each names one more edge value, an unquoted literal and a test case without a `classname`. The readers' component classes gain a case for each unreached branch, text form and log line, `TestReportsNonFunctionalTest` refuses a report through the workspace's overload too, and `ResolutionReportNonFunctionalTest` shows the report script under the configuration cache in a nested build.",
            "why": "Quality Review 2 found documented behaviours of the readers with no assertion; the plan's second re-pass refused the empty list, which would write a `listOf()` no build script compiles and surface only as a nested build's compilation error, with a last stage that builds the cases.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#65-the-report-readers"
          }
        ],
        "summary": null
      }
    },
    {
      "id": "throwaway-key",
      "group": "Code",
      "name": "The throwaway signing key",
      "system": "test-harness",
      "where": "test-harness/src/main/kotlin/",
      "gap": {
        "kind": "risk",
        "summary": "A test publication at a release version cannot be made without a signing key. At a `-SNAPSHOT` version the publishing plugin signs nothing, but the release commit's tests publish at `1.0.0`, and a test publication is never signed with a real key.",
        "evidence": [
          "#1's `research/plugin-testing-harness.md:121` — release-version publication needs a key",
          "#1's `architecture.md:677-679` — a test publication is never signed with a real key; at a release version the harness supplies a throwaway key",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:30-31` — every publication is signed, a signature required off `-SNAPSHOT`",
          "`research/README.md:38` — WebTools generates its key with BouncyCastle's `bcpg-jdk18on` 1.86",
          "`research/harness-classpath.md:82` — the ported generator calls a `JcaPGPKeyPair` constructor deprecated in 1.86 and 1.87"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-where-each-plugin-gets-tested"
      },
      "options": [
        {
          "id": "harness-key",
          "name": "A throwaway key from the harness",
          "summary": "The harness makes a throwaway key that signs a test publication at a release version, so the tests pass unchanged on the release commit.",
          "verdict": "accepted",
          "why": "The design settles the research's open point on signing in the tests this way.",
          "source": "../architecture.md §7.3, §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "tests-before-release-job",
          "name": "The consumer tests before the release job only",
          "summary": "The end-to-end and nonfunctional sets run on every build before the release job, which only publishes.",
          "verdict": "declined",
          "why": "It leaves the release commit's test run to the last build before the tag.",
          "source": "../research/plugin-testing-harness.md §5",
          "link": "../research/plugin-testing-harness.md#5-pitfalls--regrets"
        },
        {
          "id": "release-key",
          "name": "The release's own key",
          "summary": "The release job supplies the key it signs the release with to the test publication.",
          "verdict": "declined",
          "why": "A test publication is never signed with a real key.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-where-each-plugin-gets-tested"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`ThrowawayPgpKey.generate` returns an ASCII-armoured RSA-2048 OpenPGP secret key ring under the given passphrase.",
            "ref": "plan.md#66-the-throwaway-key",
            "excerpt": {
              "ref": "plan.md#66-the-throwaway-key",
              "heading": "6.6 The throwaway key",
              "paragraph": "`ThrowawayPgpKey.kt` (WebTools'):",
              "hash": "d3f421c5d7a2"
            }
          },
          {
            "text": "`asPropertyValue` turns the key into one `.properties` line, which a sample takes through `withGradleProperty`.",
            "ref": "plan.md#66-the-throwaway-key",
            "excerpt": {
              "ref": "plan.md#66-the-throwaway-key",
              "heading": "6.6 The throwaway key",
              "paragraph": "`ThrowawayPgpKey.kt` (WebTools'):",
              "hash": "d3f421c5d7a2"
            }
          },
          {
            "text": "The key is never logged, never a command-line argument and never committed.",
            "ref": "plan.md#66-the-throwaway-key",
            "excerpt": {
              "ref": "plan.md#66-the-throwaway-key",
              "heading": "6.6 The throwaway key",
              "paragraph": "`ThrowawayPgpKey.kt` (WebTools'):",
              "hash": "d3f421c5d7a2"
            }
          },
          {
            "text": "Its first use, a test publication signed at a release version, is in the acceptance tests.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "No published module and no `Published` run over a framework module's `build/test-repo`: the consumer tests, the publication's wiring into a `PluginSource.Published` and the acceptance assertions stay with the acceptance unit (#12) and the units that own the plugins (#6 to #10). · No first run of `PluginSource.Injected` in a nested build: it needs a module with `java-gradle-plugin`'s plugin-under-test metadata, and the first is `build-base` (#6). This unit tests its rendering, its `injectsClasspath` flag, and that a runner built for it asks TestKit for the plugin classpath. · No `ModuleSource` …",
              "hash": "63c698d0e37e"
            }
          }
        ],
        "defense": "One part of the harness, ported from WebTools. The key is made for one run under a user id at a reserved domain, so it can never name a real address, and it reaches a nested build only through the generated `gradle.properties` inside the workspace. BouncyCastle 1.87's non-deprecated key-pair constructor replaces the port's deprecated one.",
        "steps": [
          {
            "id": "throwaway-key",
            "what": "Write `ThrowawayPgpKey` and its component test.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ThrowawayPgpKey.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ThrowawayPgpKeyComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#66-the-throwaway-key"
          }
        ],
        "tests": [
          "component — `ThrowawayPgpKeyComponentTest`: the armoured key ring opens with its passphrase and no other, is RSA-2048 with the throwaway user id, two keys differ, and the property value keeps the armour"
        ],
        "risks": [
          "`bcpg-jdk18on` 1.87 is assumed to work under the module's compiler settings; if it does not, the generator falls back to 1.86.",
          "A key's `gradle.properties` that a Windows daemon still holds stays under `build/testkit/projects/` until `clean`."
        ],
        "source": "plan.md §6.6",
        "link": "plan.md#66-the-throwaway-key"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`ThrowawayPgpKey.generate` returned, as a `Result`, an ASCII-armoured RSA-2048 secret key ring encrypted with AES-256 under the passphrase and self-certified with SHA-256, under a user id at the reserved `example.invalid` domain, made with BouncyCastle 1.87's non-deprecated `JcaPGPKeyPair` constructor. It takes the key's creation time and its random source, the clock and a new `SecureRandom` by default, dating the key and its self-certification with the first and drawing every random value from the second, so the same time and a source seeded the same way give the same text.",
            "state": "amended",
            "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
            "excerpt": {
              "ref": "final-implementation.md#the-harness-comspartanlabstestingsupportbuild",
              "heading": "The harness, `com.spartanlabs.testing.support.build`",
              "paragraph": "The types have the signatures of `plan.md` sections 6.2 to 6.6. An expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's section 5 has it, with one exception, which is a known gap.",
              "hash": "330fa9039a47"
            }
          },
          {
            "text": "`asPropertyValue` removed every carriage return and wrote each line feed as `\\n`, one `.properties` line that `withGradleProperty` takes.",
            "state": "as-planned"
          },
          {
            "text": "The key is logged nowhere (the log says only that a key was made, and its size), passed as no argument and written only into a sample's `gradle.properties` inside the workspace; with every logger of the harness recording every event, no recorded message or stack trace holds the passphrase or any line of the armour, whether a key is generated, a generation fails or a sample holding the key is written.",
            "state": "as-planned"
          },
          {
            "text": "No test signs a publication with it yet: its first use stays with the acceptance tests.",
            "state": "as-planned"
          }
        ],
        "files": [
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ThrowawayPgpKey.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ThrowawayPgpKeyComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ThrowawayPgpKeyDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ThrowawayPgpKeyNonFunctionalTest.kt"
        ],
        "summary": null,
        "changes": [
          {
            "what": "The property form of the key's text is a deterministic test, and the key kept out of the log has a nonfunctional test.",
            "why": "Quality Review 1 asked for each of the module's tests to be in the set whose definition it meets and for tests of the harness's security controls, and the plan was re-passed with a last stage that builds them.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#67-the-modules-test-sets"
          },
          {
            "what": "`ThrowawayPgpKey.generate` takes `creationTime` and `random`, the clock and a new `SecureRandom` by default. `ThrowawayPgpKeyComponentTest` makes every key from a fixed time and a seeded source, the deterministic class has one case more and the nonfunctional class two: a generation that fails, and a sample written with the key.",
            "why": "Quality Review 2 found the key's component tests reading the wall clock; the plan's second re-pass gave `generate` the two inputs it took from outside the call as parameters, so a test can fix the key it gets.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#66-the-throwaway-key"
          }
        ]
      }
    },
    {
      "id": "build-logic-wording",
      "group": "Code",
      "name": "`build-logic`'s two wording fixes",
      "system": "repository-build",
      "where": "build-logic/build.gradle.kts, build-logic/src/test/kotlin/",
      "gap": {
        "kind": "debt",
        "summary": "Two of `build-logic`'s texts misstate what they cover. `componentTest`'s description leaves out the test JVM's environment check the task also runs, and a Dokka test's name says the footer comes from the root project directory, while the test asserts a fixed text.",
        "evidence": [
          "`build-logic/build.gradle.kts:145` — \"Component - each convention applied by id to an in-memory project.\"",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestEnvironmentComponentTest.kt` — a component class that checks the test JVM's environment, not a convention",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:225-231` — the test named for the theme and the footer asserts the footer's text",
          "#3's `consequences.md:136-145` — both texts are known gaps of the landed build"
        ],
        "source": "../3-repository-build/consequences.md §8",
        "link": "../3-repository-build/consequences.md#8-known-gaps"
      },
      "options": [
        {
          "id": "fix-with-this-change",
          "name": "Reword both with this change",
          "summary": "The description and the test name are corrected in this unit, with no assertion touched.",
          "verdict": "accepted",
          "why": "Both are known gaps of the landed build, and no test or script pins either string.",
          "source": "plan.md §6.11",
          "link": "plan.md#611-build-logics-wording-fixes"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`componentTest`'s description also names the test JVM's environment check.",
            "ref": "plan.md#611-build-logics-wording-fixes",
            "excerpt": {
              "ref": "plan.md#611-build-logics-wording-fixes",
              "heading": "6.11 build-logic's wording fixes",
              "paragraph": "`build-logic/build.gradle.kts:145`, the description of `componentTest`, changes from `\"Component - each convention applied by id to an in-memory project.\"` to `\"Component - each convention applied by id to an in-memory project, and the test JVM's environment.\"` · In `PublicationConventionComponentTest.kt:225` the test name changes from `` `dokka - the theme and the footer come from the root project directory` `` to `` `dokka - the theme comes from the root project directory and the footer is the build's constant` ``. The assertions do not change. The class KDoc already says \"Dokka with the …",
              "hash": "44fa30323fb0"
            }
          },
          {
            "text": "A test of `PublicationConventionComponentTest` is renamed to say the theme comes from the root project directory and the footer is the build's constant.",
            "ref": "plan.md#611-build-logics-wording-fixes",
            "excerpt": {
              "ref": "plan.md#611-build-logics-wording-fixes",
              "heading": "6.11 build-logic's wording fixes",
              "paragraph": "`build-logic/build.gradle.kts:145`, the description of `componentTest`, changes from `\"Component - each convention applied by id to an in-memory project.\"` to `\"Component - each convention applied by id to an in-memory project, and the test JVM's environment.\"` · In `PublicationConventionComponentTest.kt:225` the test name changes from `` `dokka - the theme and the footer come from the root project directory` `` to `` `dokka - the theme comes from the root project directory and the footer is the build's constant` ``. The assertions do not change. The class KDoc already says \"Dokka with the …",
              "hash": "44fa30323fb0"
            }
          },
          {
            "text": "The test's assertions do not change.",
            "ref": "plan.md#611-build-logics-wording-fixes",
            "excerpt": {
              "ref": "plan.md#611-build-logics-wording-fixes",
              "heading": "6.11 build-logic's wording fixes",
              "paragraph": "`build-logic/build.gradle.kts:145`, the description of `componentTest`, changes from `\"Component - each convention applied by id to an in-memory project.\"` to `\"Component - each convention applied by id to an in-memory project, and the test JVM's environment.\"` · In `PublicationConventionComponentTest.kt:225` the test name changes from `` `dokka - the theme and the footer come from the root project directory` `` to `` `dokka - the theme comes from the root project directory and the footer is the build's constant` ``. The assertions do not change. The class KDoc already says \"Dokka with the …",
              "hash": "44fa30323fb0"
            }
          },
          {
            "text": "No convention, helper or generated constant of `build-logic` changes beyond these two texts.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "No published module and no `Published` run over a framework module's `build/test-repo`: the consumer tests, the publication's wiring into a `PluginSource.Published` and the acceptance assertions stay with the acceptance unit (#12) and the units that own the plugins (#6 to #10). · No first run of `PluginSource.Injected` in a nested build: it needs a module with `java-gradle-plugin`'s plugin-under-test metadata, and the first is `build-base` (#6). This unit tests its rendering, its `injectsClasspath` flag, and that a runner built for it asks TestKit for the plugin classpath. · No `ModuleSource` …",
              "hash": "63c698d0e37e"
            }
          }
        ],
        "defense": "A wording fix in `build-logic`, closing two known gaps of the landed build: a task's description and a test's name now say what they cover. No assertion, convention or generated constant changes.",
        "steps": [
          {
            "id": "description",
            "what": "Reword `componentTest`'s description.",
            "files": [
              "build-logic/build.gradle.kts"
            ],
            "check": "`./gradlew :build-logic:componentTest`",
            "link": "plan.md#611-build-logics-wording-fixes"
          },
          {
            "id": "test-name",
            "what": "Rename the Dokka theme test.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
            ],
            "check": "`./gradlew :build-logic:componentTest`",
            "link": "plan.md#611-build-logics-wording-fixes"
          }
        ],
        "tests": [
          "component — `PublicationConventionComponentTest`: the renamed test still passes, and `componentTest` still runs `TestEnvironmentComponentTest`"
        ],
        "risks": [],
        "source": "plan.md §6.11",
        "link": "plan.md#611-build-logics-wording-fixes"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`componentTest`'s description in `build-logic/build.gradle.kts` now reads \"Component - each convention applied by id to an in-memory project, and the test JVM's environment.\"",
            "state": "as-planned"
          },
          {
            "text": "The Dokka theme test of `PublicationConventionComponentTest` was renamed to `dokka - the theme comes from the root project directory and the footer is the build's constant`.",
            "state": "as-planned"
          },
          {
            "text": "Its assertions are unchanged; `./gradlew :build-logic:componentTest` passed, 57 component tests in six classes, the renamed test among them.",
            "state": "as-planned"
          },
          {
            "text": "Nothing under `build-logic/src/main` changed: the two texts are the stage's only edits to `build-logic`.",
            "state": "as-planned"
          }
        ],
        "files": [
          "build-logic/build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt"
        ]
      }
    },
    {
      "id": "component-tests",
      "group": "Tests",
      "name": "The harness's component tests",
      "system": "test-harness",
      "where": "test-harness/src/test/kotlin/",
      "gap": {
        "kind": "missing",
        "summary": "The harness has no tests, and the design gives each of its parts component tests. A test of the harness writes its expected values out and never imports them from production code.",
        "evidence": [
          "#1's `architecture.md:913` — unit 2's scope: the harness's parts and their component tests",
          "#1's `architecture.md:514-515` — a test writes the expected ids, task names and versions out"
        ],
        "source": "../architecture.md §6.8, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "component-set",
          "name": "Component tests for each part",
          "summary": "The workspace, nested-build, sample-project and report readers, the plugin source and the throwaway key each tested in the component set.",
          "verdict": "accepted",
          "why": "The design's scope for the unit.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each part of the harness has its own component test class in `com.spartanlabs.testing.component.build`.",
            "ref": "plan.md#67-the-modules-test-sets",
            "excerpt": {
              "ref": "plan.md#67-the-modules-test-sets",
              "heading": "6.7 The module's test sets",
              "paragraph": "Each test is in the set whose definition in R-12 it meets, and its package mirrors what it tests (R-12): the tests of the harness, `com.spartanlabs.testing.support.build`, sit in `com.spartanlabs.testing.<set>.build`; those of the module's test support `com.spartanlabs.testing.support.harness` (the launcher session listener, the recorder of the harness's log and the helpers that read a published repository) and of its own declared sets in `com.spartanlabs.testing.<set>.harness`; those of `build-logic`'s conventions, of `BuildLogicSource` and of the convention samples in …",
              "hash": "5c8e1d15ae40"
            }
          },
          {
            "text": "The component tests use real temporary directories and start no build.",
            "ref": "plan.md#67-the-modules-test-sets",
            "excerpt": {
              "ref": "plan.md#67-the-modules-test-sets",
              "heading": "6.7 The module's test sets",
              "paragraph": "Each test is in the set whose definition in R-12 it meets, and its package mirrors what it tests (R-12): the tests of the harness, `com.spartanlabs.testing.support.build`, sit in `com.spartanlabs.testing.<set>.build`; those of the module's test support `com.spartanlabs.testing.support.harness` (the launcher session listener, the recorder of the harness's log and the helpers that read a published repository) and of its own declared sets in `com.spartanlabs.testing.<set>.harness`; those of `build-logic`'s conventions, of `BuildLogicSource` and of the convention samples in …",
              "hash": "5c8e1d15ae40"
            }
          },
          {
            "text": "Each test writes its expected values out and imports none from the harness.",
            "ref": "plan.md#67-the-modules-test-sets",
            "excerpt": {
              "ref": "plan.md#67-the-modules-test-sets",
              "heading": "6.7 The module's test sets",
              "paragraph": "Each test is in the set whose definition in R-12 it meets, and its package mirrors what it tests (R-12): the tests of the harness, `com.spartanlabs.testing.support.build`, sit in `com.spartanlabs.testing.<set>.build`; those of the module's test support `com.spartanlabs.testing.support.harness` (the launcher session listener, the recorder of the harness's log and the helpers that read a published repository) and of its own declared sets in `com.spartanlabs.testing.<set>.harness`; those of `build-logic`'s conventions, of `BuildLogicSource` and of the convention samples in …",
              "hash": "5c8e1d15ae40"
            }
          },
          {
            "text": "The two system-property names are pinned by their literals in the component tests, and again from inside a nested build.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "Tests follow R-12 and run on JUnit 5 (R-1162). Each test is in the set whose definition it meets, and the component tests work on the test's own temporary directories and mock nothing (section 6.7). The two property-name constants are pinned twice: by the component tests, with the literals written out, and by the sample's own tests, which read the same literals from inside a nested build. Packages mirror what is tested (R-12); support code is in `support` packages; assertions are `kotlin.test`, the JUnit annotation is imported as `JUnitTest`, and each file's imports are grouped in R-137's …",
              "hash": "d6d444dfa0ea"
            }
          },
          {
            "text": "`./gradlew build` runs them through `test`.",
            "ref": "plan.md#610-running-the-tests-and-what-they-cost",
            "excerpt": {
              "ref": "plan.md#610-running-the-tests-and-what-they-cost",
              "heading": "6.10 Running the tests, and what they cost",
              "paragraph": "`./gradlew build` runs `test-harness`'s gating, component and deterministic sets through `test` (the declared sets that start no nested build) and `build-logic`'s tests through the root `check`. `integrationTest` and `nonfunctionalTest` are not on `check`: run as `./gradlew integrationTest nonfunctionalTest` (or `:test-harness:`-qualified), serialized by the build's single-permit lock, each with the 30-minute timeout. What it costs, measured on one machine with a fast connection (`final-implementation.md`): from an empty TestKit home the smoke test alone took 25 seconds and left 220 MB in the …",
              "hash": "a00fc11dec70"
            }
          }
        ],
        "defense": "Tests only. One component class per part of the harness, in the package that mirrors it, on real temporary directories and with no build started, so the set stays light enough to run on every `./gradlew build`.",
        "steps": [
          {
            "id": "component-classes",
            "what": "Write each part's component test class in the stage that adds the part.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#9-test-plan"
          }
        ],
        "tests": [
          "component — ten classes in `com.spartanlabs.testing.component.build`, one per part: the workspace, the plugin source, the sample project, the nested build, the five readers and the throwaway key"
        ],
        "risks": [
          "Two behaviours are not automated here: `ProjectWorkspace.close()` on a directory a daemon still holds needs a lingering daemon, and `NestedBuild`'s injected classpath needs a module with plugin-under-test metadata."
        ],
        "source": "plan.md §6.7, §9",
        "link": "plan.md#67-the-modules-test-sets"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/NestedBuildComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/TestReportsComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PomFileComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ResolutionReportComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ThrowawayPgpKeyComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinTextDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/FileRepositoryDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/SampleProjectDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/NestedBuildDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ThrowawayPgpKeyDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ResolutionReportDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ModuleMetadataDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PomFileDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/LogbackProviderSessionListenerGatingTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/FileRepositoryComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/PublishedFilesComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/harness/PublishedFilesDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/HarnessLogs.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/HarnessLogsComponentTest.kt"
        ],
        "statements": [
          {
            "text": "Nine of the harness's parts kept or gained a component test class in `com.spartanlabs.testing.component.build`, `FileRepository`'s new; `PluginSource`, `SampleProject` and `kotlinString`, whose tests are pure, have none, their tests in the deterministic set. With `BuildLogicSourceComponentTest` and the test support's `HarnessLogsComponentTest`, `LogbackProviderSessionListenerComponentTest` and `PublishedFilesComponentTest`, the component set holds thirteen classes and 127 tests; the deterministic set holds eleven classes and 91 tests, and the gating set three classes and 16 tests: one check of each part, the set folders against the declared sets, and the listener's state in the running test JVM.",
            "state": "amended",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "292 tests in thirty-nine classes, each in the set whose definition it meets (`plan.md` section 6.7). The number after a class is its tests.",
              "hash": "a1e789bc406d"
            }
          },
          {
            "text": "The component tests that touch files worked on the test's own `@TempDir` directories, a choice the revised plan states with its reason, every workspace made from a seeded random source, and mocked nothing; none started a build, `NestedBuildComponentTest` checking the runner unstarted with an environment of the test's own.",
            "state": "as-planned",
            "ref": "plan.md#67-the-modules-test-sets",
            "excerpt": {
              "ref": "plan.md#67-the-modules-test-sets",
              "heading": "6.7 The module's test sets",
              "paragraph": "Each test is in the set whose definition in R-12 it meets, and its package mirrors what it tests (R-12): the tests of the harness, `com.spartanlabs.testing.support.build`, sit in `com.spartanlabs.testing.<set>.build`; those of the module's test support `com.spartanlabs.testing.support.harness` (the launcher session listener, the recorder of the harness's log and the helpers that read a published repository) and of its own declared sets in `com.spartanlabs.testing.<set>.harness`; those of `build-logic`'s conventions, of `BuildLogicSource` and of the convention samples in …",
              "hash": "5c8e1d15ae40"
            }
          },
          {
            "text": "The tests wrote their expected values out: each property, file, attribute and script name and the default `gradle.properties` is pinned by its literal in a test of its own, the factory tests compare against those pinned values and against `settings`, whose text has tests of its own, and the log cases compare the levels and messages they record through the shared `recordingHarnessLogs`, which `HarnessLogsComponentTest` tests on its own.",
            "state": "as-planned"
          },
          {
            "text": "`ProjectWorkspaceComponentTest` and `NestedBuildComponentTest` pinned `buildframework.testkit.projects` and `buildframework.testkit.home` by their literals; from inside nested builds, the smoke test pins the Gradle user home and the workspace to the directories they name, and sample one's classes of both nested-build sets assert the endings of both.",
            "state": "as-planned"
          },
          {
            "text": "`test` runs the gating, component and deterministic sets, so `./gradlew build` runs them: 234 tests in twenty-seven classes passed, and `gatingTest` and `deterministicTest` each found their set's tests on their own. With the set folders an input of both tasks, an empty set folder added made the gating tests run and fail, and removed, run and pass.",
            "state": "amended",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. Each run is of the code as it stands, some under other comments; the four runs of `gatingTest` by hand are of the same build script and set folders.",
              "hash": "033ea6dfbb0c"
            }
          }
        ],
        "changes": [
          {
            "what": "Each test is in the set whose definition it meets: the pure cases moved to a new deterministic set, 56 of them with 14 new, `PluginSourceComponentTest` and `SampleProjectComponentTest` deleted; a new gating set holds one check of each part, the set folders against the declared sets and the listener's three checks of the running test JVM; and `test` runs the three sets, where it ran the component set alone.",
            "why": "Quality Review 1 asked for each of the module's tests to be in the set whose definition it meets and for tests of the harness's security controls, and the plan was re-passed with a last stage that builds them: a component test is a part in isolation on its own files, and a pure function of a value in and a value out is a deterministic test.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#67-the-modules-test-sets"
          },
          {
            "what": "The test support gains `HarnessLogs.kt`, the recorder of the harness's log that the log cases share, and tests of its own: `PublishedFilesComponentTest`, `PublishedFilesDeterministicTest` and `ConventionSamplesDeterministicTest`, with more cases in `LogbackProviderSessionListenerComponentTest` and `BuildLogicSourceComponentTest`. Every workspace a test creates over a temporary directory takes a seeded random source, `FileRepositoryComponentTest` is new, and each documented branch, text form and log line of the harness has a case: `test` runs 226 tests where it ran 165.",
            "why": "Quality Review 2 found documented behaviours with no assertion, a failure no test could reach, and tests that read the wall clock or the file system; the plan's second re-pass added the seams those tests take and a last stage with a case for each.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#67-the-modules-test-sets"
          },
          {
            "what": "The test support's recorder of the harness's log has a component test of its own, `HarnessLogsComponentTest` (6), and the plan's list of what is not automated names, with the reason for each, the report script missing from the harness and a file repository made from a relative directory: `test` runs 234 tests where it ran 226.",
            "why": "Quality Review 3 found that the recorder the log cases share had no test of its own, and that three documented behaviours had neither a case nor an entry among the checks that are not automated. The plan was corrected for the review's six findings and the fixes were made as it now says, with no deviation from it.",
            "when": "The Correction of Quality Review 3, on the spot",
            "link": "plan.md#not-automated-and-why"
          }
        ]
      }
    },
    {
      "id": "smoke-test",
      "group": "Tests",
      "name": "The nested-build smoke test",
      "system": "test-harness",
      "where": "test-harness/src/test/kotlin/",
      "gap": {
        "kind": "missing",
        "summary": "No nested build has run in this repository. Nothing yet shows one starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves from a file repository, which every later unit's nested-build tests rely on.",
        "evidence": [
          "#1's `architecture.md:913` — a smoke test proves a nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves from a file repository",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:16-20` — the `test` file repository the tests resolve from",
          "`research/published-plugin-settings.md:102` — Gradle has no public way to ask which repository served a component, so the test needs a proof of its own",
          "`research/nested-build-jdk.md:191` — the toolchain report's \"Detected by\" line is unstable when two sources find the same JDK"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "one-smoke-test",
          "name": "One smoke test of a nested build",
          "summary": "A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves from a file repository.",
          "verdict": "accepted",
          "why": "The design's scope for the unit, the first proof that the harness runs here.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "hand-written-layout",
          "name": "A hand-written repository layout",
          "summary": "The test writes the stand-in plugin's published files itself instead of publishing them in a first nested build.",
          "verdict": "declined",
          "why": "It would test only the layout its author believed Gradle writes, not what Gradle writes; the marker POM, the timestamps and the metadata are what is under test.",
          "source": "research/published-plugin-settings.md F7",
          "link": "research/README.md#the-published-plugin-sources-settings"
        },
        {
          "id": "toolchain-report",
          "name": "Gradle's toolchain report as the JDK's proof",
          "summary": "The test asserts on the toolchain report's \"Detected by\" line.",
          "verdict": "declined",
          "why": "The line names any one of the sources that find the same JDK, so it is not stable.",
          "source": "research/nested-build-jdk.md §5",
          "link": "research/nested-build-jdk.md#5-pitfalls-and-regrets"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`NestedBuildSmokeIntegrationTest`, in the integration set, starts its nested builds on Gradle 9.7.1 with the JDK 21 toolchain and downloads no Gradle distribution.",
            "ref": "plan.md#68-the-smoke-test",
            "excerpt": {
              "ref": "plan.md#68-the-smoke-test",
              "heading": "6.8 The smoke test",
              "paragraph": "Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is `@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory `empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the other four …",
              "hash": "e1c379ea15fb"
            }
          },
          {
            "text": "A producer build publishes a stand-in plugin and its marker to a file repository.",
            "ref": "plan.md#68-the-smoke-test",
            "excerpt": {
              "ref": "plan.md#68-the-smoke-test",
              "heading": "6.8 The smoke test",
              "paragraph": "Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is `@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory `empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the other four …",
              "hash": "e1c379ea15fb"
            }
          },
          {
            "text": "A consumer resolves the plugin by its marker through `PluginSource.Published` and applies it, shown by a nonce only the published jar holds.",
            "ref": "plan.md#68-the-smoke-test",
            "excerpt": {
              "ref": "plan.md#68-the-smoke-test",
              "heading": "6.8 The smoke test",
              "paragraph": "Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is `@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory `empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the other four …",
              "hash": "e1c379ea15fb"
            }
          },
          {
            "text": "The same consumer resolves a library dependency from the file repository through `dependencyResolutionManagement`.",
            "ref": "plan.md#68-the-smoke-test",
            "excerpt": {
              "ref": "plan.md#68-the-smoke-test",
              "heading": "6.8 The smoke test",
              "paragraph": "Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is `@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory `empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the other four …",
              "hash": "e1c379ea15fb"
            }
          },
          {
            "text": "A consumer over an empty repository fails without searching the Gradle Plugin Portal.",
            "ref": "plan.md#68-the-smoke-test",
            "excerpt": {
              "ref": "plan.md#68-the-smoke-test",
              "heading": "6.8 The smoke test",
              "paragraph": "Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is `@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory `empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the other four …",
              "hash": "e1c379ea15fb"
            }
          },
          {
            "text": "A consumer whose repository lists another group fails to resolve the plugin.",
            "ref": "plan.md#68-the-smoke-test",
            "excerpt": {
              "ref": "plan.md#68-the-smoke-test",
              "heading": "6.8 The smoke test",
              "paragraph": "Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is `@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory `empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the other four …",
              "hash": "e1c379ea15fb"
            }
          }
        ],
        "defense": "Tests only, and the first nested build in this repository. A producer publishes a stand-in plugin to a file repository, and a consumer resolves it by its marker through the published plugin source. A per-run value that only the published jar holds proves where the plugin came from, since Gradle offers no public way to ask.",
        "steps": [
          {
            "id": "published-files",
            "what": "Write the test helpers that read a published repository's directories and file names.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/PublishedFiles.kt"
            ],
            "check": "`./gradlew :test-harness:integrationTest`",
            "link": "plan.md#68-the-smoke-test"
          },
          {
            "id": "smoke-test",
            "what": "Write `NestedBuildSmokeIntegrationTest`: the producer, the positive consumer and the two failing consumers in one workspace, with eight methods asserting on their runs.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt"
            ],
            "check": "`./gradlew :test-harness:integrationTest` (a cold TestKit home takes minutes and the network)",
            "link": "plan.md#68-the-smoke-test"
          }
        ],
        "tests": [
          "integration — `NestedBuildSmokeIntegrationTest`: Gradle 9.7.1, the JDK 21 toolchain, the published implementation and marker, the plugin resolved by its marker and applied, a library resolved through `dependencyResolutionManagement`, and the two failing consumers, which never reach the Plugin Portal"
        ],
        "risks": [
          "A cold TestKit home downloads what the nested builds need, and needs the network, Maven Central and the Gradle Plugin Portal.",
          "That the sample's `printToolchain` task is configuration-cache safe is read from source, not observed."
        ],
        "source": "plan.md §6.8",
        "link": "plan.md#68-the-smoke-test"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`NestedBuildSmokeIntegrationTest` was written in the integration set; its producer printed Gradle 9.7.1, the JDK 21 toolchain and its Gradle user home, and the runner, which never calls `withGradleVersion`, downloaded no Gradle distribution. Its first eight tests passed on their first run with a cold TestKit home, in 25 seconds. It holds nineteen over eight builds, eleven beyond the first plan's, which the revised plan holds: the Gradle user home and the workspace are under the directories the two TestKit properties name; `NestedBuild.run` returns the result of a failing build and of a passing one; `build` throws TestKit's `UnexpectedBuildFailure` on a failing build and `buildAndFail` its `UnexpectedBuildSuccess` on a passing one; a multi-line value and a generated key written with `withGradleProperty` and `asPropertyValue` are the properties a nested build reads; a multi-project sample builds with every shape of module name it accepts; the consumer's report holds the stand-in's API variant; a published source over two file repositories resolves a plugin; a plugin request takes its version from the settings' `pluginManagement`; and a report applied from a module's build script runs after the jar it resolves.",
            "state": "amended",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "292 tests in thirty-nine classes, each in the set whose definition it meets (`plan.md` section 6.7). The number after a class is its tests.",
              "hash": "a1e789bc406d"
            }
          },
          {
            "text": "A producer build of `java-gradle-plugin` and `maven-publish` published a stand-in plugin and its marker to a file repository in the workspace; the marker's POM, read with `PomFile`, depends on the implementation at `1.0.0-SNAPSHOT`.",
            "state": "as-planned"
          },
          {
            "text": "A consumer resolved the plugin by its marker through `PluginSource.Published`, run through the `NestedBuild` constructor that takes that source, and applied it, which logged a nonce only that run's published jar holds.",
            "state": "as-planned"
          },
          {
            "text": "The same consumer resolved the stand-in library from the file repository through `dependencyResolutionManagement`, read with `withResolutionReport` and `ResolutionReport`.",
            "state": "as-planned"
          },
          {
            "text": "A consumer over an empty repository, whose directory `empty repo$x` and listed group `a$b\"c\\d` need escaping, failed with Gradle's could-not-resolve message naming the plugin's marker and the file repository, `repo$x` among it, and its output never named the Gradle Plugin Portal.",
            "state": "as-planned"
          },
          {
            "text": "A consumer whose repository lists another group failed with the same message, again without the Plugin Portal.",
            "state": "as-planned"
          }
        ],
        "files": [
          "test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/PublishedFiles.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt"
        ],
        "changes": [
          {
            "what": "The smoke test has thirteen cases, five beyond the eight of the plan's sections 6.8 and 9, in a workspace of six builds with a property sample and a two-module sample; the producer's `PrintToolchain` task takes one more input and prints its Gradle user home.",
            "why": "The five run parts of the harness that no other test hands to a real nested build: `NestedBuild.run`, the exception `NestedBuild.build` rethrows, the TestKit directory taken from the system property, the `.properties` exchange of `withGradleProperty` and `asPropertyValue`, and `SampleProject.multiProject` with the settings' `include` lines.",
            "when": "Remediation 1, after Quality Review 1"
          },
          {
            "what": "A fourteenth case: `NestedBuild.buildAndFail` on a passing build throws TestKit's `UnexpectedBuildSuccess`, run on the first consumer once more.",
            "why": "Quality Review 1 asked for each of the module's tests to be in the set whose definition it meets and for tests of the harness's security controls, and the plan was re-passed with a last stage that builds them: the rethrow of `buildAndFail` had no test that handed it a real nested build.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#68-the-smoke-test"
          },
          {
            "what": "Five more cases, nineteen over eight builds: the stand-in's API variant in the consumer's report, a plugin resolved over two file repositories, a plugin version taken from `pluginManagement`, the workspace under the directory the projects property names, and a report applied from a module's build script, which runs after the jar it resolves. Every consumer runs through the constructor of `NestedBuild` that takes a plugin source, the empty repository's directory and listed group need escaping, the property sample also reads a generated key, and the multi-project sample holds every shape of module name it accepts.",
            "why": "Quality Review 2 found parts of the generated settings text that no nested build read; the plan's second re-pass gave the smoke test, where a generated text meets the Gradle that reads it, every generated form no nested build read before.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#68-the-smoke-test"
          }
        ],
        "summary": null
      }
    },
    {
      "id": "convention-samples",
      "group": "Tests",
      "name": "`build-logic`'s conventions under nested-build test",
      "system": "test-harness",
      "where": "test-harness/src/test/kotlin/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing shows `build-logic`'s conventions working in a real build. The landed build's tests apply each convention to an in-memory project, which cannot show configuration-cache store and reuse, task execution, dependency resolution, the published plugin markers or the emptying of the test repository before a publication.",
        "evidence": [
          "#3's `consequences.md:100` — what the in-memory tests cannot show is left to the nested-build tests, from #4 on",
          "`build-logic/build.gradle.kts:145` — `componentTest` applies each convention by id to an in-memory project",
          "#1's `research/plugin-testing-harness.md:99` — Gradle 9.7.1 is tested with Kotlin up to 2.4.20-Beta1, below the Kotlin Gradle plugin 2.5.0 the conventions apply"
        ],
        "source": "../3-repository-build/consequences.md §6",
        "link": "../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves"
      },
      "options": [
        {
          "id": "two-smallest-samples",
          "name": "Two samples, each behaviour once",
          "summary": "An unpublished Kotlin module and a Gradle plugin module, each reaching the conventions through an included copy of `build-logic`.",
          "verdict": "accepted",
          "why": "Every behaviour the in-memory tests cannot show is on one of them, at three compilations of `build-logic` in all.",
          "source": "plan.md §6.9",
          "link": "plan.md#69-the-convention-samples"
        },
        {
          "id": "sample-per-kind",
          "name": "A sample for every kind of module",
          "summary": "The version-catalog kind and a multi-module library get samples of their own.",
          "verdict": "declined",
          "why": "Each behaviour is shown once, on the smallest sample that has it, and every sample costs a compilation of `build-logic`.",
          "source": "plan.md §4, §6.10",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "plugin-source-settings",
          "name": "Sample settings rendered by the plugin source",
          "summary": "The samples' settings come from `PluginSource`, as the smoke test's do.",
          "verdict": "declined",
          "why": "The conventions come from an included build, which is neither of the two plugin sources, and settings that mirror the root build's are the point of the sample.",
          "source": "plan.md §6.9",
          "link": "plan.md#69-the-convention-samples"
        },
        {
          "id": "copier-in-harness",
          "name": "`BuildLogicSource` in the harness itself",
          "summary": "The class that copies `build-logic` sits in the harness's main source set.",
          "verdict": "declined",
          "why": "It would put a class specific to this repository on every consumer's test classpath, while the harness holds nothing specific to a plugin, a repository or a project.",
          "source": "plan.md §6.9",
          "link": "plan.md#69-the-convention-samples"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-logic`'s conventions are put under nested-build test on two samples, each behaviour once.",
            "ref": "plan.md#69-the-convention-samples",
            "excerpt": {
              "ref": "plan.md#69-the-convention-samples",
              "heading": "6.9 The convention samples",
              "paragraph": "Why two samples and what each covers. Each behaviour is shown once, on the smallest sample that has it.",
              "hash": "aa98c4c23f74"
            }
          },
          {
            "text": "Sample one, an unpublished Kotlin module with the integration and nonfunctional sets, shows task execution, set selection, `test` skipped for an empty selection, dependency resolution, and configuration-cache store and reuse.",
            "ref": "plan.md#69-the-convention-samples",
            "excerpt": {
              "ref": "plan.md#69-the-convention-samples",
              "heading": "6.9 The convention samples",
              "paragraph": "Why two samples and what each covers. Each behaviour is shown once, on the smallest sample that has it.",
              "hash": "aa98c4c23f74"
            }
          },
          {
            "text": "Sample two, a Gradle plugin module published twice to its `build/test-repo`, shows the plugin marker artifacts and the emptying of the test repository before a publication.",
            "ref": "plan.md#69-the-convention-samples",
            "excerpt": {
              "ref": "plan.md#69-the-convention-samples",
              "heading": "6.9 The convention samples",
              "paragraph": "Why two samples and what each covers. Each behaviour is shown once, on the smallest sample that has it.",
              "hash": "aa98c4c23f74"
            }
          },
          {
            "text": "Each sample includes a copy of `build-logic` and the two catalog files, and gets no injected classpath.",
            "ref": "plan.md#69-the-convention-samples",
            "excerpt": {
              "ref": "plan.md#69-the-convention-samples",
              "heading": "6.9 The convention samples",
              "paragraph": "Why two samples and what each covers. Each behaviour is shown once, on the smallest sample that has it.",
              "hash": "aa98c4c23f74"
            }
          },
          {
            "text": "`BuildLogicSource`, which makes the copy, sits in the module's test sources, since it is specific to this repository.",
            "ref": "plan.md#69-the-convention-samples",
            "excerpt": {
              "ref": "plan.md#69-the-convention-samples",
              "heading": "6.9 The convention samples",
              "paragraph": "Why two samples and what each covers. Each behaviour is shown once, on the smallest sample that has it.",
              "hash": "aa98c4c23f74"
            }
          },
          {
            "text": "The repository directory reaches `integrationTest` and `nonfunctionalTest` as a system property, with the copied files as their inputs.",
            "ref": "plan.md#69-the-convention-samples",
            "excerpt": {
              "ref": "plan.md#69-the-convention-samples",
              "heading": "6.9 The convention samples",
              "paragraph": "Why two samples and what each covers. Each behaviour is shown once, on the smallest sample that has it.",
              "hash": "aa98c4c23f74"
            }
          },
          {
            "text": "A nested run that fails outside the sample's own text stops the work and is reported, with its assertion kept.",
            "ref": "plan.md#69-the-convention-samples",
            "excerpt": {
              "ref": "plan.md#69-the-convention-samples",
              "heading": "6.9 The convention samples",
              "paragraph": "Why two samples and what each covers. Each behaviour is shown once, on the smallest sample that has it.",
              "hash": "aa98c4c23f74"
            }
          },
          {
            "text": "No sample covers the version-catalog kind or a multi-module library.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "No published module and no `Published` run over a framework module's `build/test-repo`: the consumer tests, the publication's wiring into a `PluginSource.Published` and the acceptance assertions stay with the acceptance unit (#12) and the units that own the plugins (#6 to #10). · No first run of `PluginSource.Injected` in a nested build: it needs a module with `java-gradle-plugin`'s plugin-under-test metadata, and the first is `build-base` (#6). This unit tests its rendering, its `injectsClasspath` flag, and that a runner built for it asks TestKit for the plugin classpath. · No `ModuleSource` …",
              "hash": "63c698d0e37e"
            }
          }
        ],
        "defense": "Tests only, closing the landed build's follow-up: what the in-memory tests of `build-logic` cannot show is shown once, on the two smallest samples. Each sample builds a copy of `build-logic` through an included build, as the root build does, so the conventions run as a module of this repository applies them.",
        "steps": [
          {
            "id": "repository-property",
            "what": "Pass the repository directory to `integrationTest` and `nonfunctionalTest`, with the copied files as their inputs.",
            "files": [
              "test-harness/build.gradle.kts"
            ],
            "check": "`./gradlew :test-harness:integrationTest`",
            "link": "plan.md#69-the-convention-samples"
          },
          {
            "id": "build-logic-source",
            "what": "Write `BuildLogicSource` and its component test.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt"
            ],
            "check": "`./gradlew :test-harness:componentTest`",
            "link": "plan.md#69-the-convention-samples"
          },
          {
            "id": "samples",
            "what": "Write the two convention samples.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt"
            ],
            "check": "`./gradlew :test-harness:integrationTest`",
            "link": "plan.md#69-the-convention-samples"
          },
          {
            "id": "sample-tests",
            "what": "Write `KotlinModuleConventionsIntegrationTest`, `PluginModuleConventionsIntegrationTest` and `ConfigurationCacheNonFunctionalTest`.",
            "files": [
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt"
            ],
            "check": "`./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest`",
            "link": "plan.md#69-the-convention-samples"
          }
        ],
        "tests": [
          "component — `BuildLogicSourceComponentTest`: exactly `build-logic`'s two scripts, its `src/main` files and the two catalog files are copied",
          "integration — `KotlinModuleConventionsIntegrationTest`: each declared set runs its own package alone, `test` is skipped, and both classpaths resolve",
          "integration — `PluginModuleConventionsIntegrationTest`: the implementation and its marker are published unsigned at Java 17, the second publication empties the repository first, and a missing detekt baseline fails nothing",
          "nonfunctional — `ConfigurationCacheNonFunctionalTest`: the configuration cache is stored, then reused with the work up to date"
        ],
        "risks": [
          "Each sample compiles its own copy of `build-logic`, three compilations in all, the main cost after a cold TestKit home.",
          "Dokka failing on a warning for the plugin-module sample, and detekt configured with its baseline file missing, are assumed to pass; a failure that is the convention's own is reported as a finding.",
          "Nested paths on Windows can approach 260 characters; the workspaces' labels are kept short."
        ],
        "source": "plan.md §6.9, §6.10",
        "link": "plan.md#69-the-convention-samples"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`build-logic`'s conventions were put under nested-build test on two samples, each behaviour shown once: `KotlinModuleConventionsIntegrationTest` and `PluginModuleConventionsIntegrationTest` in the integration set and `ConfigurationCacheNonFunctionalTest` in the nonfunctional set, 15 tests that passed on their first run, and 16 with the plugin module sample's case added later. The Kotlin module sample took 71 seconds, most of it the first compilation of the copied `build-logic`, the plugin module sample 21 seconds and the configuration-cache sample 25 seconds.",
            "state": "as-planned"
          },
          {
            "text": "Sample one, the unpublished Kotlin module `kotlin-module` with the integration and nonfunctional sets, showed each set's task running its own package alone, `test` skipped with no report for an empty selection, and the runtime and test runtime classpaths resolving `kotlin-stdlib` 2.5.0, JUnit Jupiter 5.14.5 with the platform launcher, and `kotlin-test-junit5` 2.5.0. In a workspace of its own it showed the configuration cache stored, then reused with `:compileKotlin` and `:integrationTest` up to date. Its classes of both declared sets assert the endings of the two TestKit properties `buildframework.nested-build-tests` gives their tasks.",
            "state": "amended",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "292 tests in thirty-nine classes, each in the set whose definition it meets (`plan.md` section 6.7). The number after a class is its tests.",
              "hash": "a1e789bc406d"
            }
          },
          {
            "text": "Sample two, the Gradle plugin module `sample-plugin`, was published twice to its `build/test-repo`: the implementation with its jar, sources and Javadoc jars, POM and module metadata and no signature, the plugin marker with one dependency, on the implementation at `1.0.0-SNAPSHOT`, Java 17 classes and variants, and before the second publication `deleteTestRepository` removed a planted stray file, both metadata files reading build number 1. A missing detekt baseline failed neither publication, and no detekt task ran. A case reads the second publication back: the implementation's POM holds the sample's name and description, and the module metadata gives `apiElements` the usage `java-api` and a jar and `runtimeElements` the usage `java-runtime`.",
            "state": "amended",
            "ref": "final-implementation.md#the-tests",
            "excerpt": {
              "ref": "final-implementation.md#the-tests",
              "heading": "The tests",
              "paragraph": "292 tests in thirty-nine classes, each in the set whose definition it meets (`plan.md` section 6.7). The number after a class is its tests.",
              "hash": "a1e789bc406d"
            }
          },
          {
            "text": "Each sample included a copy of `build-logic` and the two catalog files through `pluginManagement`'s `includeBuild`, with no injected classpath; the copy compiled on the JDK 21 nested daemon and the conventions applied, in each of the three workspaces.",
            "state": "as-planned",
            "ref": "final-implementation.md#assumptions",
            "excerpt": {
              "ref": "final-implementation.md#assumptions",
              "heading": "Assumptions",
              "paragraph": "What the runs show of each assumption of `plan.md` section 3. Their outcome is in `consequences.md` section 9.",
              "hash": "9eb7611a3d7a"
            }
          },
          {
            "text": "`BuildLogicSource` was written in the module's test sources, in `com.spartanlabs.testing.support.buildlogic`: it copies `build-logic`'s two scripts, the files under its `src/main` and the two catalog files and nothing else, and a missing repository property is a failure that names it; seven component tests cover it, and its KDoc names the four tasks the build script gives the repository property.",
            "state": "as-planned"
          },
          {
            "text": "`test-harness/build.gradle.kts` passed the repository directory to `integrationTest` and `nonfunctionalTest` as the system property `buildframework.repository.dir`, and declared the copied files as their inputs.",
            "state": "as-planned"
          },
          {
            "text": "No nested run failed outside the sample's own text, and no assertion was changed. Dokka documented the plugin module sample with placeholder theme files, and the nested paths stayed within the Windows path limit with the labels `km`, `pm` and `cc`.",
            "state": "as-planned",
            "ref": "final-implementation.md#assumptions",
            "excerpt": {
              "ref": "final-implementation.md#assumptions",
              "heading": "Assumptions",
              "paragraph": "What the runs show of each assumption of `plan.md` section 3. Their outcome is in `consequences.md` section 9.",
              "hash": "9eb7611a3d7a"
            }
          },
          {
            "text": "Neither sample is a version catalog or a multi-module library.",
            "state": "as-planned"
          }
        ],
        "files": [
          "test-harness/build.gradle.kts",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt"
        ],
        "summary": null,
        "changes": [
          {
            "what": "Sample one's integration and nonfunctional classes assert the endings of the two TestKit properties, written by `ConventionSamples.nestedBuildTest`, which takes the place of `GREETER_INTEGRATION_TEST`; `PluginModuleConventionsIntegrationTest` has a case that reads back the POM, the version-level metadata and the module metadata of the second publication; `ConventionSamplesDeterministicTest` is new, `BuildLogicSourceComponentTest` has two cases more, and the KDoc of `BuildLogicSource.REPOSITORY_PROPERTY` names the four tasks that set it.",
            "why": "The plan's second re-pass after Quality Review 2 gave each documented behaviour of the test support a case, and the samples had shown the two TestKit properties for `integrationTest` alone, with the home only required to be set.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#69-the-convention-samples"
          }
        ]
      }
    },
    {
      "id": "readme-changelog",
      "group": "Documents",
      "name": "The README and CHANGELOG",
      "system": "test-harness",
      "where": "README.md, CHANGELOG.md",
      "gap": {
        "kind": "missing",
        "summary": "The README and the root CHANGELOG say nothing of a test harness. Each unit adds its part to the README and its entry under `## [Unreleased]` in the CHANGELOG of its version line.",
        "evidence": [
          "`CHANGELOG.md:9-17` — `## [Unreleased]` holds one entry, the repository's own build",
          "#1's `architecture.md:906-908` — each unit adds its part to the README and its CHANGELOG entry"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "readme-and-entry",
          "name": "The README's part and an `Unreleased` entry",
          "summary": "The README gains the harness's part, and the root CHANGELOG, the framework line's, its entry under `## [Unreleased]`.",
          "verdict": "accepted",
          "why": "Every unit of the design does so as it lands.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's Building section says `./gradlew build` also runs `test-harness`'s component tests.",
            "ref": "plan.md#612-the-readme-and-changelog",
            "excerpt": {
              "ref": "plan.md#612-the-readme-and-changelog",
              "heading": "6.12 The README and CHANGELOG",
              "paragraph": "README.md. In Building, the sentence `./gradlew build` ... becomes \"builds the repository, runs the gating, component and deterministic tests of `test-harness` and also runs `build-logic`'s tests.\" (stage `prose` wrote \"runs the component tests of `test-harness`\"; stage `sets` names the three sets) and the API-reference sentence becomes \"renders the API reference into `build/dokka/html`. No published module is in the build yet, so it writes no page for now.\" (the aggregate's first member is `build-base`, #6). A new section Testing follows Building, with this unit's part:",
              "hash": "db9bed72e75c"
            }
          },
          {
            "text": "The README's API-reference sentence says no published module is in the build yet, so no page is written.",
            "ref": "plan.md#612-the-readme-and-changelog",
            "excerpt": {
              "ref": "plan.md#612-the-readme-and-changelog",
              "heading": "6.12 The README and CHANGELOG",
              "paragraph": "README.md. In Building, the sentence `./gradlew build` ... becomes \"builds the repository, runs the gating, component and deterministic tests of `test-harness` and also runs `build-logic`'s tests.\" (stage `prose` wrote \"runs the component tests of `test-harness`\"; stage `sets` names the three sets) and the API-reference sentence becomes \"renders the API reference into `build/dokka/html`. No published module is in the build yet, so it writes no page for now.\" (the aggregate's first member is `build-base`, #6). A new section Testing follows Building, with this unit's part:",
              "hash": "db9bed72e75c"
            }
          },
          {
            "text": "A Testing section of the README describes the harness and gives `./gradlew integrationTest nonfunctionalTest` for the nested-build sets.",
            "ref": "plan.md#612-the-readme-and-changelog",
            "excerpt": {
              "ref": "plan.md#612-the-readme-and-changelog",
              "heading": "6.12 The README and CHANGELOG",
              "paragraph": "README.md. In Building, the sentence `./gradlew build` ... becomes \"builds the repository, runs the gating, component and deterministic tests of `test-harness` and also runs `build-logic`'s tests.\" (stage `prose` wrote \"runs the component tests of `test-harness`\"; stage `sets` names the three sets) and the API-reference sentence becomes \"renders the API reference into `build/dokka/html`. No published module is in the build yet, so it writes no page for now.\" (the aggregate's first member is `build-base`, #6). A new section Testing follows Building, with this unit's part:",
              "hash": "db9bed72e75c"
            }
          },
          {
            "text": "The root `CHANGELOG.md` gains a `test-harness` entry under `## [Unreleased]` / `### Added`.",
            "ref": "plan.md#612-the-readme-and-changelog",
            "excerpt": {
              "ref": "plan.md#612-the-readme-and-changelog",
              "heading": "6.12 The README and CHANGELOG",
              "paragraph": "README.md. In Building, the sentence `./gradlew build` ... becomes \"builds the repository, runs the gating, component and deterministic tests of `test-harness` and also runs `build-logic`'s tests.\" (stage `prose` wrote \"runs the component tests of `test-harness`\"; stage `sets` names the three sets) and the API-reference sentence becomes \"renders the API reference into `build/dokka/html`. No published module is in the build yet, so it writes no page for now.\" (the aggregate's first member is `build-base`, #6). A new section Testing follows Building, with this unit's part:",
              "hash": "db9bed72e75c"
            }
          }
        ],
        "defense": "Documents only. The README tells a reader that `./gradlew build` now runs the harness's component tests and how to run the nested-build sets, and keeps its API-reference sentence true with an unpublished module in the build. The CHANGELOG entry records the module among the framework line's unreleased changes.",
        "steps": [
          {
            "id": "readme",
            "what": "Reword the README's Building sentences and add its Testing section.",
            "files": [
              "README.md"
            ],
            "check": "the sentences hold for the build as the verification stage ran it",
            "link": "plan.md#612-the-readme-and-changelog"
          },
          {
            "id": "changelog",
            "what": "Add the `test-harness` entry under `## [Unreleased]` / `### Added`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "a final `./gradlew build` after the commit",
            "link": "plan.md#612-the-readme-and-changelog"
          }
        ],
        "tests": [],
        "risks": [
          "The API-reference sentence holds only until `build-base` joins the Dokka aggregate, in #6."
        ],
        "source": "plan.md §6.12, §8",
        "link": "plan.md#612-the-readme-and-changelog"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The README's Building section says `./gradlew build` builds the repository, runs the gating, component and deterministic tests of `test-harness` and also runs `build-logic`'s tests.",
            "state": "amended"
          },
          {
            "text": "Its API-reference sentence says no published module is in the build yet, so `dokkaGeneratePublicationHtml` writes no page for now.",
            "state": "as-planned"
          },
          {
            "text": "A new Testing section after Building describes the harness and gives `./gradlew integrationTest nonfunctionalTest` for the nested-build sets, with the first run's measured cost, about 1 GB downloaded into `build/testkit/home` and two to three minutes on a fast connection, which the last run times confirm at about 2 minutes 42 seconds, and the JDK 21 the nested builds run on.",
            "state": "as-planned"
          },
          {
            "text": "The root `CHANGELOG.md` has a second entry under `## [Unreleased]` / `### Added`, for `test-harness`, worded as the revised plan gives it: it names the module's gating, component and deterministic tests and the nonfunctional tests of its security controls, among them the containment of a workspace's deletion, the file repositories as the only source of the groups they list, and the refusal of a repository declared in a project.",
            "state": "as-planned"
          }
        ],
        "files": [
          "README.md",
          "CHANGELOG.md"
        ],
        "changes": [
          {
            "what": "The README's Building sentence names the gating, component and deterministic tests of `test-harness`, where the verdict names its component tests, and the CHANGELOG's `test-harness` entry names those sets and the nonfunctional tests of the security controls.",
            "why": "The plan's re-pass after Quality Review 1 gave the module those sets, and `./gradlew build` runs all three.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#612-the-readme-and-changelog"
          },
          {
            "what": "The CHANGELOG's `test-harness` bullet names three more security controls: the containment of a workspace's deletion, the file repositories as the only source of the groups they list, and the refusal of a repository declared in a project. The two to three minutes the README and CONTRIBUTING give for a first run stand: the stage's run times put it at about 2 minutes 42 seconds.",
            "why": "The plan's second re-pass after Quality Review 2 added those controls with their nonfunctional tests, and its record checked the first run's cost once the whole stage was in.",
            "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
            "link": "plan.md#612-the-readme-and-changelog"
          }
        ]
      }
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "`CONTRIBUTING.md` and its test-set walkthrough",
      "system": "test-harness",
      "where": "CONTRIBUTING.md",
      "gap": {
        "kind": "missing",
        "summary": "`CONTRIBUTING.md` says nothing of the nested-build sets or a test harness, and its test-set instructions have never been followed on a real module. The landed build left that walkthrough to the first module that declares test sets.",
        "evidence": [
          "`CONTRIBUTING.md:20-25` — the commands table names no set that starts nested builds",
          "`CONTRIBUTING.md:42-48` — the test-set instructions, not yet followed on a module",
          "#3's `consequences.md:106` — the first walkthrough of the test-set instructions, a follow-up of the landed build"
        ],
        "source": "../3-repository-build/consequences.md §6",
        "link": "../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves"
      },
      "options": [
        {
          "id": "walkthrough-here",
          "name": "The walkthrough on `test-harness`, with `CONTRIBUTING.md` brought up to the harness",
          "summary": "The instructions are followed by hand on `test-harness`, and `CONTRIBUTING.md` gains the nested-build sets, their JDK and the harness.",
          "verdict": "accepted",
          "why": "`test-harness` is the first module that declares sets, so the instructions can be followed on it.",
          "source": "plan.md §1, §12",
          "link": "plan.md#1-requirements"
        },
        {
          "id": "walkthrough-with-base-plugin",
          "name": "The walkthrough with `build-base`",
          "summary": "The instructions are first followed in #6, where the landed build placed the follow-up.",
          "verdict": "declined",
          "why": "A module declares sets one unit earlier, here, so the walkthrough no longer waits for `build-base`.",
          "source": "../3-repository-build/consequences.md §6",
          "link": "../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CONTRIBUTING.md`'s test-set instructions are followed by hand on `test-harness`, and the outcome is recorded in the as-built record.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `test-harness` is a project of the root build, unpublished, outside the Dokka aggregate, in package `com.spartanlabs.testing.support.build`. It applies `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`, and no publication convention. It declares the sets gating, component, deterministic, integration and nonfunctional, and each of its tests is in the set whose definition it meets (section 6.7). Every behaviour the harness documents, every text it generates for Gradle to read and every security control it keeps is shown by a test of its …",
              "hash": "96c9cda786da"
            }
          },
          {
            "text": "`CONTRIBUTING.md` is corrected where the walkthrough finds it diverges.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The module. `test-harness` is a project of the root build, unpublished, outside the Dokka aggregate, in package `com.spartanlabs.testing.support.build`. It applies `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`, and no publication convention. It declares the sets gating, component, deterministic, integration and nonfunctional, and each of its tests is in the set whose definition it meets (section 6.7). Every behaviour the harness documents, every text it generates for Gradle to read and every security control it keeps is shown by a test of its …",
              "hash": "96c9cda786da"
            }
          },
          {
            "text": "Its commands table gains the nested-build sets and the harness's own component tests.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "`README.md`, `CHANGELOG.md` (6.12), and `CONTRIBUTING.md`:",
              "hash": "9e4e7dc9b00e"
            }
          },
          {
            "text": "It says a nested build runs on the test's JVM, a JDK 21 under Gradle, and fails with Gradle's \"no matching toolchains\" message when started from an IDE on another JDK.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "`README.md`, `CHANGELOG.md` (6.12), and `CONTRIBUTING.md`:",
              "hash": "9e4e7dc9b00e"
            }
          },
          {
            "text": "A section on the test harness says how a module takes it, and that its tests compile at Kotlin API version 2.4 or lower and bring their own logging backend.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "`README.md`, `CHANGELOG.md` (6.12), and `CONTRIBUTING.md`:",
              "hash": "9e4e7dc9b00e"
            }
          },
          {
            "text": "The catalogs section and the commit scopes name the harness's libraries and the `test-harness` scope.",
            "ref": "plan.md#prose-stage-prose",
            "excerpt": {
              "ref": "plan.md#prose-stage-prose",
              "heading": "Prose (stage `prose`)",
              "paragraph": "`README.md`, `CHANGELOG.md` (6.12), and `CONTRIBUTING.md`:",
              "hash": "9e4e7dc9b00e"
            }
          }
        ],
        "defense": "Documents only, and the landed build's walkthrough of the test-set instructions, done on the first module that declares sets. Contributors learn how to run the nested-build sets, why they need a JDK 21 test JVM, and what a module takes on when its tests use the harness.",
        "steps": [
          {
            "id": "walkthrough",
            "what": "Follow the test-set instructions by hand on `test-harness`, running `./gradlew componentTest` and `./gradlew integrationTest`, and record the outcome.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the outcome and every divergence recorded in the as-built record",
            "link": "plan.md#order-and-commands"
          },
          {
            "id": "contributing",
            "what": "Update `CONTRIBUTING.md`: the commands table, the nested builds' JDK, the harness's section, the catalogs and the commit scopes.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "a final `./gradlew build` after the commit",
            "link": "plan.md#prose-stage-prose"
          }
        ],
        "tests": [],
        "risks": [
          "Where the walkthrough finds the instructions wrong, `CONTRIBUTING.md` is corrected to what works."
        ],
        "source": "plan.md §1, §7, §13",
        "link": "plan.md#prose-stage-prose"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The test-set instructions were followed by hand on `test-harness`, against `CONTRIBUTING.md` as it stood before the change, while the module declared the component, integration and nonfunctional sets, and the outcome is in the as-built record: the sets declare and run as written, and `./gradlew build` runs neither nested-build set.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-walkthrough-of-contributingmds-test-set-instructions",
            "excerpt": {
              "ref": "final-implementation.md#the-walkthrough-of-contributingmds-test-set-instructions",
              "heading": "The walkthrough of `CONTRIBUTING.md`'s test-set instructions",
              "paragraph": "Its `build-logic` section and its commands table, followed by hand on `test-harness`, the first module that declares sets.",
              "hash": "2a66b46c2c33"
            }
          },
          {
            "text": "The walkthrough found no divergence, so the `build-logic` section's test-set paragraph is unchanged.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-walkthrough-of-contributingmds-test-set-instructions",
            "excerpt": {
              "ref": "final-implementation.md#the-walkthrough-of-contributingmds-test-set-instructions",
              "heading": "The walkthrough of `CONTRIBUTING.md`'s test-set instructions",
              "paragraph": "Its `build-logic` section and its commands table, followed by hand on `test-harness`, the first module that declares sets.",
              "hash": "2a66b46c2c33"
            }
          },
          {
            "text": "The commands table has two new rows: `./gradlew integrationTest nonfunctionalTest` for the nested-build sets, with the first run's cost of about 1 GB and two to three minutes on a fast connection, and `./gradlew :test-harness:test` for the harness's own gating, component and deterministic tests, which `build` also runs.",
            "state": "amended"
          },
          {
            "text": "A paragraph under the table says a nested build runs on the test's JVM, always a JDK 21 under Gradle, and fails with Gradle's \"no matching toolchains\" message when started from an IDE on another JDK.",
            "state": "as-planned"
          },
          {
            "text": "A new section, The test harness, says how a module takes the harness, that its tests compile at Kotlin API version 2.4 or lower, and that the harness ships no logging backend: a module whose tests want logback names it as `test-harness`'s tests do, with a copy of `LogbackProviderSessionListener`, its `META-INF/services` file and `junit-platform-launcher`, never with a system property of its `Test` tasks.",
            "state": "as-planned"
          },
          {
            "text": "The catalogs section names the harness's libraries and the versionless JUnit entries in `gradle/build.versions.toml`, and the commit scopes gain `test-harness` and `build-logic`.",
            "state": "as-planned"
          }
        ],
        "files": [
          "CONTRIBUTING.md"
        ],
        "changes": [
          {
            "what": "The commands table's row for the harness's own tests is `./gradlew :test-harness:test`, its gating, component and deterministic tests, where the verdict names its component tests.",
            "why": "The plan's re-pass after Quality Review 1 gave the module those three sets, which `test` runs together.",
            "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
            "link": "plan.md#test-sets-and-security-controls-stage-sets"
          }
        ]
      }
    },
    {
      "id": "version-lines",
      "group": "Release",
      "name": "Both version lines unchanged",
      "system": "test-harness",
      "where": "gradle.properties",
      "gap": {
        "kind": "risk",
        "summary": "The module must change no version and publish nothing. Both version lines stay at `1.0.0-SNAPSHOT` until the first release, and the harness is an unpublished module.",
        "evidence": [
          "`gradle.properties:6,9` — `version` and `markersVersion`, both `1.0.0-SNAPSHOT`",
          "#1's `architecture.md:906-907` — each unit stays at `1.0.0-SNAPSHOT`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "no-bump",
          "name": "No version change, no publication",
          "summary": "Both version lines stay at `1.0.0-SNAPSHOT`, and the module declares no publication.",
          "verdict": "accepted",
          "why": "Nothing of the framework is released before its first release, the design's last unit.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`version` and `markersVersion` stay at `1.0.0-SNAPSHOT`.",
            "ref": "plan.md#613-the-version-lines",
            "excerpt": {
              "ref": "plan.md#613-the-version-lines",
              "heading": "6.13 The version lines",
              "paragraph": "Neither version line moves: `version=1.0.0-SNAPSHOT` and `markersVersion=1.0.0-SNAPSHOT` in the root `gradle.properties` are not edited, no module is published, and every commit is `build`, `docs` or `test`, which move no version. `RootBuildFilesGatingTest` (`gradle properties declares the group and the two version lines`) keeps passing unchanged.",
              "hash": "4c31600d9384"
            }
          },
          {
            "text": "No module is published.",
            "ref": "plan.md#613-the-version-lines",
            "excerpt": {
              "ref": "plan.md#613-the-version-lines",
              "heading": "6.13 The version lines",
              "paragraph": "Neither version line moves: `version=1.0.0-SNAPSHOT` and `markersVersion=1.0.0-SNAPSHOT` in the root `gradle.properties` are not edited, no module is published, and every commit is `build`, `docs` or `test`, which move no version. `RootBuildFilesGatingTest` (`gradle properties declares the group and the two version lines`) keeps passing unchanged.",
              "hash": "4c31600d9384"
            }
          },
          {
            "text": "Every commit of the change is a `build`, `test` or `docs` commit, none of which moves a version.",
            "ref": "plan.md#11-version-control",
            "excerpt": {
              "ref": "plan.md#11-version-control",
              "heading": "11. Version control",
              "paragraph": "Branch: `feat/issue-4-test-harness`, cut from `main` (it exists; this plan never switches or creates a branch). · Commits (Conventional Commits; types `build`, `test` and `docs` move no version; scopes `test-harness` and `build-logic` from `CONTRIBUTING.md`; each commit is a coherent unit and builds and passes the tests it carries; none names a commit hash or a pull request):",
              "hash": "5260b067957e"
            }
          }
        ],
        "defense": "A release decision in what it leaves alone. The harness is never published, so no consumer outside the repository sees it, and every commit is a `build`, `test` or `docs` commit, none of which moves a version.",
        "steps": [
          {
            "id": "no-bump",
            "what": "Leave both version lines in the root `gradle.properties` as they are.",
            "files": [
              "gradle.properties"
            ],
            "check": "`RootBuildFilesGatingTest` keeps passing unchanged",
            "link": "plan.md#613-the-version-lines"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`: the root properties declare the group and the two version lines"
        ],
        "risks": [],
        "source": "plan.md §6.13, §11",
        "link": "plan.md#613-the-version-lines"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`version` and `markersVersion` stayed at `1.0.0-SNAPSHOT`: the change leaves the root `gradle.properties` as it was, `test-harness` takes its group and version from it like every project of the build, and `RootBuildFilesGatingTest` passes on `./gradlew build` with its check of the two version lines unchanged.",
            "state": "as-planned",
            "ref": "consequences.md#1-published-artifacts",
            "excerpt": {
              "ref": "consequences.md#1-published-artifacts",
              "heading": "1. Published artifacts",
              "paragraph": "None. `test-harness` is an unpublished project of the root build: it applies no publication convention and is not a member of the root Dokka aggregate, so no consumer outside this repository sees it. It declares no group or version of its own: like every project of the build it takes the group `io.github.spartanlaboratories` and the version `1.0.0-SNAPSHOT` from the root `gradle.properties`, and its `apiElements` variant carries the capability `io.github.spartanlaboratories:test-harness:1.0.0-SNAPSHOT`, which only projects of this build resolve (`final-implementation.md`, A1). Both version …",
              "hash": "5c3228dc460a"
            }
          },
          {
            "text": "No module is published: `test-harness` applies no publication convention and is not a member of the root Dokka aggregate.",
            "state": "as-planned",
            "ref": "consequences.md#1-published-artifacts",
            "excerpt": {
              "ref": "consequences.md#1-published-artifacts",
              "heading": "1. Published artifacts",
              "paragraph": "None. `test-harness` is an unpublished project of the root build: it applies no publication convention and is not a member of the root Dokka aggregate, so no consumer outside this repository sees it. It declares no group or version of its own: like every project of the build it takes the group `io.github.spartanlaboratories` and the version `1.0.0-SNAPSHOT` from the root `gradle.properties`, and its `apiElements` variant carries the capability `io.github.spartanlaboratories:test-harness:1.0.0-SNAPSHOT`, which only projects of this build resolve (`final-implementation.md`, A1). Both version …",
              "hash": "5c3228dc460a"
            }
          },
          {
            "text": "Every commit of the change is a `build`, `test` or `docs` commit, none of which moves a version: the code in four commits, then the comments and the records.",
            "state": "as-planned",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "A part of `SampleProject.kt` arrives with the workspace (`plan.md` section 7, whose stage `samples` creates the file). The stage before it, `module`, holds `ProjectWorkspace.write(sample: SampleProject)` and its component test, which do not compile without the type. So the class with `files`, `withFile` and `EMPTY` comes with the workspace, and the rest of section 6.3 after it. The finished file is the plan's (`../architecture.md`, section 6.8). · The change is four commits, not twenty-six (`plan.md` section 11). The plan's commits follow its stages, and its later stages change files that …",
              "hash": "cebd3c8f3ace"
            }
          }
        ]
      }
    },
    {
      "id": "consumer-tests",
      "group": "Left for later",
      "name": "The consumer tests and the test publication's wiring",
      "system": "test-harness",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "missing",
        "summary": "The harness serves the tests that run the framework as a library consumes it, but this unit leaves them out. The end-to-end and nonfunctional sets, and their dependence on every module's test publication, arrive with the acceptance tests.",
        "evidence": [
          "#1's `architecture.md:517-536` — `acceptance-tests` owns the end-to-end and nonfunctional sets over the published file repository",
          "#1's `architecture.md:921` — unit 10 brings the acceptance tests, after this unit"
        ],
        "source": "../architecture.md §6.9, §11",
        "link": "../architecture.md#69-the-acceptance-tests-acceptance-tests"
      },
      "options": [
        {
          "id": "leave-to-acceptance",
          "name": "Leave them to the acceptance unit",
          "summary": "The consumer tests land with the module that owns them, once the plugins they exercise exist.",
          "verdict": "accepted",
          "why": "The design's decomposition puts them in the acceptance unit, after the plugins, the checks and the catalog.",
          "source": "../architecture.md §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The consumer tests, the publication's wiring into `PluginSource.Published` and the acceptance assertions are left to the acceptance tests, which follow the plugins they exercise.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "No published module and no `Published` run over a framework module's `build/test-repo`: the consumer tests, the publication's wiring into a `PluginSource.Published` and the acceptance assertions stay with the acceptance unit (#12) and the units that own the plugins (#6 to #10). · No first run of `PluginSource.Injected` in a nested build: it needs a module with `java-gradle-plugin`'s plugin-under-test metadata, and the first is `build-base` (#6). This unit tests its rendering, its `injectsClasspath` flag, and that a runner built for it asks TestKit for the plugin classpath. · No `ModuleSource` …",
              "hash": "63c698d0e37e"
            }
          },
          {
            "text": "No nested build here resolves a framework module from its `build/test-repo`.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "No published module and no `Published` run over a framework module's `build/test-repo`: the consumer tests, the publication's wiring into a `PluginSource.Published` and the acceptance assertions stay with the acceptance unit (#12) and the units that own the plugins (#6 to #10). · No first run of `PluginSource.Injected` in a nested build: it needs a module with `java-gradle-plugin`'s plugin-under-test metadata, and the first is `build-base` (#6). This unit tests its rendering, its `injectsClasspath` flag, and that a runner built for it asks TestKit for the plugin classpath. · No `ModuleSource` …",
              "hash": "63c698d0e37e"
            }
          }
        ],
        "defense": "Left alone on purpose. The consumer tests exercise the framework's plugins as a library takes them, so they land after those plugins; this unit only provides the harness they run on, with the plugin source and the throwaway key they will use.",
        "risks": [
          "`PluginSource.Published` first meets a framework module's own `build/test-repo` in the acceptance tests."
        ],
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The consumer tests, the publication's wiring into `PluginSource.Published` and a test publication signed at a release version were left to #12, the acceptance tests: a follow-up this unit leaves.",
            "state": "as-planned",
            "ref": "consequences.md#7-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#7-follow-ups-this-unit-leaves",
              "heading": "7. Follow-ups this unit leaves",
              "paragraph": "",
              "hash": "ecead91700fe"
            }
          },
          {
            "text": "No nested build of the change resolves a framework module from its `build/test-repo`: no framework module is in the build yet, and #12 takes `PluginSource.Published` over each one's `build/test-repo` with the throwaway key.",
            "state": "as-planned",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build` has landed, and this unit's seams with it are pinned to its code as built. What each later unit takes from this one is the parent's section 6; the values this unit fixes at each seam are given in full in `plan.md` section 12.",
              "hash": "580c15b365ad"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published. The repository gains its first project, the unpublished `test-harness`, whose gating, component and deterministic sets run on `./gradlew build` and whose nested-build sets run on `./gradlew integrationTest nonfunctionalTest`. Every later unit whose tests start a nested build takes the harness, compiling those tests at Kotlin API version 2.4 or lower, and `build-logic`'s conventions come under nested-build test.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "both version lines stay at `1.0.0-SNAPSHOT`, and `test-harness` is never published"
    },
    "downstream": [
      {
        "who": "Anyone building the repository",
        "kind": "operator",
        "system": "test-harness",
        "effect": "additive",
        "summary": "`./gradlew build` also compiles `test-harness` and runs its gating, component and deterministic sets, whose tasks take the build script and the set folders as inputs, so adding or removing a set folder, an empty one included, runs them again. `./gradlew integrationTest nonfunctionalTest` runs the nested-build sets one nested build at a time, each task within 30 minutes; on a cold TestKit home they need the network, Maven Central and the Gradle Plugin Portal, and they need a JDK 21 test JVM. `nonfunctionalTest` holds the tests of the harness's security controls, with two variables set in its test JVM's environment for the test of the environment scrub.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`build-logic`",
        "kind": "system",
        "system": "repository-build",
        "effect": "additive",
        "summary": "No convention, helper or generated constant changes; `CatalogsGatingTest` pins the second catalog file's new content, `RootBuildFilesGatingTest` pins `test-harness` as the one project the root settings include, and two texts are reworded. Its scripts, `src/main` and the catalogs become inputs of `test-harness`'s nested-build tasks, so a change to a convention runs the convention samples again.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#5, continuous integration",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Runs `./gradlew integrationTest nonfunctionalTest` on a JDK 21 from a TestKit home that is empty on a fresh runner; `./gradlew build` runs `test-harness`'s gating, component and deterministic sets, and `gatingTest`, `componentTest`, `deterministicTest`, `integrationTest` and `nonfunctionalTest` exist and can be named with no lifecycle task at the root.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#6, #7 and #8, the three plugin modules",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Take the harness with `testImplementation(project(\":test-harness\"))` and `PluginSource.Injected`; `build-base` runs the first injected nested build, and what it adds to `build-logic` runs in the convention samples too. A module's name in a multi-project sample is a letter or digit followed by letters, digits, `.`, `_` or `-`, not ending with `.` and not `buildSrc` in any case; every path a sample holds stays inside its workspace and holds no name Windows keeps for a device; `NestedBuild` takes the environment a nested build starts from, scrubs it either way and keeps every runner out of debug mode; and `ProjectWorkspace.create` takes the random source of a workspace's name, while closing a workspace deletes nothing a link in it points at.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#9 and #10, the published-output checks and the version catalog",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Take the report readers; a sample that asks for a resolution report names at least one configuration, and an empty list is refused at the call.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#11, the markers module",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Takes `PluginSource.Published` over a `FileRepository`, made from a directory or a URL, for a consumer proof; its conventions compile in each convention sample's copy of `build-logic`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#12, the acceptance tests",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Take `PluginSource.Published` over each framework module's `build/test-repo`, with the group `io.github.spartanlaboratories`, and `ThrowawayPgpKey.generate` for a publication at a release version, its creation time and random source left to their defaults, the clock and a new `SecureRandom`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#13 and #14, the project site and the first release",
        "kind": "system",
        "system": null,
        "effect": "none",
        "summary": "Nothing: `test-harness` is not in the root Dokka aggregate and moves no version.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#23, the harness built by a release",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Moves `test-harness` onto the framework's JVM library plugin, carrying over its build script's overrides, among them Kotlin API version 2.4.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "KotlinBottools and WebTools",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Their harness classes are ported from named commits; neither library changes, and each removes its own copy in its move onto the framework.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "adaptation": [
      {
        "who": "Every module whose tests depend on the harness",
        "system": null,
        "need": "required",
        "summary": "Compiles those tests at Kotlin API version 2.4 or lower, since Gradle's Kotlin standard library 2.4.0 sits beside the module's 2.5.0 on their classpath in no guaranteed order, and adds its own logging backend if it wants one, named from a JUnit Platform launcher session listener and never with a system property of its `Test` tasks.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "#5, continuous integration",
        "system": null,
        "need": "required",
        "summary": "Installs a JDK 21 with `actions/setup-java` before the Gradle step, since GitHub's hosted images set `JAVA_HOME` to a JDK 17.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The repository's own files",
        "system": "test-harness",
        "need": "none",
        "summary": "Nothing to adopt: no code here started a nested build or used TestKit before.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`com.spartanlabs.testing.support.build`: `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `PluginSource`, `FileRepository`, the five readers and `ThrowawayPgpKey`",
        "change": "added",
        "tier": null,
        "extendTier": null,
        "summary": "The harness's public classes, unpublished and in no stability tier: the contract of the units whose tests depend on it.",
        "system": "test-harness",
        "link": "plan.md#12-interfaces-with-sibling-units"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md",
    "changes": [
      {
        "what": "A module whose tests want logback names it from a JUnit Platform launcher session listener, as `test-harness`'s tests do, never with the `slf4j.provider` system property on its `Test` tasks.",
        "why": "A system property of a `Test` task reaches the copies of slf4j in Gradle's test worker and in the Tooling API, which cannot load logback and print an error, and every nested build the tests start; `CONTRIBUTING.md` and the consequences say so.",
        "when": "The corrections stage",
        "entry": "adaptation.0"
      },
      {
        "what": "`build-logic`'s `RootBuildFilesGatingTest` also pins the root settings' included projects to `test-harness` alone, beside `CatalogsGatingTest`'s new content.",
        "why": "Without it the include of `test-harness` could be dropped and the module with its tests leave `./gradlew build`, with every gating test passing.",
        "when": "Remediation 1, after Quality Review 1",
        "entry": "downstream.1"
      },
      {
        "what": "`./gradlew build` runs `test-harness`'s gating, component and deterministic sets, where the plan had its component set alone; `gatingTest` and `test` take the repository directory and the build script as inputs, and `nonfunctionalTest` holds the tests of the harness's security controls, with a planted project-property variable in its test JVM's environment.",
        "why": "The plan's re-pass after Quality Review 1 put each test in the set whose definition it meets and added the security controls' tests; the revised consequences say so.",
        "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
        "entry": "downstream.0"
      },
      {
        "what": "`gatingTest` and `deterministicTest` exist in the build beside `componentTest`, `integrationTest` and `nonfunctionalTest`, and `./gradlew build` runs the three sets that start no nested build.",
        "why": "The module declares the gating and deterministic sets since the plan's re-pass.",
        "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
        "entry": "downstream.2"
      },
      {
        "what": "`NestedBuild` takes the environment a nested build starts from, the process environment by default, and scrubs it either way; a module's name in a multi-project sample is a letter or digit followed by letters, digits, `.`, `_` or `-`; every path a sample holds stays inside its workspace; and a workspace name in use fails.",
        "why": "The plan's re-pass after Quality Review 1 made these controls part of the harness's contract with the units that take it.",
        "when": "The Test sets and security controls stage, in Remediation 1 after Quality Review 1",
        "entry": "downstream.3"
      },
      {
        "what": "The set folders of `test-harness`'s test sources are inputs of `gatingTest` and `test` beside its build script, so adding or removing a set folder runs them again, and `nonfunctionalTest`'s environment holds a second variable, which the environment scrub passes on.",
        "why": "The plan's second re-pass after Quality Review 2 gave the gating tests the set folders as an input and the scrub's test a variable it keeps; the revised consequences say so.",
        "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
        "entry": "downstream.0"
      },
      {
        "what": "A module's name in a multi-project sample may not end with `.`, no path a sample holds may name a device Windows keeps, every runner is kept out of TestKit's debug mode, `ProjectWorkspace.create` takes the random source of a workspace's name, and closing a workspace deletes nothing a link in it points at.",
        "why": "The plan's second re-pass after Quality Review 2 made it part of the harness's contract with the units that take it; the revised consequences say so.",
        "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
        "entry": "downstream.3"
      },
      {
        "what": "A sample that asks for a resolution report names at least one configuration: an empty list is refused at the call.",
        "why": "The plan's second re-pass after Quality Review 2 made it part of the harness's contract with the units that take it; the revised consequences say so.",
        "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
        "entry": "downstream.4"
      },
      {
        "what": "A `FileRepository` is made from a directory or from a URL, and its settings render the URL as given.",
        "why": "The plan's second re-pass after Quality Review 2 made it part of the harness's contract with the units that take it; the revised consequences say so.",
        "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
        "entry": "downstream.5"
      },
      {
        "what": "`ThrowawayPgpKey.generate` takes the key's creation time and its random source, the clock and a new `SecureRandom` when left to their defaults.",
        "why": "The plan's second re-pass after Quality Review 2 made it part of the harness's contract with the units that take it; the revised consequences say so.",
        "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
        "entry": "downstream.6"
      },
      {
        "what": "An empty set folder of `test-harness`'s test sources counts in the input of `gatingTest` and `test` too, so adding or removing one runs them again.",
        "why": "A directory input leaves out every folder that holds no file unless told otherwise, and the gating tests count an empty set folder; the plan's details for the Seams and coverage stage, settled after its second re-pass, make the input count it, and the revised consequences say so.",
        "when": "The Seams and coverage stage, in the Resolution of Quality Review 2",
        "entry": "downstream.0"
      },
      {
        "what": "A module's name in a multi-project sample may not be `buildSrc`, in any case.",
        "why": "Quality Review 3 found that a multi-project sample accepts a module named `buildSrc`, which Gradle refuses as a project's name or, where the file system ignores case, builds as the build's own build logic; the plan corrected for the review's findings makes the refusal part of the harness's contract with the units that take it, and the revised consequences say so.",
        "when": "The Correction of Quality Review 3",
        "entry": "downstream.3"
      }
    ],
    "dump": {
      "computed": {
        "base": "bebeca7",
        "merge": "753b937",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-09T00:35:44Z",
    "added": [
      {
        "class": "ProjectWorkspaceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt",
        "tests": 22,
        "stage": "Quality Review 3 fixes",
        "rows": [
          "workspace-nested-build",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "NestedBuildComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/NestedBuildComponentTest.kt",
        "tests": 9,
        "stage": "coverage",
        "rows": [
          "workspace-nested-build",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "TestReportsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/TestReportsComponentTest.kt",
        "tests": 11,
        "stage": "coverage",
        "rows": [
          "report-readers",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ModuleMetadataComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt",
        "tests": 23,
        "stage": "coverage",
        "rows": [
          "report-readers",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 23,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "JarClassesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/JarClassesComponentTest.kt",
        "tests": 7,
        "stage": "coverage",
        "rows": [
          "report-readers",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PomFileComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/PomFileComponentTest.kt",
        "tests": 12,
        "stage": "coverage",
        "rows": [
          "report-readers",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ResolutionReportComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ResolutionReportComponentTest.kt",
        "tests": 10,
        "stage": "coverage",
        "rows": [
          "report-readers",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ThrowawayPgpKeyComponentTest.kt",
        "tests": 9,
        "stage": "coverage",
        "rows": [
          "throwaway-key",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "NestedBuildSmokeIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt",
        "tests": 19,
        "stage": "coverage",
        "rows": [
          "smoke-test",
          "nested-jdk"
        ],
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "BuildLogicSourceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt",
        "tests": 7,
        "stage": "coverage",
        "rows": [
          "convention-samples",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "KotlinModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt",
        "tests": 5,
        "stage": "coverage",
        "rows": [
          "convention-samples"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt",
        "tests": 7,
        "stage": "coverage",
        "rows": [
          "convention-samples"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt",
        "tests": 4,
        "stage": "conventions",
        "rows": [
          "convention-samples"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "LogbackProviderSessionListenerComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/LogbackProviderSessionListenerComponentTest.kt",
        "tests": 6,
        "stage": "coverage",
        "rows": [
          "module",
          "component-tests"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "BuildSupportGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt",
        "tests": 12,
        "rows": [
          "component-tests",
          "module"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "LogbackProviderSessionListenerGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/LogbackProviderSessionListenerGatingTest.kt",
        "tests": 3,
        "rows": [
          "module",
          "component-tests"
        ],
        "stage": "sets",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "TestSetsGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
        "tests": 1,
        "rows": [
          "component-tests",
          "module"
        ],
        "stage": "sets",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "KotlinTextDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinTextDeterministicTest.kt",
        "tests": 8,
        "rows": [
          "component-tests",
          "sample-project-plugin-source"
        ],
        "stage": "sets",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "FileRepositoryDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/FileRepositoryDeterministicTest.kt",
        "tests": 5,
        "rows": [
          "component-tests",
          "sample-project-plugin-source"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PluginSourceDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
        "tests": 14,
        "rows": [
          "component-tests",
          "sample-project-plugin-source"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "SampleProjectDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/SampleProjectDeterministicTest.kt",
        "tests": 42,
        "rows": [
          "component-tests",
          "sample-project-plugin-source"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 41,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "NestedBuildDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/NestedBuildDeterministicTest.kt",
        "tests": 3,
        "rows": [
          "component-tests",
          "workspace-nested-build"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ThrowawayPgpKeyDeterministicTest.kt",
        "tests": 2,
        "rows": [
          "component-tests",
          "throwaway-key"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ResolutionReportDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ResolutionReportDeterministicTest.kt",
        "tests": 5,
        "rows": [
          "component-tests",
          "report-readers"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ModuleMetadataDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/ModuleMetadataDeterministicTest.kt",
        "tests": 4,
        "rows": [
          "component-tests",
          "report-readers"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PomFileDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PomFileDeterministicTest.kt",
        "tests": 1,
        "rows": [
          "component-tests",
          "report-readers"
        ],
        "stage": "sets",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "NestedBuildNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/NestedBuildNonFunctionalTest.kt",
        "tests": 6,
        "rows": [
          "workspace-nested-build",
          "module"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ThrowawayPgpKeyNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ThrowawayPgpKeyNonFunctionalTest.kt",
        "tests": 3,
        "rows": [
          "throwaway-key"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PomFileNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PomFileNonFunctionalTest.kt",
        "tests": 1,
        "rows": [
          "report-readers"
        ],
        "stage": "sets",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "TestReportsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/TestReportsNonFunctionalTest.kt",
        "tests": 2,
        "rows": [
          "report-readers"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "SampleProjectNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/SampleProjectNonFunctionalTest.kt",
        "tests": 4,
        "rows": [
          "sample-project-plugin-source"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "FileRepositoryComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/FileRepositoryComponentTest.kt",
        "tests": 3,
        "rows": [
          "sample-project-plugin-source",
          "component-tests"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PublishedFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/PublishedFilesComponentTest.kt",
        "tests": 2,
        "rows": [
          "smoke-test",
          "component-tests",
          "convention-samples"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ConventionSamplesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt",
        "tests": 5,
        "rows": [
          "component-tests",
          "convention-samples"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PublishedFilesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/harness/PublishedFilesDeterministicTest.kt",
        "tests": 2,
        "rows": [
          "component-tests",
          "smoke-test",
          "convention-samples"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PluginSourceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/PluginSourceNonFunctionalTest.kt",
        "tests": 2,
        "rows": [
          "sample-project-plugin-source"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ProjectWorkspaceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ProjectWorkspaceNonFunctionalTest.kt",
        "tests": 1,
        "rows": [
          "workspace-nested-build"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ResolutionReportNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/build/ResolutionReportNonFunctionalTest.kt",
        "tests": 4,
        "rows": [
          "report-readers"
        ],
        "stage": "coverage",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "HarnessLogsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/HarnessLogsComponentTest.kt",
        "tests": 6,
        "stage": "Quality Review 3 fixes",
        "rows": [
          "component-tests"
        ]
      }
    ],
    "amended": [
      {
        "class": "CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt",
        "tests": 7,
        "stage": "module",
        "rows": [
          "module"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt",
        "tests": 22,
        "stage": "wording",
        "rows": [
          "build-logic-wording"
        ],
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
        },
        "rows": [
          "module"
        ],
        "stage": "Quality Review 1 fixes"
      }
    ],
    "relevant": [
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
          "at": "2026-12-09T00:35:44Z"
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
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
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
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "TestSetsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/TestSetsConventionComponentTest.kt",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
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
          "at": "2026-12-09T00:35:44Z"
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
          "at": "2026-12-09T00:35:44Z"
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
          "at": "2026-12-09T00:35:44Z"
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
          "at": "2026-12-09T00:35:44Z"
        }
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-09T00:35:44Z"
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
          "at": "2026-12-09T00:35:44Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-07",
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
  "notes": {
    "corrections": [
      {
        "what": "A research question's return was recorded at 2026-12-08 01:05:18 UTC: The recorded time was read when the findings were processed; the findings on the nested build's JDK returned at 01:03:33. It is recorded at 01:03:33 UTC; the time of the question nested-build-jdk moves with it.",
        "when": "2026-12-08",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-08T01:05:18Z",
          "to": "2026-12-08T01:03:33Z",
          "question": "nested-build-jdk"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-08 01:05:18 UTC: The recorded time was read when the findings were processed; the findings on the published plugin source's settings returned at 01:03:40. It is recorded at 01:03:40 UTC; the time of the question published-plugin-settings moves with it.",
        "when": "2026-12-08",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-08T01:05:18Z",
          "to": "2026-12-08T01:03:40Z",
          "question": "published-plugin-settings"
        }
      },
      {
        "what": "A research question's return was recorded at 2026-12-08 01:05:18 UTC: The recorded time was read when the findings were processed; the findings on the module's classpath returned at 01:04:46. It is recorded at 01:04:46 UTC; the time of the question harness-classpath moves with it.",
        "when": "2026-12-08",
        "retime": {
          "event": "research-returned",
          "from": "2026-12-08T01:05:18Z",
          "to": "2026-12-08T01:04:46Z",
          "question": "harness-classpath"
        }
      },
      {
        "what": "A Quality Review was recorded at 2026-12-08 05:22:24 UTC: The verdict was received at 05:18:13Z, when the clock was read. The event was sent four minutes later, once the test results were tallied by class, so its arrival time was recorded in place of the reading. It is recorded at 05:18:13 UTC; the visits it bounds (remediation, qa), the review's time and the tests' results move with it.",
        "when": "2026-12-08",
        "retime": {
          "event": "qa-pass",
          "from": "2026-12-08T05:22:24Z",
          "to": "2026-12-08T05:18:13Z"
        }
      },
      {
        "what": "An implementation stage's report was recorded at 2026-12-08 14:27:08 UTC: The plan's re-pass ended at 14:23:18Z, when its report came back. The event was sent four minutes later, once the revised plan had been checked, so its arrival time was recorded in place of that time. It is recorded at 14:23:18 UTC.",
        "when": "2026-12-08",
        "retime": {
          "event": "implementation-stage",
          "from": "2026-12-08T14:27:08Z",
          "to": "2026-12-08T14:23:18Z"
        }
      },
      {
        "what": "The Verdict of the component tests referred to the plan's section 6.7 as \"6.7 The component tests\". The plan's re-pass after Quality Review 1 renamed that section \"6.7 The module's test sets\", so the reference named no section. The three statements, and the Verdict's link, refer to the renamed section; their text is unchanged.",
        "when": "2026-12-08"
      },
      {
        "what": "An implementation stage's report was recorded at 2026-12-08 14:49:14 UTC: The stage ended at 14:45:12 UTC, when its last step was done. The event was sent once the stage's test results and the build had been checked, and it was recorded at its arrival. It is recorded at 14:45:12 UTC; the tests' results move with it.",
        "when": "2026-12-08",
        "retime": {
          "event": "implementation-stage",
          "from": "2026-12-08T14:49:14Z",
          "to": "2026-12-08T14:45:12Z"
        }
      },
      {
        "what": "A Quality Review was recorded at 2026-12-08 16:51:44 UTC: The verdict of Quality Review 2 was received at 16:49:43 UTC. The event was sent once the results of each test class had been read from the result files, and it was recorded at its arrival, two minutes later. It is recorded at 16:49:43 UTC; the visits it bounds (remediation, qa), the review's time and the tests' results move with it.",
        "when": "2026-12-08",
        "retime": {
          "event": "qa-pass",
          "from": "2026-12-08T16:51:44Z",
          "to": "2026-12-08T16:49:43Z"
        }
      },
      {
        "what": "The As built of the component tests marked its first statement deviated, which made the Row deviated. The as-built record lists three deviations, none of them the component tests: the pure parts left the component set for the deterministic set through the plan's re-pass after Quality Review 1, a change made in review, as the Row's changes record. The statement is amended, and the Row with it; its text is unchanged. Checked against final-implementation.md, its Deviations and The tests.",
        "when": "2026-12-13"
      }
    ]
  },
  "issueBoards": {
    "3": "../3-repository-build/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "test-harness": "../../../dashboards/test-harness/index.html",
      "repository-build": "../../../dashboards/repository-build/index.html"
    }
  }
}
);
