/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 9,
  "slug": "9-published-output-checks",
  "folder": "docs/plans/1-jvm-build-framework/9-published-output-checks",
  "kind": "issue",
  "title": "The published-output checks",
  "issueTitle": "The published-output checks",
  "function": "Fills the publishing plugin's `checks` block with the four checks that hold a library's published output to the organization's rules, made generic from KotlinBottools' own: the Java floor, the logging backend, the release metadata and an umbrella's sources and javadoc jars, each a pure scan with no Gradle type inside a task. The umbrella checks are off by default and the other three on; every enabled check joins `check`, and the release-metadata check runs before every publication to any repository. A release passes its tag in one Gradle property with a generic name, in any of the three forms the organization's tags take, and the version is read lazily. The framework's list of barred logging modules stays inside the check, so a library's setting only adds to it. The checks' tests are in their sets, and both version lines stay at `1.0.0-SNAPSHOT`.",
  "status": "built",
  "sized": "2026-12-20T21:08:58Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-9-published-output-checks",
  "baseline": {
    "ref": "main",
    "sha": "a66ec8bbba9f3b35b99b3a1b3fd051e415d60879",
    "date": "2026-12-20"
  },
  "asBuilt": {
    "sha": "96a55d3c9665e9188c9a54f8d6405c0860ad66c0",
    "merge": "96a55d3c9665e9188c9a54f8d6405c0860ad66c0",
    "pr": 47,
    "date": "2026-12-21",
    "at": "2026-12-21T01:12:47Z",
    "footprint": {
      "computed": {
        "base": "a66ec8b",
        "merge": "96a55d3",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 69,
        "add": 27322,
        "del": 262,
        "byKind": {
          "code": {
            "files": 14,
            "add": 1601,
            "del": 10
          },
          "tests": {
            "files": 33,
            "add": 3309,
            "del": 9
          },
          "dump": {
            "files": 1,
            "add": 19,
            "del": 0
          },
          "build": {
            "files": 1,
            "add": 7,
            "del": 0
          },
          "documents": {
            "files": 7,
            "add": 1646,
            "del": 9
          },
          "boards": {
            "files": 13,
            "add": 20740,
            "del": 234
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 17,
          "add": 22316,
          "del": 238,
          "kinds": {
            "documents": 1580,
            "boards": 20974
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 13,
              "add": 22163,
              "del": 169,
              "kinds": {
                "documents": 1580,
                "boards": 20752
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-jvm-build-framework/",
                  "files": 10,
                  "add": 21506,
                  "del": 46,
                  "kinds": {
                    "documents": 1580,
                    "boards": 19972
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/",
                      "files": 6,
                      "add": 16827,
                      "del": 0,
                      "kinds": {
                        "documents": 1568,
                        "boards": 15259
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
              "add": 153,
              "del": 69,
              "kinds": {
                "boards": 222
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-publishing/",
          "files": 49,
          "add": 4936,
          "del": 19,
          "kinds": {
            "code": 1611,
            "tests": 3318,
            "dump": 19,
            "build": 7
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "build-publishing/src/",
              "files": 47,
              "add": 4910,
              "del": 19,
              "kinds": {
                "code": 1611,
                "tests": 3318
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "build-publishing/src/test/",
                  "files": 33,
                  "add": 3309,
                  "del": 9,
                  "kinds": {
                    "tests": 3318
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/test/kotlin/",
                      "files": 33,
                      "add": 3309,
                      "del": 9,
                      "kinds": {
                        "tests": 3318
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                },
                {
                  "path": "build-publishing/src/main/",
                  "files": 14,
                  "add": 1601,
                  "del": 10,
                  "kinds": {
                    "code": 1611
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-publishing/src/main/kotlin/",
                      "files": 14,
                      "add": 1601,
                      "del": 10,
                      "kinds": {
                        "code": 1611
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
              "add": 19,
              "del": 0,
              "kinds": {
                "dump": 19
              },
              "system": "publishing-plugin"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/dashboard.html",
          "add": 8848,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/plan.js",
          "add": 3207,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/plan.json",
          "add": 3204,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/dashboard.html",
          "add": 1579,
          "del": 26,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.js",
          "add": 1546,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/plan.json",
          "add": 1546,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/plan.md",
          "add": 1106,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
          "add": 261,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/plans/board.js",
          "add": 219,
          "del": 41,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 219,
          "del": 41,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 219,
          "del": 41,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/consequences.md",
          "add": 257,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/CheckSamples.kt",
          "add": 248,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/plans/1-jvm-build-framework/9-published-output-checks/final-implementation.md",
          "add": 205,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt",
          "add": 202,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt",
          "add": 196,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt",
          "add": 189,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyJavaFloorComponentTest.kt",
          "add": 187,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/ReleasableMetadataScanDeterministicTest.kt",
          "add": 174,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt",
          "add": 161,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableMetadataIntegrationTest.kt",
          "add": 160,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt",
          "add": 146,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt",
          "add": 140,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
          "add": 137,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/JavaFloorCheckIntegrationTest.kt",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 88,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt",
          "add": 127,
          "del": 3,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt",
          "add": 129,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyNoLoggingBackendComponentTest.kt",
          "add": 125,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/LoggingBackendScan.kt",
          "add": 124,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt",
          "add": 124,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UmbrellaJarScanDeterministicTest.kt",
          "add": 123,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyReleasableMetadataComponentTest.kt",
          "add": 120,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/LoggingBackendScanDeterministicTest.kt",
          "add": 119,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksSettingsComponentTest.kt",
          "add": 116,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt",
          "add": 110,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
          "add": 108,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/LoggingBackendCheckIntegrationTest.kt",
          "add": 103,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt",
          "add": 100,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/LoggingBackendRegistrationIntegrationTest.kt",
          "add": 96,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyReleasableMetadata.kt",
          "add": 95,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/CheckResults.kt",
          "add": 92,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ReleasableMetadataScanComponentTest.kt",
          "add": 88,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/LoggingBackendScanComponentTest.kt",
          "add": 81,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyNoLoggingBackend.kt",
          "add": 80,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublishedOutputsComponentTest.kt",
          "add": 72,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CheckResultsDeterministicTest.kt",
          "add": 72,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "published-output-checks"
        },
        {
          "path": "README.md",
          "add": 58,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 49,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 19,
        "add": 299,
        "del": 35
      }
    }
  },
  "systems": [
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
    "since": "2026-12-21T01:23:34Z",
    "updated": "2026-12-21T01:23:34Z",
    "detail": "Landed in PR #47.",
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
        "id": "settings",
        "name": "The settings on checks",
        "state": "done",
        "rows": [
          "checks-wiring",
          "logging-backend",
          "release-metadata",
          "umbrella-jars",
          "checks-tests"
        ],
        "brief": "The block `checks` holds the three settings blocks, with their defaults set in the plugin and the API dump regenerated",
        "kind": "work",
        "steps": [
          {
            "id": "settings-types",
            "name": "the types and members of ChecksSettings",
            "state": "done",
            "finished": "2026-12-20T22:26:46Z"
          },
          {
            "id": "settings-conventions",
            "name": "the conventions in the plugin",
            "state": "done",
            "finished": "2026-12-20T22:27:01Z"
          },
          {
            "id": "settings-dump",
            "name": "the regenerated API dump",
            "state": "done",
            "finished": "2026-12-20T22:27:20Z"
          },
          {
            "id": "settings-tests",
            "name": "the settings and the gating tests",
            "state": "done",
            "finished": "2026-12-20T22:28:25Z"
          }
        ],
        "started": "2026-12-20T22:26:30Z",
        "finished": "2026-12-20T22:28:29Z",
        "report": "The block checks holds loggingBackend, releaseMetadata and umbrellaJars, each with an Action method that runs at once; the plugin sets loggingBackend.enabled to true by convention, and the API dump holds the three new types and the six new members."
      },
      {
        "id": "scans",
        "name": "The four scans",
        "state": "done",
        "rows": [
          "java-floor",
          "logging-backend",
          "release-metadata",
          "umbrella-jars",
          "checks-tests"
        ],
        "brief": "The Java-floor, logging-backend, release-metadata and umbrella-jar scans read their inputs and report findings as data, with their tests",
        "kind": "work",
        "steps": [
          {
            "id": "scan-floor",
            "name": "the Java-floor scan and the floor's validation",
            "state": "done",
            "finished": "2026-12-20T22:29:28Z"
          },
          {
            "id": "scan-logging",
            "name": "the logging-backend scan",
            "state": "done",
            "finished": "2026-12-20T22:29:49Z"
          },
          {
            "id": "scan-metadata",
            "name": "the release-metadata scan and the release tag",
            "state": "done",
            "finished": "2026-12-20T22:30:37Z"
          },
          {
            "id": "scan-umbrella",
            "name": "the umbrella scan",
            "state": "done",
            "finished": "2026-12-20T22:31:10Z"
          },
          {
            "id": "scan-tests",
            "name": "the deterministic and component tests of the scans",
            "state": "done",
            "finished": "2026-12-20T22:34:12Z"
          }
        ],
        "started": "2026-12-20T22:28:29Z",
        "finished": "2026-12-20T22:34:16Z",
        "report": "The Java-floor, logging-backend, release-metadata and umbrella-jar scans read jars, folders and module metadata files and return their findings as data, or a failed result for a file that cannot be read; the floor is refused below 11, and the release tag is accepted as the version, as v and the version, or as the artifactId and the version."
      },
      {
        "id": "tasks",
        "name": "The five tasks",
        "state": "done",
        "rows": [
          "java-floor",
          "logging-backend",
          "release-metadata",
          "umbrella-jars",
          "checks-wiring",
          "checks-tests"
        ],
        "brief": "Each check is a task that fails with a clear message, writes a report and logs through Gradle's logger",
        "kind": "work",
        "steps": [
          {
            "id": "tasks-helpers",
            "name": "the shared failure and report helpers",
            "state": "done",
            "finished": "2026-12-20T22:35:05Z"
          },
          {
            "id": "tasks-classes",
            "name": "the five task classes",
            "state": "done",
            "finished": "2026-12-20T22:36:33Z"
          },
          {
            "id": "tasks-tests",
            "name": "the component tests of the tasks",
            "state": "done",
            "finished": "2026-12-20T22:38:48Z"
          }
        ],
        "started": "2026-12-20T22:34:16Z",
        "finished": "2026-12-20T22:38:52Z",
        "report": "The five check tasks run their scans, fail with one verification failure that lists at most twenty findings and counts the rest, fail on a file they cannot read with its path, refuse a Java floor with no value or below 11, write a one-line report when they pass and log through Gradle's logger."
      },
      {
        "id": "wiring",
        "name": "Registration and wiring",
        "state": "done",
        "rows": [
          "checks-wiring",
          "java-floor",
          "logging-backend",
          "release-metadata",
          "umbrella-jars",
          "checks-tests"
        ],
        "brief": "The checks are registered for a Kotlin/JVM module, joined to check and run before every publication, with the version read lazily",
        "kind": "work",
        "steps": [
          {
            "id": "wiring-outputs",
            "name": "the published outputs and the Kotlin/JVM kind",
            "state": "done",
            "finished": "2026-12-20T22:39:57Z"
          },
          {
            "id": "wiring-register",
            "name": "the registration and the joins",
            "state": "done",
            "finished": "2026-12-20T22:40:53Z"
          },
          {
            "id": "wiring-plugin",
            "name": "the call in the plugin",
            "state": "done",
            "finished": "2026-12-20T22:41:07Z"
          },
          {
            "id": "wiring-tests",
            "name": "the registration and gating tests",
            "state": "done",
            "finished": "2026-12-20T22:44:30Z"
          }
        ],
        "started": "2026-12-20T22:38:52Z",
        "finished": "2026-12-20T22:44:34Z",
        "report": "The five checks are registered for every Kotlin/JVM module with the publishing plugin, the floor and release-metadata checks join check always, the logging and umbrella checks by their settings, the release-metadata check runs before every publication, and the version is read from the publication maven when the task graph is ready. Gradle's plugin validation asks each check's task class to say whether the build cache may store its result, which the plan leaves open, so validatePlugins fails until that is decided; the module's other checks pass."
      },
      {
        "id": "nested-builds",
        "name": "The nested-build tests",
        "state": "done",
        "rows": [
          "checks-tests"
        ],
        "brief": "Real builds show each check passing and failing, the wiring, and a build reused from the configuration cache",
        "kind": "work",
        "steps": [
          {
            "id": "nested-build-script",
            "name": "the build-script inputs of the integration set",
            "state": "done",
            "finished": "2026-12-20T22:44:56Z"
          },
          {
            "id": "nested-checks",
            "name": "the four check classes",
            "state": "done",
            "finished": "2026-12-20T23:02:50Z"
          },
          {
            "id": "nested-wiring",
            "name": "the wiring and the configuration-cache classes",
            "state": "done",
            "finished": "2026-12-20T23:02:54Z"
          },
          {
            "id": "nested-changed",
            "name": "the changed integration classes",
            "state": "done",
            "finished": "2026-12-20T23:02:58Z"
          }
        ],
        "started": "2026-12-20T22:44:34Z",
        "finished": "2026-12-20T23:03:02Z",
        "report": "Real builds show each check passing and failing: the Java floor with the JVM library plugin and with the Kotlin plugin alone, a logging backend shipped, kept to the tests and barred by the library, the strict pins, a snapshot that stops a publication and the release tag in its three forms, and an umbrella's two jars. Further builds show the checks joining check and every publication, isolated projects, a check skipped by name without building its dependency, and the configuration cache reused with another tag that the check sees. The integration set now reads the catalog's versions. The floor and release-metadata checks turned out to run and pass where the API reference fails, since the module metadata does not wait for it."
      },
      {
        "id": "prose",
        "name": "The documents",
        "state": "done",
        "rows": [
          "prose"
        ],
        "brief": "The README, the changelog and the contributor guide say what the checks do and how a library sets them",
        "kind": "work",
        "steps": [
          {
            "id": "prose-readme",
            "name": "the README",
            "state": "done",
            "finished": "2026-12-20T23:03:21Z"
          },
          {
            "id": "prose-changelog",
            "name": "the CHANGELOG",
            "state": "done",
            "finished": "2026-12-20T23:03:25Z"
          },
          {
            "id": "prose-contributing",
            "name": "CONTRIBUTING",
            "state": "done",
            "finished": "2026-12-20T23:03:29Z"
          },
          {
            "id": "prose-kdoc",
            "name": "the KDoc of the public types",
            "state": "done",
            "finished": "2026-12-20T23:03:33Z"
          }
        ],
        "started": "2026-12-20T23:03:02Z",
        "finished": "2026-12-20T23:03:37Z",
        "report": "The README describes the four checks, the three blocks of checks with their settings and a sample, what turns a check off, the release tag in its three forms and its reuse of the configuration cache, and the Kotlin plugin alone with the script that compiles it for the floor; the floor's row and the JVM library plugin's note on jvmTarget name the Java-floor check. The CHANGELOG has the checks under Unreleased, CONTRIBUTING says a plugin reads JSON with Gradle's JsonSlurper, and the KDoc of the release-metadata settings names the tag's three forms. The test time waits for the repository check."
      },
      {
        "id": "verification",
        "name": "The repository check",
        "state": "done",
        "rows": [
          "checks-tests"
        ],
        "brief": "The whole build, the integration set and the API reference pass, and the run's numbers are recorded",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "./gradlew build",
            "state": "done",
            "finished": "2026-12-20T23:10:23Z"
          },
          {
            "id": "verify-integration",
            "name": "./gradlew :build-publishing:integrationTest",
            "state": "done",
            "finished": "2026-12-20T23:10:28Z"
          },
          {
            "id": "verify-docs",
            "name": "./gradlew dokkaGeneratePublicationHtml and a search of the pages for the three types",
            "state": "done",
            "finished": "2026-12-20T23:10:32Z"
          },
          {
            "id": "verify-record",
            "name": "the outcomes and the measured time recorded",
            "state": "done",
            "finished": "2026-12-20T23:10:35Z"
          }
        ],
        "started": "2026-12-20T23:03:37Z",
        "finished": "2026-12-20T23:10:39Z",
        "report": "The whole build fails at one task: Gradle's plugin validation asks each of the five task classes of the checks to say whether the build cache may store its result, with @CacheableTask or @DisableCachingByDefault, and the plan names neither, so that choice is open. Everything else passes: the API check, detekt and the module's 227 tests. The integration set passes, 63 tests in 4 minutes 49 seconds on a warm TestKit home, and the API reference holds the three new settings types with every member.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-21T01:23:34Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-20T21:08:58Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-20T21:08:58Z",
          "ended": "2026-12-20T21:29:17Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "researched",
            "at": "2026-12-20T21:30:33Z"
          },
          "detail": "No decision of the checks needs evidence from outside the repository: the four scans are made generic from KotlinBottools' own sources, and the Gradle API they rely on is checked against Gradle 9.7.1 in the plan.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-20T21:08:58Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-20T21:08:58Z"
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
              "text": "How are the settings on the checks block shaped and named?",
              "options": [
                "one nested block per check that has settings",
                "flat members on the checks type",
                "a mix: flat pins and umbrella modules, a block for the logging check alone"
              ],
              "answer": null,
              "asked": "2026-12-20T21:29:17Z",
              "answered": "2026-12-20T21:30:08Z"
            },
            {
              "text": "What is the release-tag Gradle property called?",
              "options": [
                "spartanBuild.releaseTag",
                "releaseTag",
                "spartanlabs.releaseTag",
                "spartanBuildReleaseTag"
              ],
              "answer": null,
              "asked": "2026-12-20T21:29:17Z",
              "answered": "2026-12-20T21:30:08Z"
            }
          ]
        },
        {
          "since": "2026-12-20T21:30:08Z",
          "ended": "2026-12-20T22:26:00Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-20T22:15:25Z"
          },
          "detail": "`consequences.md` records what a library meets, from the checks on `check` and before every publication to the Kotlin plugin alone failing at the default floor and the release tag's forms per invocation, with the blast radius, the three libraries that adopt the checks, the sibling units and the follow-ups.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-20T21:08:58Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-20T21:08:58Z",
                "finished": "2026-12-20T21:34:47Z",
                "report": "The slice holds against the code as built: the block `checks` is an empty shell, `check` already makes the POMs and the API reference, the publication `maven` is made after the script, and no cited line has moved."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-20T21:34:47Z",
                "finished": "2026-12-20T22:00:41Z",
                "report": "The plan holds the three blocks on `checks`, the four checks made generic from KotlinBottools', their wiring to `check` and before every publication, the lazy version read, the release tag `spartanBuild.releaseTag`, and the tests by set, in stages that end in a verification build."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-20T22:00:41Z",
                "finished": "2026-12-20T22:12:22Z",
                "report": "The check found that the plan covers the issue and meets the landed modules at every seam, corrected the reason a skipped check reports, the order one test assumed between the release-metadata check and the signing, and the place of the release tag in the framework's own release, and accepted the plan.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-20T22:12:22Z",
                "finished": "2026-12-20T22:15:25Z",
                "report": "`consequences.md` records what a library meets, from the checks on `check` and before every publication to the Kotlin plugin alone failing at the default floor and the release tag's forms per invocation, with the blast radius, the three libraries that adopt the checks, the sibling units and the follow-ups."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-20T22:15:25Z",
                "finished": "2026-12-20T22:26:00Z",
                "report": "The plan is drafted and checked against the landed units, with no open decision left."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-20T22:26:00Z",
          "ended": "2026-12-20T22:26:30Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-20T22:26:00Z"
          },
          "detail": "The plan is drafted and checked against the landed units, with no open decision left.",
          "branch": "feat/issue-9-published-output-checks"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-20T22:26:30Z",
          "ended": "2026-12-20T23:20:53Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T23:20:44Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The whole build passes now that the five check task classes are cacheable: plugin validation, the API check, detekt and the module's 228 tests. The integration set passes, 63 tests in 4 minutes 30 seconds on a warm TestKit home, and the API reference holds the three new settings types with every member.",
          "stages": [
            {
              "id": "settings",
              "name": "The settings on checks",
              "state": "done",
              "rows": [
                "checks-wiring",
                "logging-backend",
                "release-metadata",
                "umbrella-jars",
                "checks-tests"
              ],
              "brief": "The block `checks` holds the three settings blocks, with their defaults set in the plugin and the API dump regenerated",
              "kind": "work",
              "steps": [
                {
                  "id": "settings-types",
                  "name": "the types and members of ChecksSettings",
                  "state": "done",
                  "finished": "2026-12-20T22:26:46Z"
                },
                {
                  "id": "settings-conventions",
                  "name": "the conventions in the plugin",
                  "state": "done",
                  "finished": "2026-12-20T22:27:01Z"
                },
                {
                  "id": "settings-dump",
                  "name": "the regenerated API dump",
                  "state": "done",
                  "finished": "2026-12-20T22:27:20Z"
                },
                {
                  "id": "settings-tests",
                  "name": "the settings and the gating tests",
                  "state": "done",
                  "finished": "2026-12-20T22:28:25Z"
                }
              ],
              "started": "2026-12-20T22:26:30Z",
              "finished": "2026-12-20T22:28:29Z",
              "report": "The block checks holds loggingBackend, releaseMetadata and umbrellaJars, each with an Action method that runs at once; the plugin sets loggingBackend.enabled to true by convention, and the API dump holds the three new types and the six new members."
            },
            {
              "id": "scans",
              "name": "The four scans",
              "state": "done",
              "rows": [
                "java-floor",
                "logging-backend",
                "release-metadata",
                "umbrella-jars",
                "checks-tests"
              ],
              "brief": "The Java-floor, logging-backend, release-metadata and umbrella-jar scans read their inputs and report findings as data, with their tests",
              "kind": "work",
              "steps": [
                {
                  "id": "scan-floor",
                  "name": "the Java-floor scan and the floor's validation",
                  "state": "done",
                  "finished": "2026-12-20T22:29:28Z"
                },
                {
                  "id": "scan-logging",
                  "name": "the logging-backend scan",
                  "state": "done",
                  "finished": "2026-12-20T22:29:49Z"
                },
                {
                  "id": "scan-metadata",
                  "name": "the release-metadata scan and the release tag",
                  "state": "done",
                  "finished": "2026-12-20T22:30:37Z"
                },
                {
                  "id": "scan-umbrella",
                  "name": "the umbrella scan",
                  "state": "done",
                  "finished": "2026-12-20T22:31:10Z"
                },
                {
                  "id": "scan-tests",
                  "name": "the deterministic and component tests of the scans",
                  "state": "done",
                  "finished": "2026-12-20T22:34:12Z"
                }
              ],
              "started": "2026-12-20T22:28:29Z",
              "finished": "2026-12-20T22:34:16Z",
              "report": "The Java-floor, logging-backend, release-metadata and umbrella-jar scans read jars, folders and module metadata files and return their findings as data, or a failed result for a file that cannot be read; the floor is refused below 11, and the release tag is accepted as the version, as v and the version, or as the artifactId and the version."
            },
            {
              "id": "tasks",
              "name": "The five tasks",
              "state": "done",
              "rows": [
                "java-floor",
                "logging-backend",
                "release-metadata",
                "umbrella-jars",
                "checks-wiring",
                "checks-tests"
              ],
              "brief": "Each check is a task that fails with a clear message, writes a report and logs through Gradle's logger",
              "kind": "work",
              "steps": [
                {
                  "id": "tasks-helpers",
                  "name": "the shared failure and report helpers",
                  "state": "done",
                  "finished": "2026-12-20T22:35:05Z"
                },
                {
                  "id": "tasks-classes",
                  "name": "the five task classes",
                  "state": "done",
                  "finished": "2026-12-20T22:36:33Z"
                },
                {
                  "id": "tasks-tests",
                  "name": "the component tests of the tasks",
                  "state": "done",
                  "finished": "2026-12-20T22:38:48Z"
                }
              ],
              "started": "2026-12-20T22:34:16Z",
              "finished": "2026-12-20T22:38:52Z",
              "report": "The five check tasks run their scans, fail with one verification failure that lists at most twenty findings and counts the rest, fail on a file they cannot read with its path, refuse a Java floor with no value or below 11, write a one-line report when they pass and log through Gradle's logger."
            },
            {
              "id": "wiring",
              "name": "Registration and wiring",
              "state": "done",
              "rows": [
                "checks-wiring",
                "java-floor",
                "logging-backend",
                "release-metadata",
                "umbrella-jars",
                "checks-tests"
              ],
              "brief": "The checks are registered for a Kotlin/JVM module, joined to check and run before every publication, with the version read lazily",
              "kind": "work",
              "steps": [
                {
                  "id": "wiring-outputs",
                  "name": "the published outputs and the Kotlin/JVM kind",
                  "state": "done",
                  "finished": "2026-12-20T22:39:57Z"
                },
                {
                  "id": "wiring-register",
                  "name": "the registration and the joins",
                  "state": "done",
                  "finished": "2026-12-20T22:40:53Z"
                },
                {
                  "id": "wiring-plugin",
                  "name": "the call in the plugin",
                  "state": "done",
                  "finished": "2026-12-20T22:41:07Z"
                },
                {
                  "id": "wiring-tests",
                  "name": "the registration and gating tests",
                  "state": "done",
                  "finished": "2026-12-20T22:44:30Z"
                }
              ],
              "started": "2026-12-20T22:38:52Z",
              "finished": "2026-12-20T22:44:34Z",
              "report": "The five checks are registered for every Kotlin/JVM module with the publishing plugin, the floor and release-metadata checks join check always, the logging and umbrella checks by their settings, the release-metadata check runs before every publication, and the version is read from the publication maven when the task graph is ready. Gradle's plugin validation asks each check's task class to say whether the build cache may store its result, which the plan leaves open, so validatePlugins fails until that is decided; the module's other checks pass."
            },
            {
              "id": "nested-builds",
              "name": "The nested-build tests",
              "state": "done",
              "rows": [
                "checks-tests"
              ],
              "brief": "Real builds show each check passing and failing, the wiring, and a build reused from the configuration cache",
              "kind": "work",
              "steps": [
                {
                  "id": "nested-build-script",
                  "name": "the build-script inputs of the integration set",
                  "state": "done",
                  "finished": "2026-12-20T22:44:56Z"
                },
                {
                  "id": "nested-checks",
                  "name": "the four check classes",
                  "state": "done",
                  "finished": "2026-12-20T23:02:50Z"
                },
                {
                  "id": "nested-wiring",
                  "name": "the wiring and the configuration-cache classes",
                  "state": "done",
                  "finished": "2026-12-20T23:02:54Z"
                },
                {
                  "id": "nested-changed",
                  "name": "the changed integration classes",
                  "state": "done",
                  "finished": "2026-12-20T23:02:58Z"
                }
              ],
              "started": "2026-12-20T22:44:34Z",
              "finished": "2026-12-20T23:03:02Z",
              "report": "Real builds show each check passing and failing: the Java floor with the JVM library plugin and with the Kotlin plugin alone, a logging backend shipped, kept to the tests and barred by the library, the strict pins, a snapshot that stops a publication and the release tag in its three forms, and an umbrella's two jars. Further builds show the checks joining check and every publication, isolated projects, a check skipped by name without building its dependency, and the configuration cache reused with another tag that the check sees. The integration set now reads the catalog's versions. The floor and release-metadata checks turned out to run and pass where the API reference fails, since the module metadata does not wait for it."
            },
            {
              "id": "prose",
              "name": "The documents",
              "state": "done",
              "rows": [
                "prose"
              ],
              "brief": "The README, the changelog and the contributor guide say what the checks do and how a library sets them",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-readme",
                  "name": "the README",
                  "state": "done",
                  "finished": "2026-12-20T23:03:21Z"
                },
                {
                  "id": "prose-changelog",
                  "name": "the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-20T23:03:25Z"
                },
                {
                  "id": "prose-contributing",
                  "name": "CONTRIBUTING",
                  "state": "done",
                  "finished": "2026-12-20T23:03:29Z"
                },
                {
                  "id": "prose-kdoc",
                  "name": "the KDoc of the public types",
                  "state": "done",
                  "finished": "2026-12-20T23:03:33Z"
                }
              ],
              "started": "2026-12-20T23:03:02Z",
              "finished": "2026-12-20T23:03:37Z",
              "report": "The README describes the four checks, the three blocks of checks with their settings and a sample, what turns a check off, the release tag in its three forms and its reuse of the configuration cache, and the Kotlin plugin alone with the script that compiles it for the floor; the floor's row and the JVM library plugin's note on jvmTarget name the Java-floor check. The CHANGELOG has the checks under Unreleased, CONTRIBUTING says a plugin reads JSON with Gradle's JsonSlurper, and the KDoc of the release-metadata settings names the tag's three forms. The test time waits for the repository check."
            },
            {
              "id": "verification",
              "name": "The repository check",
              "state": "done",
              "rows": [
                "checks-tests"
              ],
              "brief": "The whole build, the integration set and the API reference pass, and the run's numbers are recorded",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "./gradlew build",
                  "state": "done",
                  "finished": "2026-12-20T23:10:23Z"
                },
                {
                  "id": "verify-integration",
                  "name": "./gradlew :build-publishing:integrationTest",
                  "state": "done",
                  "finished": "2026-12-20T23:10:28Z"
                },
                {
                  "id": "verify-docs",
                  "name": "./gradlew dokkaGeneratePublicationHtml and a search of the pages for the three types",
                  "state": "done",
                  "finished": "2026-12-20T23:10:32Z"
                },
                {
                  "id": "verify-record",
                  "name": "the outcomes and the measured time recorded",
                  "state": "done",
                  "finished": "2026-12-20T23:10:35Z"
                }
              ],
              "started": "2026-12-20T23:03:37Z",
              "finished": "2026-12-20T23:10:39Z",
              "report": "The whole build fails at one task: Gradle's plugin validation asks each of the five task classes of the checks to say whether the build cache may store its result, with @CacheableTask or @DisableCachingByDefault, and the plan names neither, so that choice is open. Everything else passes: the API check, detekt and the module's 227 tests. The integration set passes, 63 tests in 4 minutes 49 seconds on a warm TestKit home, and the API reference holds the three new settings types with every member.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-20T23:20:53Z",
          "ended": "2026-12-20T23:30:08Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T23:20:53Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T23:30:08Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/9-published-output-checks/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": null,
          "ended": "2026-12-20T23:45:22Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T23:30:08Z",
            "note": "Quality Review 1: changes-requested"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-20",
              "at": "2026-12-20T23:45:22Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "startUnrecorded": true,
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/9-published-output-checks/949b5d33/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-20T23:30:08Z",
          "ended": "2026-12-20T23:45:22Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T23:30:08Z",
            "note": "Quality Review 1: changes-requested"
          },
          "detail": "Quality Review 1: changes requested, 3 findings (1 minor, 2 other; 2 test, 1 code); a Correction, then the next review.",
          "remediation": {
            "pass": 1,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T23:30:08Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 2
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/9-published-output-checks/ca070e8d/tests/index.html"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-20T23:45:22Z",
          "ended": "2026-12-21T01:02:55Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-21T01:01:21Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-20T23:47:30Z",
                "finished": "2026-12-21T00:23:30Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-21T00:23:30Z",
                "finished": "2026-12-21T00:53:30Z"
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-21T00:23:30Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "finished": "2026-12-21T00:53:30Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-21T00:53:30Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-21T00:53:30Z",
                "finished": "2026-12-21T00:58:24Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-21T00:58:24Z",
                "finished": "2026-12-21T01:01:21Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-21T01:02:55Z",
          "ended": "2026-12-21T01:03:32Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-21T01:02:55Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-21T01:03:32Z",
          "ended": "2026-12-21T01:23:34Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-21T01:13:34Z"
          },
          "detail": "Landed in PR #47."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-20",
        "at": "2026-12-20T23:30:08Z",
        "findings": {
          "test": 2,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 2
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/9-published-output-checks/ca070e8d/tests/index.html"
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-20",
        "at": "2026-12-20T23:45:22Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "startUnrecorded": true,
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/9-published-output-checks/949b5d33/tests/index.html"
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
        "text": "How are the settings on the checks block shaped and named?",
        "options": [
          "one nested block per check that has settings",
          "flat members on the checks type",
          "a mix: flat pins and umbrella modules, a block for the logging check alone"
        ],
        "answer": null,
        "asked": "2026-12-20T21:29:17Z",
        "answered": "2026-12-20T21:30:08Z"
      },
      {
        "step": "plan",
        "text": "What is the release-tag Gradle property called?",
        "options": [
          "spartanBuild.releaseTag",
          "releaseTag",
          "spartanlabs.releaseTag",
          "spartanBuildReleaseTag"
        ],
        "answer": null,
        "asked": "2026-12-20T21:29:17Z",
        "answered": "2026-12-20T21:30:08Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-20T21:29:17Z",
        "ended": "2026-12-20T21:30:08Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-20T23:47:30Z",
          "finished": "2026-12-21T00:23:30Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-21T00:23:30Z",
          "finished": "2026-12-21T00:53:30Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-21T00:23:30Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "finished": "2026-12-21T00:53:30Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-21T00:53:30Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-21T00:53:30Z",
          "finished": "2026-12-21T00:58:24Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-21T00:58:24Z",
          "finished": "2026-12-21T01:01:21Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-20",
      "ref": "../architecture.md#66-the-published-output-checks-build-publishing",
      "note": "The parent's design of the published-output checks and its research on the libraries' copies of them, checked against the code at the baseline: the publishing plugin attaches the block `checks` as an empty shell, `check` generates only the POMs and the API reference, and no task of the framework runs before a publication. The landed publishing plugin hands this unit the library's publication, created after the script has run, and the order its `afterEvaluate` actions run in."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit seventh in the landing order, after the publishing plugin, with the four checks of its section 6.6, the settings rule of its section 6.3 on a list the framework keeps of its own, and the alternatives its section 10 weighed."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "A plan in seven stages, the settings, the four scans, the five tasks, the registration and wiring, the nested-build tests, the documents and a verification, with no question open. The two questions put at the plan were answered, and the plan takes one nested block on `checks` for each check that has settings and the property `spartanBuild.releaseTag`. Its check corrected the reason a skipped check reports, the order one test assumed between the release-metadata check and the signing, and the place of the release tag in the framework's own release. No version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-21",
      "ref": "PR #47",
      "note": "merged as 96a55d3"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (two questions about the checks' settings: how the settings on the checks block are shaped and named, and what the release-tag Gradle property is called)"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The slice holds against the code as built: the block `checks` is an empty shell, `check` already makes the POMs and the API reference, the publication `maven` is made after the script, and no cited line has moved."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan holds the three blocks on `checks`, the four checks made generic from KotlinBottools', their wiring to `check` and before every publication, the lazy version read, the release tag `spartanBuild.releaseTag`, and the tests by set, in stages that end in a verification build."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check found that the plan covers the issue and meets the landed modules at every seam, corrected the reason a skipped check reports, the order one test assumed between the release-metadata check and the signing, and the place of the release tag in the framework's own release, and accepted the plan."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — `consequences.md` records what a library meets, from the checks on `check` and before every publication to the Kotlin plugin alone failing at the default floor and the release tag's forms per invocation, with the blast radius, the three libraries that adopt the checks, the sibling units and the follow-ups."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Branch `feat/issue-9-published-output-checks` cut; implementation starts at settings"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "settings done; scans current: The four scans"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "scans done; tasks current: The five tasks"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "tasks done; wiring current: Registration and wiring"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "wiring done; nested-builds current: The nested-build tests"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "nested-builds done; prose current: The documents"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "prose done; verification current: The repository check"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: changes requested, 3 findings (1 minor, 2 other; 2 test, 1 code)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-20",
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
      "label": "Landed in PR #47, merge 96a55d3",
      "ref": "PR #47"
    }
  ],
  "rows": [
    {
      "id": "java-floor",
      "group": "Code",
      "name": "The Java-floor check",
      "system": "published-output-checks",
      "where": "build-publishing/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the framework checks a publication against the Java floor. The floor is a setting on `spartanBuild`, the block `checks` holds no setting, and the libraries' two copies of the check differ: KotlinBottools' lets a module with no source pass, and WebTools' fails any jar without a class.",
        "evidence": [
          "`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:46` — the floor, a setting on `spartanBuild`",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt:8-18` — the settings of the checks, with none yet",
          "#1's `research/codebase-blast-radius.md:180-184` — KotlinBottools' copy adds a `sources` input so a module with no source passes, where WebTools' fails whenever the jars hold no class, and the check's inputs are passed in rather than found by task name",
          "#1's `architecture.md:522-523` — the design takes KotlinBottools' form"
        ],
        "source": "../architecture.md §6.6",
        "link": "../architecture.md#66-the-published-output-checks-build-publishing"
      },
      "options": [
        {
          "id": "kotlinbottools-floor-form",
          "name": "KotlinBottools' Java-floor check, with the module's sources as an input",
          "summary": "A pure scan of the jars, the module metadata and the runtime classpath against the floor set on `spartanBuild`, inside `verifyJavaFloor`, on by default.",
          "verdict": "accepted",
          "why": "Of the two copies it is the generic one: a module with no source of its own passes it.",
          "source": "../architecture.md §6.6",
          "link": "../architecture.md#66-the-published-output-checks-build-publishing"
        },
        {
          "id": "webtools-floor-form",
          "name": "WebTools' Java-floor check, which fails any jar without a class",
          "summary": "The same scan without the sources input.",
          "verdict": "declined",
          "why": "A module with no source of its own would fail it, where KotlinBottools' form lets it pass.",
          "source": "../architecture.md §6.6",
          "link": "../architecture.md#66-the-published-output-checks-build-publishing"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyJavaFloor` checks the module's jars, the module metadata of the publication `maven` and the resolved runtime classpath against the Java floor.",
            "ref": "plan.md#52-the-java-floor-check",
            "excerpt": {
              "ref": "plan.md#52-the-java-floor-check",
              "heading": "5.2 The Java-floor check",
              "paragraph": "Source: `JavaFloorScan.kt` and `VerifyJavaFloor.kt` of KotlinBottools. The scan bodies (`classFiles`, `moduleMetadata`, the header reading, the multi-release exclusion and the library-variant rule) are unchanged.",
              "hash": "878cee2954dd"
            }
          },
          {
            "text": "The floor is `spartanBuild.javaFloor`, wired to the task as an optional input.",
            "ref": "plan.md#52-the-java-floor-check",
            "excerpt": {
              "ref": "plan.md#52-the-java-floor-check",
              "heading": "5.2 The Java-floor check",
              "paragraph": "Source: `JavaFloorScan.kt` and `VerifyJavaFloor.kt` of KotlinBottools. The scan bodies (`classFiles`, `moduleMetadata`, the header reading, the multi-release exclusion and the library-variant rule) are unchanged.",
              "hash": "878cee2954dd"
            }
          },
          {
            "text": "The task's action refuses a floor below 11, and an unset floor, before it checks anything.",
            "ref": "plan.md#52-the-java-floor-check",
            "excerpt": {
              "ref": "plan.md#52-the-java-floor-check",
              "heading": "5.2 The Java-floor check",
              "paragraph": "Source: `JavaFloorScan.kt` and `VerifyJavaFloor.kt` of KotlinBottools. The scan bodies (`classFiles`, `moduleMetadata`, the header reading, the multi-release exclusion and the library-variant rule) are unchanged.",
              "hash": "878cee2954dd"
            }
          },
          {
            "text": "A module with no source file passes with a count of zero, as KotlinBottools' form does.",
            "ref": "plan.md#52-the-java-floor-check",
            "excerpt": {
              "ref": "plan.md#52-the-java-floor-check",
              "heading": "5.2 The Java-floor check",
              "paragraph": "Source: `JavaFloorScan.kt` and `VerifyJavaFloor.kt` of KotlinBottools. The scan bodies (`classFiles`, `moduleMetadata`, the header reading, the multi-release exclusion and the library-variant rule) are unchanged.",
              "hash": "878cee2954dd"
            }
          },
          {
            "text": "The check has no off switch.",
            "ref": "plan.md#51-the-settings-on-checks",
            "excerpt": {
              "ref": "plan.md#51-the-settings-on-checks",
              "heading": "5.1 The settings on `checks`",
              "paragraph": "`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a `@get:Nested` abstract member and a method that takes an `Action` and runs it at once.",
              "hash": "16c94796e43e"
            }
          },
          {
            "text": "A module with the Kotlin plugin alone passes once its script sets Kotlin's `jvmTarget` and the Java release to the floor.",
            "ref": "plan.md#512-the-kotlin-plugin-alone",
            "excerpt": {
              "ref": "plan.md#512-the-kotlin-plugin-alone",
              "heading": "5.12 The Kotlin plugin alone",
              "paragraph": "The checks are registered for a Kotlin/JVM module whether or not the JVM library plugin is applied: they react to `org.jetbrains.kotlin.jvm`, as the POM and the API reference do. With the Kotlin plugin alone at the default floor of 11, Kotlin compiles at the toolchain's release (21), so the class files are of major 65 and the metadata's `org.gradle.jvm.version` is 21, and `verifyJavaFloor` fails `check` with findings that name the jar's entries and the variants. That is the check doing its job (#7's consequences): the script sets Kotlin's `jvmTarget` and the Java release to the floor, as the …",
              "hash": "48cbd435201c"
            }
          }
        ],
        "defense": "KotlinBottools' scan bodies move unchanged, so the check keeps the form in which a module with no source of its own passes. The floor is the library's own setting, refused in the task's action, where no stored provider can end the build, and a module with the Kotlin plugin alone, which nothing else checks against the floor, is held to it too.",
        "steps": [
          {
            "id": "scan-floor",
            "what": "Port the Java-floor scan, and add `requireJavaFloor`, which refuses a floor below 11 and a floor with no value.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt"
            ],
            "check": "`JavaFloorScanDeterministicTest` and `JavaFloorScanComponentTest` pass",
            "link": "plan.md#66-mjavafloorscankt-mverifyjavafloorkt-new-from-kotlinbottools-javafloorscankt-verifyjavafloorkt"
          },
          {
            "id": "tasks-classes",
            "what": "Write `VerifyJavaFloor`, whose action validates the floor first and fails once for every finding.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt"
            ],
            "check": "`VerifyJavaFloorComponentTest` passes",
            "link": "plan.md#66-mjavafloorscankt-mverifyjavafloorkt-new-from-kotlinbottools-javafloorscankt-verifyjavafloorkt"
          }
        ],
        "tests": [
          "deterministic — `JavaFloorScanDeterministicTest`, new: the class-file major of a floor, class headers and module metadata at, above and below the floor, and `requireJavaFloor` refusing no value and 8 to 10",
          "component — `JavaFloorScanComponentTest`, new: real jars, a truncated jar, a missing file and a folder tree on disk",
          "component — `VerifyJavaFloorComponentTest`, new: the task's action, its failures by kind with their texts, a module with no source passing with zero and the stale report gone after a failure",
          "integration — `JavaFloorCheckIntegrationTest`, new: a library at floor 17 passing, a dependency above the floor failing, and the Kotlin plugin alone failing at the default floor, passing at `jvmTarget` and `release` 11, and refusing a floor of 9 and an unset one"
        ],
        "risks": [
          "A module with the Kotlin plugin alone fails `check` at the default floor until its script sets Kotlin's `jvmTarget` and the Java release to the floor; that is the intended outcome, and the README says so."
        ],
        "source": "plan.md §5.2, §5.12, §6.6",
        "link": "plan.md#52-the-java-floor-check"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "`verifyJavaFloor` was registered on the module's jar, the module metadata of the publication `maven` and the resolved runtime classpath, and checks each against the Java floor; its task class is `@CacheableTask`, so its result can come from the build cache.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "as-planned",
            "text": "The floor was wired from `spartanBuild.javaFloor` to the task's optional input."
          },
          {
            "state": "as-planned",
            "text": "The task's action refuses an unset floor and a floor below 11 before it checks anything."
          },
          {
            "state": "as-planned",
            "text": "A module with no source file passes with a count of zero: the task takes the module's Kotlin sources as an input and does not fail an empty jar when there are none."
          },
          {
            "state": "as-planned",
            "text": "The check joins `check` always, with no setting that takes it off."
          },
          {
            "state": "as-planned",
            "text": "The check is registered on a module with the Kotlin plugin alone as on a JVM library, and reads the class files that the script's `jvmTarget` and Java release produce."
          }
        ],
        "changes": [
          {
            "what": "The check's task class is `@CacheableTask`, so Gradle's build cache may hold its result.",
            "why": "Gradle's plugin validation asks each task class to say whether the build cache may store its result, and the plan gave the tasks' inputs and outputs without saying it.",
            "when": "Stage verification",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "logging-backend",
      "group": "Code",
      "name": "The logging-backend check",
      "system": "published-output-checks",
      "where": "build-publishing/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the framework keeps a logging backend off a published module's runtime classpath. Only KotlinBottools has the check, and its setting of barred modules holds the default list itself, so a library that sets it replaces the list, and on Gradle 9.7.1 an `add` to a property that holds only a convention discards it.",
        "evidence": [
          "#1's `research/codebase-blast-radius.md:148` — the check is KotlinBottools' alone; WebTools, MyGameTools and GeneralTools publish no backend and have no check",
          "#1's `research/codebase-blast-radius.md:188-199` — `barredModules`, a set with a default of 16 modules, and a setting that replaces the list differs from one that adds to it",
          "#1's `architecture.md:164-169` — `add` on a collection property that holds only a convention discards the convention, and `append` is not public on Gradle 9.7.1",
          "#1's `research/README.md:175` — on by default; a library can switch it off and name further modules it bars"
        ],
        "source": "../architecture.md §6.6",
        "link": "../architecture.md#66-the-published-output-checks-build-publishing"
      },
      "options": [
        {
          "id": "framework-list-inside",
          "name": "The framework's barred modules inside the check, the setting holding a library's additions",
          "summary": "`verifyNoLoggingBackend`, on by default; a library can switch it off and name further modules it bars, and the check combines its additions with the framework's list.",
          "verdict": "accepted",
          "why": "No setting holds the framework's list, so no way of setting it drops that list silently.",
          "source": "../architecture.md §6.3",
          "link": "../architecture.md#63-the-base-plugin-build-base"
        },
        {
          "id": "default-list-in-setting",
          "name": "A default list inside a collection setting, with `append` documented",
          "summary": "The framework's barred modules as the setting's default, extended by `append`.",
          "verdict": "declined",
          "why": "A library that wrote `add` would silently check against none of the framework's barred modules; keeping the framework's list out of the setting removes the mistake.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyNoLoggingBackend` fails on an slf4j provider or binder in a jar of `runtimeClasspath`, and on a barred module there.",
            "ref": "plan.md#53-the-logging-backend-check",
            "excerpt": {
              "ref": "plan.md#53-the-logging-backend-check",
              "heading": "5.3 The logging-backend check",
              "paragraph": "Source: `LoggingBackendScan.kt` and `VerifyNoLoggingBackend.kt`. The detection (the slf4j 2 provider file and the slf4j 1 binder class, each also under `META-INF/versions/<n>/`; a barred module by `group:module`) and the finding lines are unchanged.",
              "hash": "e44768a4a125"
            }
          },
          {
            "text": "The framework's 16 barred modules stay inside the check and are never a setting's default.",
            "ref": "plan.md#51-the-settings-on-checks",
            "excerpt": {
              "ref": "plan.md#51-the-settings-on-checks",
              "heading": "5.1 The settings on `checks`",
              "paragraph": "`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a `@get:Nested` abstract member and a method that takes an `Action` and runs it at once.",
              "hash": "16c94796e43e"
            }
          },
          {
            "text": "`checks.loggingBackend.additionalBarredModules` adds modules to the framework's list and never replaces it.",
            "ref": "plan.md#53-the-logging-backend-check",
            "excerpt": {
              "ref": "plan.md#53-the-logging-backend-check",
              "heading": "5.3 The logging-backend check",
              "paragraph": "Source: `LoggingBackendScan.kt` and `VerifyNoLoggingBackend.kt`. The detection (the slf4j 2 provider file and the slf4j 1 binder class, each also under `META-INF/versions/<n>/`; a barred module by `group:module`) and the finding lines are unchanged.",
              "hash": "e44768a4a125"
            }
          },
          {
            "text": "`checks.loggingBackend.enabled`, `true` by convention, takes the check off `check` when it is `false`.",
            "ref": "plan.md#51-the-settings-on-checks",
            "excerpt": {
              "ref": "plan.md#51-the-settings-on-checks",
              "heading": "5.1 The settings on `checks`",
              "paragraph": "`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a `@get:Nested` abstract member and a method that takes an `Action` and runs it at once.",
              "hash": "16c94796e43e"
            }
          },
          {
            "text": "The check reads `runtimeClasspath` and never `testRuntimeClasspath`, so a backend in `testRuntimeOnly` passes.",
            "ref": "plan.md#53-the-logging-backend-check",
            "excerpt": {
              "ref": "plan.md#53-the-logging-backend-check",
              "heading": "5.3 The logging-backend check",
              "paragraph": "Source: `LoggingBackendScan.kt` and `VerifyNoLoggingBackend.kt`. The detection (the slf4j 2 provider file and the slf4j 1 binder class, each also under `META-INF/versions/<n>/`; a barred module by `group:module`) and the finding lines are unchanged.",
              "hash": "e44768a4a125"
            }
          }
        ],
        "defense": "No setting holds the framework's list, so no way of setting it drops a barred module silently: a library can only add to the list or take the check off `check`. Reading `runtimeClasspath` alone keeps the logback the base plugin puts on the tests' runtime from failing every library.",
        "steps": [
          {
            "id": "scan-logging",
            "what": "Port the logging-backend scan, with `barredModules(additions)` combining the framework's 16 modules with a library's additions.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/LoggingBackendScan.kt"
            ],
            "check": "`LoggingBackendScanDeterministicTest` and `LoggingBackendScanComponentTest` pass",
            "link": "plan.md#67-mloggingbackendscankt-mverifynologgingbackendkt-new-from-loggingbackendscankt-verifynologgingbackendkt"
          },
          {
            "id": "tasks-classes",
            "what": "Write `VerifyNoLoggingBackend`, which reads the files and coordinates of `runtimeClasspath` and combines the barred list once.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyNoLoggingBackend.kt"
            ],
            "check": "`VerifyNoLoggingBackendComponentTest` passes",
            "link": "plan.md#67-mloggingbackendscankt-mverifynologgingbackendkt-new-from-loggingbackendscankt-verifynologgingbackendkt"
          }
        ],
        "tests": [
          "deterministic — `LoggingBackendScanDeterministicTest`, new: the framework's 16 modules always barred, the union of the additions never dropping one, and the slf4j provider file and binder class found with and without a versioned folder",
          "component — `LoggingBackendScanComponentTest`, new: jars on disk with and without a provider file, and an unreadable file",
          "component — `VerifyNoLoggingBackendComponentTest`, new: a provider file, a barred module and an addition each failing, the additions combined with the 16",
          "integration — `LoggingBackendCheckIntegrationTest`, new: `logback-classic` in `implementation` failing and in `testRuntimeOnly` passing, an added barred module failing, and the check switched off left out of `check` and skipped by name",
          "integration — `LoggingBackendRegistrationIntegrationTest`, new: a project dependency and a file dependency reaching the task, a file with no coordinates checked by content"
        ],
        "risks": [
          "The samples resolve `logback-classic` from Maven Central (assumption A6); where they cannot, the test writes a jar into the workspace and the barred-list tests use the Kotlin standard library's own coordinates."
        ],
        "source": "plan.md §5.3, §5.8, §6.7",
        "link": "plan.md#53-the-logging-backend-check"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "`verifyNoLoggingBackend` was registered on the jars of `runtimeClasspath` with the coordinates of the modules they come from, and fails on an slf4j provider or binder and on a barred module; its task class is `@CacheableTask`, so its result can come from the build cache.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "as-planned",
            "text": "The framework's 16 barred modules stayed in the check's scan, and no setting defaults to them."
          },
          {
            "state": "as-planned",
            "text": "`checks.loggingBackend.additionalBarredModules` was wired to the task and is added to the framework's list, never replacing it."
          },
          {
            "state": "as-planned",
            "text": "`checks.loggingBackend.enabled`, `true` by the plugin's convention, keeps the check on `check`; at `false` the check leaves `check` and is skipped with its reason when run by name."
          },
          {
            "state": "as-planned",
            "text": "The check reads `runtimeClasspath` alone, never `testRuntimeClasspath`, so a backend in `testRuntimeOnly` passes."
          }
        ],
        "changes": [
          {
            "what": "The check's task class is `@CacheableTask`, so Gradle's build cache may hold its result.",
            "why": "Gradle's plugin validation asks each task class to say whether the build cache may store its result, and the plan gave the tasks' inputs and outputs without saying it.",
            "when": "Stage verification",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "release-metadata",
      "group": "Code",
      "name": "The release-metadata check and the release tag",
      "system": "published-output-checks",
      "where": "build-publishing/",
      "gap": {
        "kind": "debt",
        "summary": "KotlinBottools' release-metadata check is tied to it. It reads the version eagerly, when the task is registered, and the release tag from the Gradle property `bottools.releaseTag`, and it takes the tag as the version with or without a leading `v`, where a repository whose modules carry their own versions tags each as `<artifactId>-<version>`.",
        "evidence": [
          "#1's `architecture.md:107-108` — the registration reads the version eagerly (`BotToolsBuild.kt:255`) and the Gradle property `bottools.releaseTag` (`:256`)",
          "#1's `research/codebase-blast-radius.md:203-216` — the check's inputs and rules, the tag with or without a leading `v` equal to the version, and what is KotlinBottools' own: the property's name and the strict pins",
          "#1's `architecture.md:185-187` — a repository whose modules carry their own versions is tagged once per module as `<artifactId>-<version>`",
          "#1's `architecture.md:989` — the release-tag property's name is the owning unit's to settle"
        ],
        "source": "../architecture.md §6.6",
        "link": "../architecture.md#66-the-published-output-checks-build-publishing"
      },
      "options": [
        {
          "id": "generic-release-tag",
          "name": "One generic release-tag property in three forms, the version read lazily",
          "summary": "`verifyReleasableMetadata`, on by default, the strict pins a setting; the tag accepted as the version, as the version with a leading `v`, or as `<artifactId>-<version>`, and a build that passes no tag checked without one.",
          "verdict": "accepted",
          "why": "The three forms are the ones the organization's release tags take, the property's name is the same in every library, and the version checked is the one the module publishes at.",
          "source": "../architecture.md §6.6",
          "link": "../architecture.md#66-the-published-output-checks-build-publishing"
        },
        {
          "id": "gradle-properties-as-settings",
          "name": "Gradle properties as the settings",
          "summary": "The checks' settings, the strict pins among them, read from Gradle properties as the release tag is.",
          "verdict": "declined",
          "why": "They are untyped, and every name would become a Stable Core string; the release tag stays the one input external by nature.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyReleasableMetadata` checks the module metadata of the publication `maven` by KotlinBottools' rules: its version, the strict pins, and no snapshot at a release version.",
            "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
            "excerpt": {
              "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
              "heading": "5.4 The release-metadata check and the release tag",
              "paragraph": "Source: `ReleasableMetadataScan.kt` and `VerifyReleasableMetadata.kt`. The rules are KotlinBottools':",
              "hash": "211e69f8de72"
            }
          },
          {
            "text": "The strict pins are the setting `checks.releaseMetadata.strictPins`, whose values may be providers.",
            "ref": "plan.md#51-the-settings-on-checks",
            "excerpt": {
              "ref": "plan.md#51-the-settings-on-checks",
              "heading": "5.1 The settings on `checks`",
              "paragraph": "`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a `@get:Nested` abstract member and a method that takes an `Action` and runs it at once.",
              "hash": "16c94796e43e"
            }
          },
          {
            "text": "The release tag comes from the Gradle property `spartanBuild.releaseTag`, a Stable Core name.",
            "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
            "excerpt": {
              "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
              "heading": "5.4 The release-metadata check and the release tag",
              "paragraph": "Source: `ReleasableMetadataScan.kt` and `VerifyReleasableMetadata.kt`. The rules are KotlinBottools':",
              "hash": "211e69f8de72"
            }
          },
          {
            "text": "A tag passes as the version, as `v` and the version, or as `<artifactId>-<version>`.",
            "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
            "excerpt": {
              "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
              "heading": "5.4 The release-metadata check and the release tag",
              "paragraph": "Source: `ReleasableMetadataScan.kt` and `VerifyReleasableMetadata.kt`. The rules are KotlinBottools':",
              "hash": "211e69f8de72"
            }
          },
          {
            "text": "An empty tag fails the check.",
            "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
            "excerpt": {
              "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
              "heading": "5.4 The release-metadata check and the release tag",
              "paragraph": "Source: `ReleasableMetadataScan.kt` and `VerifyReleasableMetadata.kt`. The rules are KotlinBottools':",
              "hash": "211e69f8de72"
            }
          },
          {
            "text": "With no tag, the metadata is checked without one.",
            "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
            "excerpt": {
              "ref": "plan.md#54-the-release-metadata-check-and-the-release-tag",
              "heading": "5.4 The release-metadata check and the release tag",
              "paragraph": "Source: `ReleasableMetadataScan.kt` and `VerifyReleasableMetadata.kt`. The rules are KotlinBottools':",
              "hash": "211e69f8de72"
            }
          },
          {
            "text": "The check has no off switch.",
            "ref": "plan.md#51-the-settings-on-checks",
            "excerpt": {
              "ref": "plan.md#51-the-settings-on-checks",
              "heading": "5.1 The settings on `checks`",
              "paragraph": "`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a `@get:Nested` abstract member and a method that takes an `Action` and runs it at once.",
              "hash": "16c94796e43e"
            }
          }
        ],
        "defense": "The rules stay KotlinBottools', while the tag's property takes a name that is the same in every library and a third form for a repository that tags each module. The version is read from the publication when the task graph is built, which removes the order dependence of the eager read: a version a script sets late is the one checked.",
        "steps": [
          {
            "id": "scan-metadata",
            "what": "Port the release-metadata scan, with the tag checked inside it and `tagViolation` taking the third form, `<artifactId>-<version>`.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ReleasableMetadataScan.kt"
            ],
            "check": "`ReleasableMetadataScanDeterministicTest` and `ReleasableMetadataScanComponentTest` pass",
            "link": "plan.md#68-mreleasablemetadatascankt-mverifyreleasablemetadatakt-new-from-releasablemetadatascankt-verifyreleasablemetadatakt"
          },
          {
            "id": "tasks-classes",
            "what": "Write `VerifyReleasableMetadata`, whose tag is the provider of `spartanBuild.releaseTag` and whose version is the publication's, both read lazily.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyReleasableMetadata.kt"
            ],
            "check": "`VerifyReleasableMetadataComponentTest` passes",
            "link": "plan.md#68-mreleasablemetadatascankt-mverifyreleasablemetadatakt-new-from-releasablemetadatascankt-verifyreleasablemetadatakt"
          }
        ],
        "tests": [
          "deterministic — `ReleasableMetadataScanDeterministicTest`, new: the version, a snapshot asked for at a release and at a snapshot version, the strict pins, and every form of the tag, the empty tag and `vv1.0.0` among them",
          "component — `ReleasableMetadataScanComponentTest`, new: metadata files on disk, the third form read from `component.module`, and a file without one",
          "component — `VerifyReleasableMetadataComponentTest`, new: each rule failing, the tag's three forms passing, a wrong and an empty tag failing, no tag passing",
          "integration — `ReleasableMetadataIntegrationTest`, new: a strict pin passing and a required one failing, a snapshot at a release version stopping the publication to Maven Local, and the tag's forms",
          "integration — `ConfigurationCacheReuseIntegrationTest`, new: a build reused from the configuration cache with another release tag, which the check sees"
        ],
        "risks": [
          "A tag of the form `<artifactId>-<version>` passes only a run of that module's check; a whole-build run takes the version or `v` and the version.",
          "A renamed property would drop the tag from the check without a failure; `ChecksNamesGatingTest` locks its name.",
          "Assumption A3, that the tag is no configuration-cache input: the test asserts the tag's effect whichever way Gradle treats it, and the README's sentence on reuse goes where it is false."
        ],
        "source": "plan.md §5.4, §5.7, §6.8",
        "link": "plan.md#54-the-release-metadata-check-and-the-release-tag"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "`verifyReleasableMetadata` was registered on the module metadata of the publication `maven` and its version, and checks the version, the strict pins and no snapshot at a release version; its task class is `@CacheableTask`, so its result can come from the build cache.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "as-planned",
            "text": "`checks.releaseMetadata.strictPins` was wired to the task's input, its values able to be providers."
          },
          {
            "state": "as-planned",
            "text": "The release tag is read from the Gradle property `spartanBuild.releaseTag`."
          },
          {
            "state": "as-planned",
            "text": "A tag passes as the version, as `v` and the version, or as `<artifactId>-<version>`."
          },
          {
            "state": "as-planned",
            "text": "An empty tag fails the check."
          },
          {
            "state": "as-planned",
            "text": "With the property unset, the task's optional tag stays empty and the metadata is checked without one."
          },
          {
            "state": "as-planned",
            "text": "The check joins `check` always, with no setting that takes it off."
          }
        ],
        "changes": [
          {
            "what": "The check's task class is `@CacheableTask`, so Gradle's build cache may hold its result.",
            "why": "Gradle's plugin validation asks each task class to say whether the build cache may store its result, and the plan gave the tasks' inputs and outputs without saying it.",
            "when": "Stage verification",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "umbrella-jars",
      "group": "Code",
      "name": "The umbrella-jar checks",
      "system": "published-output-checks",
      "where": "build-publishing/",
      "gap": {
        "kind": "debt",
        "summary": "The umbrella checks are two libraries' own. KotlinBottools derives what an umbrella's sources and javadoc jars must hold from its modules' real sources, while MyGameTools guards its jars with fixed counts and package names written inline in its umbrella script.",
        "evidence": [
          "#1's `research/codebase-blast-radius.md:150` — KotlinBottools' two tasks and their scan, registered in its umbrella script, and MyGameTools' two inline in `gametools/build.gradle.kts`",
          "#1's `research/codebase-blast-radius.md:222-224` — the expectation comes from the modules' real sources, so a file added to a module changes the check without an edit",
          "#1's `research/codebase-blast-radius.md:231-238` — MyGameTools' count and package-name guards, and the generic shape both libraries fit"
        ],
        "source": "../architecture.md §6.6",
        "link": "../architecture.md#66-the-published-output-checks-build-publishing"
      },
      "options": [
        {
          "id": "derived-umbrella-checks",
          "name": "KotlinBottools' umbrella checks, off by default, the modules a setting",
          "summary": "`verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` over the archive, the modules' folder names and their sources, which an umbrella names.",
          "verdict": "accepted",
          "why": "The expectation follows the modules' real sources, and the shape fits both libraries' umbrellas.",
          "source": "../architecture.md §6.6",
          "link": "../architecture.md#66-the-published-output-checks-build-publishing"
        },
        {
          "id": "umbrella-count-guards",
          "name": "MyGameTools' count and package-name guards for an umbrella's jars",
          "summary": "Fixed counts of `.kt` and `.html` entries and fixed package names, checked in the umbrella's script.",
          "verdict": "declined",
          "why": "The umbrella checks derive their expectation from the modules' real sources, so the guards give way to them.",
          "source": "../architecture.md §6.6",
          "link": "../architecture.md#66-the-published-output-checks-build-publishing"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` check that an umbrella's sources jar and javadoc jar cover every module it names.",
            "ref": "plan.md#55-the-umbrella-jar-checks",
            "excerpt": {
              "ref": "plan.md#55-the-umbrella-jar-checks",
              "heading": "5.5 The umbrella-jar checks",
              "paragraph": "Source: `UmbrellaJarScan.kt`, `VerifyUmbrellaSourcesJar.kt` and `VerifyUmbrellaJavadocJar.kt`. The scan is unchanged (`entries`, `moduleSources`, `sources`, `javadoc`; a module with no Kotlin file asks for nothing; no Kotlin file anywhere is \"nothing to fold\" and \"nothing to document\"). `JarScan` is an `internal data class`.",
              "hash": "b6618ff1e1eb"
            }
          },
          {
            "text": "The two checks are on exactly when `checks.umbrellaJars.modules` holds a module, so they are off by default.",
            "ref": "plan.md#51-the-settings-on-checks",
            "excerpt": {
              "ref": "plan.md#51-the-settings-on-checks",
              "heading": "5.1 The settings on `checks`",
              "paragraph": "`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a `@get:Nested` abstract member and a method that takes an `Action` and runs it at once.",
              "hash": "16c94796e43e"
            }
          },
          {
            "text": "A module is named by its folder under the settings directory.",
            "ref": "plan.md#55-the-umbrella-jar-checks",
            "excerpt": {
              "ref": "plan.md#55-the-umbrella-jar-checks",
              "heading": "5.5 The umbrella-jar checks",
              "paragraph": "Source: `UmbrellaJarScan.kt`, `VerifyUmbrellaSourcesJar.kt` and `VerifyUmbrellaJavadocJar.kt`. The scan is unchanged (`entries`, `moduleSources`, `sources`, `javadoc`; a module with no Kotlin file asks for nothing; no Kotlin file anywhere is \"nothing to fold\" and \"nothing to document\"). `JarScan` is an `internal data class`.",
              "hash": "b6618ff1e1eb"
            }
          },
          {
            "text": "The checks read the Kotlin files under each module's `src/main/kotlin`.",
            "ref": "plan.md#55-the-umbrella-jar-checks",
            "excerpt": {
              "ref": "plan.md#55-the-umbrella-jar-checks",
              "heading": "5.5 The umbrella-jar checks",
              "paragraph": "Source: `UmbrellaJarScan.kt`, `VerifyUmbrellaSourcesJar.kt` and `VerifyUmbrellaJavadocJar.kt`. The scan is unchanged (`entries`, `moduleSources`, `sources`, `javadoc`; a module with no Kotlin file asks for nothing; no Kotlin file anywhere is \"nothing to fold\" and \"nothing to document\"). `JarScan` is an `internal data class`.",
              "hash": "b6618ff1e1eb"
            }
          }
        ],
        "defense": "An expectation derived from the modules' real sources follows a file added to a module without an edit, and the shape fits both libraries' umbrellas. The checks stay off until a library names its modules, so no other library pays for them.",
        "steps": [
          {
            "id": "scan-umbrella",
            "what": "Port the umbrella scan, which derives what each jar must hold from the Kotlin files under the named modules' `src/main/kotlin`.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt"
            ],
            "check": "`UmbrellaJarScanDeterministicTest` and `UmbrellaJarScanComponentTest` pass",
            "link": "plan.md#69-mumbrellajarscankt-mverifyumbrellajarskt-new-from-umbrellajarscankt-verifyumbrellasourcesjarkt-verifyumbrellajavadocjarkt"
          },
          {
            "id": "tasks-classes",
            "what": "Write the two umbrella tasks on one abstract base, failing with an `InvalidUserDataException` where the module has no such jar.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyUmbrellaJars.kt"
            ],
            "check": "`VerifyUmbrellaJarsComponentTest` passes",
            "link": "plan.md#69-mumbrellajarscankt-mverifyumbrellajarskt-new-from-umbrellajarscankt-verifyumbrellasourcesjarkt-verifyumbrellajavadocjarkt"
          }
        ],
        "tests": [
          "deterministic — `UmbrellaJarScanDeterministicTest`, new: the Kotlin files of each module, a module with none asking for nothing, and both jars with every entry, one missing and no source anywhere",
          "component — `UmbrellaJarScanComponentTest`, new: the entries of a real jar, and a missing file",
          "component — `VerifyUmbrellaJarsComponentTest`, new: each task passing and failing as the scan says, and a module with no such jar",
          "integration — `UmbrellaJarsIntegrationTest`, new: an umbrella sample passing both checks, a missing source or page failing one, and with no module named both skipped with neither jar built"
        ],
        "risks": [
          "The checks read Kotlin files alone; Java sources in an umbrella's modules are left out of this work.",
          "They read the other modules' files by path under the settings directory and never another project's model, which isolated projects allow."
        ],
        "source": "plan.md §5.5, §5.8, §6.9",
        "link": "plan.md#55-the-umbrella-jar-checks"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "`verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` were registered on the umbrella's sources jar and javadoc jar, each checking that its jar covers every named module; their task classes are `@CacheableTask`, the jar each reads a file input matched by its name alone, so a result from the build cache rests on the same inputs as one the task computes.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "as-planned",
            "text": "The two checks join `check` exactly when `checks.umbrellaJars.modules` holds a module; otherwise they are skipped with their reason, build no jar and run no Dokka."
          },
          {
            "state": "as-planned",
            "text": "A module is named by its folder under the settings directory."
          },
          {
            "state": "amended",
            "text": "The checks read the Kotlin files under each named module's `src/main/kotlin`, through one tree rooted at the settings directory that includes `<module>/src/main/kotlin/**/*.kt` for each named module and nothing while `modules` is empty, so each file's path names its module.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          }
        ],
        "changes": [
          {
            "what": "The two checks' task classes are `@CacheableTask`, and the jar each reads is a file input matched by its name alone.",
            "why": "Gradle's plugin validation asks each task class to say whether the build cache may store its result, and the plan gave the tasks' inputs and outputs without saying it; the jar was the one file input with no normalization, so a cached result rests on the same inputs as a computed one.",
            "when": "Stage verification",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The umbrella checks' source files are one tree rooted at the settings directory, including each named module's `src/main/kotlin`, so each file's path names its module.",
            "why": "In a tree per module each file's path, read relative, is its path below `src/main/kotlin` alone, so a file moved from one module to another would leave the input as it was and the check up to date, or taken from the cache, with the result of before.",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "checks-wiring",
      "group": "Code",
      "name": "The block `checks` and the checks' wiring",
      "system": "published-output-checks",
      "where": "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/",
      "gap": {
        "kind": "missing",
        "summary": "The block `checks` is an empty shell, and nothing joins a check to `check` or runs one before a publication. The publishing plugin makes `check` generate only the POMs and the API reference, and the library's publication is created only after its script has run.",
        "evidence": [
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt:51` — the block `checks` created with the other three",
          "`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:60` and `ApiDocs.kt:53` — `check` depends on the POMs and the API reference alone",
          "#8's `consequences.md:154-159` — what a later unit needs after the script goes behind the refusal of a module of another kind, so a refused module shows one error",
          "#8's `consequences.md:170-174` — this unit meets the empty block, the live collection of the publications and the library's publication `maven`, created after the script has run",
          "#1's `research/codebase-blast-radius.md:151` — KotlinBottools joins three checks to `check` and makes every publication task depend on the release-metadata check"
        ],
        "source": "../architecture.md §6.6",
        "link": "../architecture.md#66-the-published-output-checks-build-publishing"
      },
      "options": [
        {
          "id": "wired-by-publishing-plugin",
          "name": "Every enabled check joined to `check`, the release-metadata check before every publication",
          "summary": "The publishing plugin registers the checks and their settings on `checks`; their inputs (which jar, which classpath, which sources) come from one place that knows the applied Kotlin plugin.",
          "verdict": "accepted",
          "why": "No publication leaves the build for any repository before its metadata passes, and a later target plugin adds its kind of module in one place.",
          "source": "../architecture.md §6.6",
          "link": "../architecture.md#66-the-published-output-checks-build-publishing"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The block `checks` holds three nested blocks: `loggingBackend`, `releaseMetadata` and `umbrellaJars`.",
            "ref": "plan.md#51-the-settings-on-checks",
            "excerpt": {
              "ref": "plan.md#51-the-settings-on-checks",
              "heading": "5.1 The settings on `checks`",
              "paragraph": "`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a `@get:Nested` abstract member and a method that takes an `Action` and runs it at once.",
              "hash": "16c94796e43e"
            }
          },
          {
            "text": "The checks are registered in every module with the Kotlin/JVM plugin, with or without the JVM library plugin.",
            "ref": "plan.md#512-the-kotlin-plugin-alone",
            "excerpt": {
              "ref": "plan.md#512-the-kotlin-plugin-alone",
              "heading": "5.12 The Kotlin plugin alone",
              "paragraph": "The checks are registered for a Kotlin/JVM module whether or not the JVM library plugin is applied: they react to `org.jetbrains.kotlin.jvm`, as the POM and the API reference do. With the Kotlin plugin alone at the default floor of 11, Kotlin compiles at the toolchain's release (21), so the class files are of major 65 and the metadata's `org.gradle.jvm.version` is 21, and `verifyJavaFloor` fails `check` with findings that name the jar's entries and the variants. That is the check doing its job (#7's consequences): the script sets Kotlin's `jvmTarget` and the Java release to the floor, as the …",
              "hash": "48cbd435201c"
            }
          },
          {
            "text": "Every check that is on joins `check`, beside the API reference's Dokka task.",
            "ref": "plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication",
            "excerpt": {
              "ref": "plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication",
              "heading": "5.6 The inputs by module kind, and the wiring to `check` and before publication",
              "paragraph": "One place that knows the module's kind. `PublishedOutputs.kt` holds an `internal interface PublishedOutputs`, the published outputs a check reads, and its one implementation at `1.0.0`, for a Kotlin/JVM module, made by `internal fun Project.kotlinJvmOutputs(): PublishedOutputs`. A later target plugin adds a kind beside it and calls the same registration ([#15][i15]).",
              "hash": "0a3e4684abbd"
            }
          },
          {
            "text": "Every publication to any repository depends on the release-metadata check.",
            "ref": "plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication",
            "excerpt": {
              "ref": "plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication",
              "heading": "5.6 The inputs by module kind, and the wiring to `check` and before publication",
              "paragraph": "One place that knows the module's kind. `PublishedOutputs.kt` holds an `internal interface PublishedOutputs`, the published outputs a check reads, and its one implementation at `1.0.0`, for a Kotlin/JVM module, made by `internal fun Project.kotlinJvmOutputs(): PublishedOutputs`. A later target plugin adds a kind beside it and calls the same registration ([#15][i15]).",
              "hash": "0a3e4684abbd"
            }
          },
          {
            "text": "The published version is read from the publication `maven` when the task graph is built, never at registration.",
            "ref": "plan.md#57-the-lazy-version-read",
            "excerpt": {
              "ref": "plan.md#57-the-lazy-version-read",
              "heading": "5.7 The lazy version read",
              "paragraph": "The version a check compares is the library's publication `maven`'s, which `mavenPublishing { coordinates(…) }` can set (it assigns the publication's `version` as soon as the publication is configured) and which otherwise is Gradle's `version`. The kind's `version` is `provider { mavenPublications.getByName(PUBLICATION).version }`, where `Project.mavenPublications` is the existing live collection and `PUBLICATION` is `Publication.kt:27`, made `internal`. It is passed to the task as `publishedVersion.set(outputs.version)`; nothing calls `get()` while a plugin is applied, a task is registered …",
              "hash": "aef3864f33c2"
            }
          },
          {
            "text": "A check that is off is left out of `check` and is skipped, with its reason, when run by name.",
            "ref": "plan.md#58-what-off-means",
            "excerpt": {
              "ref": "plan.md#58-what-off-means",
              "heading": "5.8 What \"off\" means",
              "paragraph": "A check that is off is not joined to `check`, and its task still exists under its Stable Core name, so a root-level `./gradlew verifyNoLoggingBackend` does not fail a module that switched it off.",
              "hash": "9de4748d85c5"
            }
          },
          {
            "text": "A skipped check builds none of its inputs.",
            "ref": "plan.md#58-what-off-means",
            "excerpt": {
              "ref": "plan.md#58-what-off-means",
              "heading": "5.8 What \"off\" means",
              "paragraph": "A check that is off is not joined to `check`, and its task still exists under its Stable Core name, so a root-level `./gradlew verifyNoLoggingBackend` does not fail a module that switched it off.",
              "hash": "9de4748d85c5"
            }
          },
          {
            "text": "The checks read a module's outputs through one internal seam, `PublishedOutputs`, whose one kind is Kotlin/JVM.",
            "ref": "plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication",
            "excerpt": {
              "ref": "plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication",
              "heading": "5.6 The inputs by module kind, and the wiring to `check` and before publication",
              "paragraph": "One place that knows the module's kind. `PublishedOutputs.kt` holds an `internal interface PublishedOutputs`, the published outputs a check reads, and its one implementation at `1.0.0`, for a Kotlin/JVM module, made by `internal fun Project.kotlinJvmOutputs(): PublishedOutputs`. A later target plugin adds a kind beside it and calls the same registration ([#15][i15]).",
              "hash": "0a3e4684abbd"
            }
          }
        ],
        "defense": "One registration behind one internal seam keeps the module's kind in one place, so the multiplatform plugin adds its kind without touching the wiring. Joining a check through a provider read when the task graph is built, and wiring its inputs through its setting, lets a check that is off build nothing, and a publication to any repository waits on its metadata.",
        "steps": [
          {
            "id": "settings-types",
            "what": "Add the three nested settings types and their members, with their `Action` methods, to `ChecksSettings`.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt"
            ],
            "check": "`ChecksSettingsComponentTest` passes",
            "link": "plan.md#61-mcheckssettingskt-changed"
          },
          {
            "id": "settings-conventions",
            "what": "Keep the block `checks` in the plugin, set `loggingBackend.enabled` to `true` by convention and call the registration.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt"
            ],
            "check": "`AppliedPluginsComponentTest` passes",
            "link": "plan.md#62-mbuildpublishingpluginkt-changed"
          },
          {
            "id": "settings-dump",
            "what": "Regenerate the API dump and review its diff by hand for a class that should be internal.",
            "files": [
              "build-publishing/api/build-publishing.api"
            ],
            "check": "`apiCheck` passes",
            "link": "plan.md#610-apibuild-publishingapi-changed"
          },
          {
            "id": "tasks-helpers",
            "what": "Write the helpers the five tasks share: the failure text, the unreadable input and the reports.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/CheckResults.kt"
            ],
            "check": "`CheckResultsDeterministicTest` passes",
            "link": "plan.md#65-mcheckresultskt-new"
          },
          {
            "id": "wiring-outputs",
            "what": "Write `PublishedOutputs` and its Kotlin/JVM kind, whose providers look their tasks and the publication up when asked.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PublishedOutputs.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt"
            ],
            "check": "`PublishedOutputsComponentTest` passes",
            "link": "plan.md#64-mpublishedoutputskt-new"
          },
          {
            "id": "wiring-register",
            "what": "Register the five tasks, join the enabled ones to `check` and make every publication depend on the release-metadata check.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Checks.kt"
            ],
            "check": "`ChecksRegistrationComponentTest` and `ChecksWiringIntegrationTest` pass",
            "link": "plan.md#63-mcheckskt-new"
          }
        ],
        "tests": [
          "component — `ChecksSettingsComponentTest`, new: the members and their defaults, the `Action` methods, and no setting read when the plugin is applied",
          "component — `ChecksRegistrationComponentTest`, new: the five tasks after the Kotlin plugin and none without it, their joins to `check` by their settings, every publication's dependency on the release-metadata check, a check that is off building nothing, and the version read lazily",
          "component — `PublishedOutputsComponentTest`, new: the Kotlin sources, `runtimeClasspath` and not the tests' runtime, and the jars empty where the module has no such task",
          "component — `AppliedPluginsComponentTest`, changed: the three nested blocks, and the new settings unread before the script has run",
          "gating — `PluginAppliesGatingTest` and `SettingsBlocksGatingTest`, changed: `check` depending on the three checks on by default, and the new blocks' methods taking the marked types",
          "integration — `ChecksWiringIntegrationTest`, new: dry runs of `check` and of the publications, two modules under isolated projects, and a skipped check whose dependency's jar did not run",
          "integration — `SettingsBlocksIntegrationTest` and `BuildFeaturesIntegrationTest`, changed: the three blocks in a script and a misplaced one failing to compile, and the release-metadata check reused from the configuration cache"
        ],
        "risks": [
          "`check` is heavier: it now builds the sources jar, the javadoc jar and the module metadata for every library; the README says so.",
          "Assumption A2, that a lazy lookup finds what the script's end creates: where it does not, the providers are made in the plugin's `afterEvaluate` action, the interface unchanged.",
          "Assumption A4, that an `onlyIf` spec capturing a provider is stored in the configuration cache: where it is not, the spec reads a task input instead.",
          "Assumption A5, that Gradle decorates an `internal abstract` task class: where it does not, the five classes would be public, a change to the module's surface settled before it is made."
        ],
        "source": "plan.md §5.1, §5.6 to §5.8, §6.1 to §6.5",
        "link": "plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The block `checks` holds its three nested blocks, `loggingBackend`, `releaseMetadata` and `umbrellaJars`."
          },
          {
            "state": "amended",
            "text": "The checks are registered in every module once the Kotlin JVM plugin is applied, before or after the publishing plugin, with or without the JVM library plugin; the publishing plugin's KDoc also names the checks it registers and the release-metadata check it runs before every publication.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "as-planned",
            "text": "The Java-floor and release-metadata checks join `check` always, beside the API reference's Dokka task, and the logging-backend and umbrella-jar checks join it while their settings turn them on."
          },
          {
            "state": "as-planned",
            "text": "Every task that publishes the library to a Maven repository, Maven Local included, depends on the release-metadata check."
          },
          {
            "state": "as-planned",
            "text": "The published version is read from the publication `maven` through a provider when the task graph is built, so a version a script sets in an `afterEvaluate` or through `coordinates(…)` is the one checked, and registration reads no setting and no version."
          },
          {
            "state": "as-planned",
            "text": "A check that is off is left out of `check` and, run by name, is skipped with the reason it waits on."
          },
          {
            "state": "as-planned",
            "text": "A skipped check builds none of its inputs: its files, its coordinates or its jar stay empty while it is off."
          },
          {
            "state": "as-planned",
            "text": "The checks read a module's outputs through the internal interface `PublishedOutputs`, whose one implementation is the Kotlin/JVM module's."
          }
        ],
        "changes": [
          {
            "what": "The publishing plugin's KDoc also names the checks it registers and the release-metadata check it runs before every publication.",
            "why": "The KDoc lists what the plugin does, so it now states all of it; the plan had left it as it was.",
            "when": "Stage wiring",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "checks-tests",
      "group": "Tests",
      "name": "The checks' tests",
      "system": "published-output-checks",
      "where": "build-publishing/src/test/",
      "gap": {
        "kind": "missing",
        "summary": "No test of the framework covers a check of the published output. KotlinBottools' component, deterministic and integration tests of its scans and tasks move to the framework, re-expressed with its defaults, and the framework's own modules cannot be held to the checks in the build that produces them.",
        "evidence": [
          "#1's `research/codebase-blast-radius.md:258` — the component tests of the four scans and their tasks move",
          "#1's `research/codebase-blast-radius.md:260-261` — the deterministic tests of three scans and the integration tests of each check move, re-expressed with the framework's defaults",
          "#1's `architecture.md:950-951` — the framework's own checks cannot be applied to its own modules; the acceptance tests assert the same facts from the published files"
        ],
        "source": "../architecture.md §7.3",
        "link": "../architecture.md#73-where-each-plugin-gets-tested"
      },
      "options": [
        {
          "id": "tests-by-set",
          "name": "Each pure scan in the gating, component and deterministic sets, the tasks in the integration set",
          "summary": "Integration tests start nested builds on the module's injected classpath for the tasks, their settings, their wiring to `check` and before every publication, and the lazy version read.",
          "verdict": "accepted",
          "why": "A scan with no Gradle type is tested without a build, and only what a build shows runs in one.",
          "source": "../architecture.md §7.3",
          "link": "../architecture.md#73-where-each-plugin-gets-tested"
        },
        {
          "id": "checks-on-own-modules",
          "name": "The framework's own checks applied to the framework's modules",
          "summary": "The repository's own modules held to the checks it publishes.",
          "verdict": "declined",
          "why": "Not possible in a build that produces them; the acceptance tests assert the same facts from the published files.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The deterministic set locks down each scan's rules on literal inputs.",
            "ref": "plan.md#91-deterministic-set-deterministicbuildpublishing",
            "excerpt": {
              "ref": "plan.md#91-deterministic-set-deterministicbuildpublishing",
              "heading": "9.1 Deterministic set (`deterministic/build/publishing/`)",
              "paragraph": "",
              "hash": "835e33d00461"
            }
          },
          {
            "text": "The component set tests the scans on files on disk, the tasks' actions, the settings and the registration in in-memory projects.",
            "ref": "plan.md#92-component-set-componentbuildpublishing",
            "excerpt": {
              "ref": "plan.md#92-component-set-componentbuildpublishing",
              "heading": "9.2 Component set (`component/build/publishing/`)",
              "paragraph": "",
              "hash": "e54e749911b6"
            }
          },
          {
            "text": "The gating set locks the five task names and the release-tag property to their Stable Core values.",
            "ref": "plan.md#93-gating-set-gatingbuildpublishing",
            "excerpt": {
              "ref": "plan.md#93-gating-set-gatingbuildpublishing",
              "heading": "9.3 Gating set (`gating/build/publishing/`)",
              "paragraph": "",
              "hash": "883f7ee6f0df"
            }
          },
          {
            "text": "The integration set shows each check passing and failing in nested builds, with the wiring and a build reused from the configuration cache.",
            "ref": "plan.md#94-integration-set-integrationbuildpublishing-nested-builds",
            "excerpt": {
              "ref": "plan.md#94-integration-set-integrationbuildpublishing-nested-builds",
              "heading": "9.4 Integration set (`integration/build/publishing/`), nested builds",
              "paragraph": "Each class builds its samples once in a `@BeforeAll` and shares them between its tests, because a nested build is the expensive part; the samples use `PluginSource.Injected`, the repositories the harness declares and the catalog's versions.",
              "hash": "669cf709f9a2"
            }
          },
          {
            "text": "Only this module's test sets run, with the repository's `./gradlew build`.",
            "ref": "plan.md#9-test-plan",
            "excerpt": {
              "ref": "plan.md#9-test-plan",
              "heading": "9. Test plan",
              "paragraph": "Every test is in a named set (R-12) and its path is under `build-publishing/src/test/kotlin/com/spartanlabs/testing/<set>/build/publishing/`; the module's four sets are `component`, `deterministic`, `gating` and `integration`, as `TestSetsGatingTest` compares them with the declared sets. Frameworks: JUnit 5 (R-1162), with `kotlin.test`'s assertions as the module's tests use them, and no mock of Gradle: an in-memory project from `inMemoryLibrary(…)` or a nested build from `LibrarySamples`. A scan's tests make their jars and metadata files in a `@TempDir` with `java.util.zip` and a literal JSON …",
              "hash": "907a1527feb6"
            }
          }
        ],
        "defense": "Each pure scan is tested without a build, and only what a build shows runs in a nested one, each class sharing its samples. The ports keep KotlinBottools' coverage under the framework's defaults, and only this module's sets run, so the modules this work leaves alone keep their tests up to date.",
        "steps": [
          {
            "id": "test-support",
            "what": "Add the block's accessor to the in-memory libraries, and one sample script per case in `CheckSamples.kt`.",
            "files": [
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/InMemoryLibraries.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/CheckSamples.kt"
            ],
            "check": "the module's test sets compile",
            "link": "plan.md#612-tests-and-test-support"
          },
          {
            "id": "nested-build-script",
            "what": "Give the integration set the repository's property and the catalog file as an input.",
            "files": [
              "build-publishing/build.gradle.kts"
            ],
            "check": "the integration set reads the catalog's `logback` version",
            "link": "plan.md#611-buildgradlekts-changed"
          },
          {
            "id": "verify-build",
            "what": "Run the whole build, the integration set and the API reference, and record the outcomes and the measured time.",
            "files": [],
            "check": "`./gradlew build` and `./gradlew :build-publishing:integrationTest` pass",
            "link": "plan.md#13-sequencing-and-follow-ups"
          }
        ],
        "tests": [
          "deterministic — `CheckResultsDeterministicTest`, new: the failure text with 0, 1, 20, 21 and 40 findings and a hint, and the counted nouns",
          "gating — `ChecksNamesGatingTest`, new: the five task names and the release-tag property at their Stable Core values",
          "gating — `PublishedPluginGatingTest`, `RefusalsGatingTest` and `TestSetsGatingTest`, run: the POM's three dependencies, the plugin's refusals, and every new class in a declared set",
          "integration — `MissingSettingIntegrationTest` and `PublicationIntegrationTest`, changed: the checks that read the metadata not run where Dokka failed, and each module's release-metadata check before its publication",
          "integration — `SigningIntegrationTest` and `ReleaseIntegrationTest`, run unchanged"
        ],
        "risks": [
          "The integration set's first-run time, an estimate of four to six more minutes, is unmeasured until the verification; where it nears the 30 minutes a nested-build task is allowed, the classes share more builds, and no test is dropped.",
          "Nothing writes to the machine's `~/.m2`: every publication to Maven Local in a test uses a repository in the test's workspace, or a dry run.",
          "The upload to Maven Central cannot be automated: the tests show the check running and failing before the upload task."
        ],
        "source": "plan.md §9, §10, §13",
        "link": "plan.md#9-test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The passing check's log line is asserted in a nested build run with `--info`, `JavaFloorCheckIntegrationTest`, and not in the task's component test, which asserts the report.",
            "why": "An in-memory project gives the component test no reading of Gradle's logger.",
            "when": "Stage tasks",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`MissingSettingIntegrationTest` asserts that the Java-floor, release-metadata and logging-backend checks run and pass in the build whose POM and API reference fail, where the plan had the checks that read the module metadata not run because the API reference failed.",
            "why": "Gradle makes the module metadata without the javadoc jar, so the metadata does not wait on the API reference, and with `--continue` both checks run.",
            "when": "Stage nested-builds",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The release-metadata samples pin a module `strictly` and as `require`, and ask for a snapshot, each as a `runtimeOnly` dependency on a module that no repository holds.",
            "why": "The check asks for a library variant that depends on each pinned module, which a dependency constraint alone does not satisfy, and no build of the samples resolves the runtime classpath, so the modules need not exist.",
            "when": "Stage nested-builds",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The Java-floor, logging-backend and release-metadata classes each build one sample of several modules, one module per case, and run the check with `--continue`; `UmbrellaJarsIntegrationTest` leaves a library's sources or pages out of the one umbrella sample through a Gradle property.",
            "why": "The record gives no reason of its own; the plan already shares each class's samples because a nested build is the expensive part.",
            "when": "Stage nested-builds",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`ChecksWiringIntegrationTest` asserts three checks in `check` by default, and the two umbrella checks in the library whose setting names a module, where the plan's test listed five by default.",
            "why": "The two umbrella checks are off until `checks.umbrellaJars.modules` holds a module.",
            "when": "Stage nested-builds",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`PublishedOutputsComponentTest` tells the runtime from the test runtime by the tasks that build their files: the artifacts' build dependencies hold the runtime file's task and not the test runtime's.",
            "why": "The test runtime then resolves no file, so no file of the test's Gradle home is left open.",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`PluginAppliesGatingTest` also asserts the five tasks by name on its in-memory Kotlin/JVM library.",
            "why": "The gating set then fails first where the checks are not registered at all.",
            "link": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "The deterministic set locks down the four scans' rules and the checks' shared failure and count helpers on literal inputs, in five classes of 38 tests."
          },
          {
            "state": "amended",
            "text": "The component set tests the scans on files on disk, the five tasks' actions, the settings, the registration (`ChecksRegistrationComponentTest`, 13 tests, among them that the five task classes are `@CacheableTask` and that the umbrella checks take each module's sources by a path that names the module) and the module's published outputs (`PublishedOutputsComponentTest`, which tells the runtime from the test runtime by the tasks that build their files); the passing check's log line is asserted in a nested build instead.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "amended",
            "text": "The gating set locks the five task names and the release-tag property (`ChecksNamesGatingTest`, 2 tests), beside the amended settings and plugin gating tests; `PluginAppliesGatingTest` also asserts that the five tasks exist, so the gating set fails first where the checks are not registered at all.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "amended",
            "text": "The integration set shows each check passing and failing in nested builds, five new classes that each share one sample of several modules, and `ChecksWiringIntegrationTest` and `ConfigurationCacheReuseIntegrationTest` show the wiring and a build reused from the configuration cache; the default `check` holds three checks, the release-metadata samples pin and ask for a snapshot through `runtimeOnly` dependencies, and `MissingSettingIntegrationTest` asserts that the floor, release-metadata and logging checks pass where the API reference fails.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "as-planned",
            "text": "Only this module's test sets ran: `./gradlew build` passes with the plugin validation, the API check, detekt and 231 tests in 36 classes, and the integration set passes, 63 tests in 16 classes in 5 minutes 13 seconds with the TestKit home filled; on the pull request every job passed, the plugin tests in 8 minutes 15 seconds on the hosted runner.",
            "ref": "final-implementation.md#verification",
            "excerpt": {
              "ref": "final-implementation.md#verification",
              "heading": "Verification",
              "paragraph": "Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain, with the Gradle caches and the TestKit home filled.",
              "hash": "f4bbd4a61cd7"
            }
          }
        ]
      }
    },
    {
      "id": "prose",
      "group": "Documents",
      "name": "The README and the CHANGELOG",
      "system": "published-output-checks",
      "where": "README.md, CHANGELOG.md",
      "gap": {
        "kind": "missing",
        "summary": "The README says the block `checks` has no setting yet. The framework line's CHANGELOG has no entry for the checks under its unreleased section.",
        "evidence": [
          "`README.md:173` — the fourth block, `checks`, has no setting yet",
          "`CHANGELOG.md:9` — the `Unreleased` section",
          "#1's `architecture.md:955-957` — each unit adds its part to the README and its entry under `## [Unreleased]`"
        ],
        "source": "../architecture.md §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "readme-and-changelog",
          "name": "The unit's part in the README and its entry in the CHANGELOG",
          "summary": "The checks, their defaults and the settings a library sets on `checks`, the release-tag property, and an `Added` entry under `## [Unreleased]`.",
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
            "text": "The README's section on the publishing plugin describes the four checks, their settings, the release tag and what off means.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched; level 2 (the Dokka API reference) is regenerated from the KDoc and holds the three new settings types; level 4, the boards, follows from the documents and is written by none of this unit's stages.",
              "hash": "bb55faca6655"
            }
          },
          {
            "text": "The README's sections on the base plugin and the JVM library plugin say what the Java-floor check compares with the floor.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched; level 2 (the Dokka API reference) is regenerated from the KDoc and holds the three new settings types; level 4, the boards, follows from the documents and is written by none of this unit's stages.",
              "hash": "bb55faca6655"
            }
          },
          {
            "text": "The README shows a module with the Kotlin plugin alone setting `jvmTarget` and `release` to the floor.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched; level 2 (the Dokka API reference) is regenerated from the KDoc and holds the three new settings types; level 4, the boards, follows from the documents and is written by none of this unit's stages.",
              "hash": "bb55faca6655"
            }
          },
          {
            "text": "The CHANGELOG gets one bullet under `## [Unreleased]`, `### Added`.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched; level 2 (the Dokka API reference) is regenerated from the KDoc and holds the three new settings types; level 4, the boards, follows from the documents and is written by none of this unit's stages.",
              "hash": "bb55faca6655"
            }
          },
          {
            "text": "CONTRIBUTING says that a plugin reads JSON with the Groovy `JsonSlurper` of Gradle's own API and adds no JSON library.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels (R-11). Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched; level 2 (the Dokka API reference) is regenerated from the KDoc and holds the three new settings types; level 4, the boards, follows from the documents and is written by none of this unit's stages.",
              "hash": "bb55faca6655"
            }
          }
        ],
        "defense": "What lands on the default branch is described where a reader looks first: the README for a library's author, the CHANGELOG for the unreleased line, and CONTRIBUTING for the next plugin's author.",
        "steps": [
          {
            "id": "prose-readme",
            "what": "Replace the README's sentence that `checks` has no setting with the four checks, their settings, the release tag and what off means, and add the floor's notes and the sample for the Kotlin plugin alone.",
            "files": [
              "README.md"
            ],
            "check": "the README's settings table holds the three blocks",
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
            "what": "Say that a plugin reads JSON with Groovy's `JsonSlurper` from Gradle's own API and adds no JSON library.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the plugin-module bullet on dependencies says so",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "prose-kdoc",
            "what": "Write the KDoc of `ChecksSettings` and of the three public settings types.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt"
            ],
            "check": "`./gradlew dokkaGeneratePublicationHtml` renders the three types' pages",
            "link": "plan.md#8-documentation-impact"
          }
        ],
        "tests": [],
        "risks": [
          "The integration set's time in the README and CONTRIBUTING is corrected only where the verification measures another."
        ],
        "source": "plan.md §8",
        "link": "plan.md#8-documentation-impact"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "The README's section on the publishing plugin describes the four checks, the settings of the block `checks` in its table with a sample, what a check that is off does, and the release tag `spartanBuild.releaseTag` in its three forms, a build with another tag reusing the configuration cache, and says that a check whose inputs have not changed does not run again and that its result can come from Gradle's build cache.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "The module metadata does not wait on the API reference. Section 2 has `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka task among them, and the graph of section 5.6 and the row of `MissingSettingIntegrationTest` in section 9.4 rest on it. Gradle's task that writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component, so the module metadata lists no javadoc …",
              "hash": "4f28623f2db5"
            }
          },
          {
            "state": "as-planned",
            "text": "The base plugin's row for `javaFloor` says the check refuses a floor below 11 and holds the class files and module metadata to it, and the JVM library plugin's note on `jvmTarget` says the Java-floor check fails class files above `javaFloor`."
          },
          {
            "state": "as-planned",
            "text": "The README shows a module with the Kotlin plugin alone setting Kotlin's `jvmTarget` and the Java compile's `release` to the floor."
          },
          {
            "state": "as-planned",
            "text": "The CHANGELOG has one bullet for the checks under `## [Unreleased]`, `### Added`."
          },
          {
            "state": "as-planned",
            "text": "CONTRIBUTING says that a plugin reads JSON with the Groovy `JsonSlurper` of Gradle's own API and adds no JSON library to its POM."
          }
        ],
        "changes": [
          {
            "what": "The README says that a check's result can come from Gradle's build cache.",
            "why": "The five task classes of the checks are `@CacheableTask`, which the plan does not state.",
            "when": "Stage verification",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "umbrella-and-aggregate",
      "group": "Left for later",
      "name": "Building an umbrella, and the root aggregate's check",
      "system": "published-output-checks",
      "where": "build-publishing/",
      "gap": {
        "kind": "missing",
        "summary": "The checks leave out what builds an umbrella and what checks a library's root. Both umbrellas repeat the lines that build them, and `verifyDocsAggregate` checks KotlinBottools' root Dokka aggregate, which the plugins do not create.",
        "evidence": [
          "#1's `architecture.md:528` — the checks do not own building an umbrella, nor `verifyDocsAggregate`",
          "#1's `research/codebase-blast-radius.md:239-242` — the umbrellas' construction, which is not a check",
          "#1's `architecture.md:117-118` — the root's Dokka aggregate and `verifyDocsAggregate` are outside the two plugins",
          "#1's `consequences.md:210` — F3, the root of a multi-module library, an umbrella's construction among it"
        ],
        "source": "../architecture.md §6.6",
        "link": "../architecture.md#66-the-published-output-checks-build-publishing"
      },
      "options": [
        {
          "id": "leave-to-f3",
          "name": "Left to the libraries' root and umbrella scripts until follow-up F3",
          "summary": "An umbrella keeps building itself and names its modules for the umbrella checks; the root aggregate keeps its own check.",
          "verdict": "accepted",
          "why": "The plugins configure one module each, and a library's root is the follow-up's.",
          "source": "../architecture.md §6.6",
          "link": "../architecture.md#66-the-published-output-checks-build-publishing"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "An umbrella module's construction stays in the library's own script, left to #17 with the rest of a multi-module library's root.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Building an umbrella. An umbrella module's construction (its `api` edges, its constraints, the folding of its modules' sources into its sources jar, the aggregation of their API references into its javadoc jar, the suppression of its own source sets) stays in the library's own script. The umbrella-jar checks only check what that script built. The root of a multi-module library is [#17][i17]'s. · `verifyDocsAggregate`, which checks a root aggregate the plugins do not create. · A second publication's metadata. The release-metadata and Java-floor checks read the module metadata of the …",
              "hash": "1bb3c02c8187"
            }
          },
          {
            "text": "`verifyDocsAggregate` is left to #17, since it checks a root aggregate the plugins do not create.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Building an umbrella. An umbrella module's construction (its `api` edges, its constraints, the folding of its modules' sources into its sources jar, the aggregation of their API references into its javadoc jar, the suppression of its own source sets) stays in the library's own script. The umbrella-jar checks only check what that script built. The root of a multi-module library is [#17][i17]'s. · `verifyDocsAggregate`, which checks a root aggregate the plugins do not create. · A second publication's metadata. The release-metadata and Java-floor checks read the module metadata of the …",
              "hash": "1bb3c02c8187"
            }
          }
        ],
        "defense": "The plugins configure one module each. A library's root, with its umbrella's construction and its root aggregate, is #17's, and the umbrella checks only check what the library's own script built.",
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No umbrella's construction was built: an umbrella's own script still builds it, the umbrella checks only check what that script built, taking its modules by their folder names in `checks.umbrellaJars.modules`, and a library's root stays with #17, which is open.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7] `jvm-library-plugin` and [#8][i8] `publishing-plugin` have landed, and this unit's seams with them are pinned to their code as built in `plan.md` section 12. What each later unit takes from this one:",
              "hash": "05c8158cb2d8"
            }
          },
          {
            "state": "as-planned",
            "text": "No check of a root aggregate was built: `verifyDocsAggregate` stays with #17, which is open, and a library's root gets no check of its own.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7] `jvm-library-plugin` and [#8][i8] `publishing-plugin` have landed, and this unit's seams with them are pinned to their code as built in `plan.md` section 12. What each later unit takes from this one:",
              "hash": "05c8158cb2d8"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing is published: `build-publishing` gains the four published-output checks, and both version lines stay at `1.0.0-SNAPSHOT` until the first release. A library that applies the publishing plugin has its jars, its module metadata and its runtime classpath checked by `check`, and every publication waits on its metadata check; a module with the Kotlin plugin alone fails `check` at the default floor until its script sets its target to the floor. Three settings types, the five task names and the release-tag property are new Stable Core names.",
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
        "system": "published-output-checks",
        "effect": "additive",
        "summary": "Still unreleased, it gains three public settings types and three members of `ChecksSettings`, and the API reference their pages. Its POM keeps its three dependencies: the checks read JSON with the Groovy JSON that Gradle's own API carries.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library that applies the publishing plugin",
        "kind": "consumer",
        "system": "published-output-checks",
        "effect": "behaviour",
        "summary": "`check` runs the Java-floor, logging-backend and release-metadata checks, and the two umbrella checks where the library names its modules, building the jar, the sources jar and the module metadata to do so, and the javadoc jar only where the umbrella checks run; a check whose inputs have not changed is up to date or taken from the build cache. Every publication, to Maven Local, Maven Central or any other repository, waits on the release-metadata check, and a failure stops the upload to Maven Central with it.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A module with the Kotlin plugin alone",
        "kind": "consumer",
        "system": "published-output-checks",
        "effect": "behaviour",
        "summary": "`check` fails at the default floor of 11, since Kotlin compiles at the toolchain's release, 21, until the script sets Kotlin's `jvmTarget` and the Java release to the floor; the check is the one place that refuses a floor below 11 for it.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Anyone running the build",
        "kind": "operator",
        "system": null,
        "effect": "additive",
        "summary": "`./gradlew build` runs the module's new deterministic, component and gating tests, and `./gradlew :build-publishing:integrationTest` 30 more tests in seven new classes, 63 in all, in 5 minutes 13 seconds with the TestKit home filled, where the set took 1 minute 15 seconds; on the hosted runner the plugin-test job took 8 minutes 15 seconds. The framework's own modules are not held to the checks, so their `check` is unchanged.",
        "link": "final-implementation.md#verification"
      },
      {
        "who": "#12 to #15 and #17, the later units",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The acceptance tests take the plugin from a repository and run the checks; the project site gets the three types' pages; the first release freezes the names this unit adds; the multiplatform plugin adds a second kind of the module-kind seam; and a library's root takes the umbrella's construction and the root aggregate's check.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "KotlinBottools, MyGameTools and WebTools",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Nothing changes in them now: each moves onto the checks in its own issue, and its own copy of a check goes then.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "adaptation": [
      {
        "who": "A module with the Kotlin plugin alone",
        "system": "published-output-checks",
        "need": "required",
        "summary": "Its script sets Kotlin's `jvmTarget` and the Java release to the floor, or `check` fails.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library with a logging backend on its runtime classpath",
        "system": "published-output-checks",
        "need": "required",
        "summary": "Moves the backend to `testRuntimeOnly`, or takes the check off `check` with `loggingBackend { enabled = false }`.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "A library's release workflow",
        "system": "published-output-checks",
        "need": "optional",
        "summary": "Passes its tag as `-PspartanBuild.releaseTag=<tag>`, so each module's version is compared with it; a tag of the form `<artifactId>-<version>` goes to an invocation of that module alone.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "KotlinBottools, MyGameTools and WebTools, at their moves",
        "system": null,
        "need": "required",
        "summary": "Each drops its own copy: KotlinBottools its four scans, five tasks and release-tag property, MyGameTools its inline umbrella guards, and WebTools the Java-floor check of its JVM modules, keeping it for its multiplatform ones.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`LoggingBackendSettings`, `ReleaseMetadataSettings` and `UmbrellaJarsSettings`",
        "system": "published-output-checks",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "Three settings types in `com.spartanlabs.build.publishing`, with Gradle-managed members a library sets and an `internal` constructor, so a library can neither create nor subclass one; a later setting is a new member with a default.",
        "link": "plan.md#51-the-settings-on-checks"
      },
      {
        "surface": "`ChecksSettings.loggingBackend`, `.releaseMetadata` and `.umbrellaJars`, each with its `Action` method",
        "system": "published-output-checks",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "The block `checks` gains its first members: three nested blocks, each method running its action at once.",
        "link": "plan.md#51-the-settings-on-checks"
      },
      {
        "surface": "The tasks `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar`",
        "system": "published-output-checks",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "Their names are Stable Core; their classes are internal, and their reports and failure texts carry no promise.",
        "link": "plan.md#511-stability-tiers"
      },
      {
        "surface": "The Gradle property `spartanBuild.releaseTag`",
        "system": "published-output-checks",
        "change": "added",
        "tier": "stable-core",
        "extendTier": "closed",
        "summary": "A tag is accepted as the version, as `v` and the version, or as `<artifactId>-<version>`; an empty tag fails, and with none the metadata is checked without one.",
        "link": "plan.md#54-the-release-metadata-check-and-the-release-tag"
      }
    ],
    "conversion": [
      {
        "what": "Remove the library's own copies of the scans and tasks, and their registrations.",
        "link": "consequences.md#3-adoption"
      },
      {
        "what": "Move its strict pins to `checks.releaseMetadata.strictPins` and its umbrella's modules to `checks.umbrellaJars.modules`.",
        "link": "consequences.md#3-adoption"
      },
      {
        "what": "Make its release workflow pass `-PspartanBuild.releaseTag` where it passed its own property.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "a66ec8b",
        "merge": "96a55d3",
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
          "before": {
            "lines": 43,
            "classes": 7,
            "members": 22
          },
          "after": {
            "lines": 62,
            "classes": 10,
            "members": 32
          },
          "classes": {
            "added": [
              "LoggingBackendSettings",
              "ReleaseMetadataSettings",
              "UmbrellaJarsSettings"
            ],
            "removed": []
          },
          "members": {
            "added": 10,
            "removed": []
          },
          "addedKinds": {
            "abstract": 3
          },
          "seams": [
            {
              "name": "LoggingBackendSettings",
              "kind": "abstract",
              "members": 2,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "ChecksSettings.getLoggingBackend"
              ]
            },
            {
              "name": "ReleaseMetadataSettings",
              "kind": "abstract",
              "members": 1,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "ChecksSettings.getReleaseMetadata"
              ]
            },
            {
              "name": "UmbrellaJarsSettings",
              "kind": "abstract",
              "members": 1,
              "implementations": [],
              "takenBy": [],
              "returnedBy": [
                "ChecksSettings.getUmbrellaJars"
              ]
            }
          ]
        }
      ]
    },
    "changes": [
      {
        "entry": "downstream.1",
        "system": "published-output-checks",
        "what": "`check` builds the javadoc jar only in a module whose umbrella checks run, where the plan had the module metadata build it for every check; in a build whose API reference fails, `--continue` still runs the floor and release-metadata checks.",
        "why": "Gradle's task that writes the module metadata takes the files of the component `java`'s variants, the jar and the sources jar; the javadoc jar joins the publication beside the component, so the metadata waits on neither it nor Dokka.",
        "when": "At the landing, from the reconciled documents",
        "link": "final-implementation.md#deviations"
      },
      {
        "entry": "downstream.1",
        "system": "published-output-checks",
        "what": "A check whose inputs have not changed is up to date, and its result can come from Gradle's build cache.",
        "why": "A check's result is a report computed from its declared inputs alone, so its five task classes are cacheable; the plan said nothing of the build cache.",
        "when": "At the landing, from the reconciled documents",
        "link": "final-implementation.md#deviations"
      },
      {
        "entry": "downstream.3",
        "what": "`integrationTest` runs 30 more tests in seven new classes, 63 in 16 classes, in 5 minutes 13 seconds with the TestKit home filled, where the plan estimated about 50 tests adding four to six minutes; the plugin-test job took 8 minutes 15 seconds on the hosted runner, and the first run from an empty TestKit home was not measured again.",
        "why": "The new classes each share one build of several libraries, the way the plan's A7 gave to keep the set within its time; #12 measures the first run with every module's sets.",
        "when": "At the landing, from the reconciled documents",
        "link": "final-implementation.md#verification"
      }
    ]
  },
  "tests": {
    "updated": "2026-12-20T23:45:22Z",
    "added": [
      {
        "class": "ChecksSettingsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksSettingsComponentTest.kt",
        "tests": 4,
        "rows": [
          "checks-wiring",
          "logging-backend",
          "checks-tests"
        ],
        "stage": "wiring",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "JavaFloorScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt",
        "tests": 10,
        "rows": [
          "java-floor",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "LoggingBackendScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/LoggingBackendScanDeterministicTest.kt",
        "tests": 6,
        "rows": [
          "logging-backend",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "ReleasableMetadataScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/ReleasableMetadataScanDeterministicTest.kt",
        "tests": 10,
        "rows": [
          "release-metadata",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "UmbrellaJarScanDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UmbrellaJarScanDeterministicTest.kt",
        "tests": 7,
        "rows": [
          "umbrella-jars",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "JavaFloorScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/JavaFloorScanComponentTest.kt",
        "tests": 5,
        "rows": [
          "java-floor",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "LoggingBackendScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/LoggingBackendScanComponentTest.kt",
        "tests": 3,
        "rows": [
          "logging-backend",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "ReleasableMetadataScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ReleasableMetadataScanComponentTest.kt",
        "tests": 3,
        "rows": [
          "release-metadata",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "UmbrellaJarScanComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UmbrellaJarScanComponentTest.kt",
        "tests": 2,
        "rows": [
          "umbrella-jars",
          "checks-tests"
        ],
        "stage": "scans",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "CheckResultsDeterministicTest",
        "module": "build-publishing",
        "testSet": "deterministic",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/CheckResultsDeterministicTest.kt",
        "tests": 5,
        "rows": [],
        "stage": "tasks",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "VerifyJavaFloorComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyJavaFloorComponentTest.kt",
        "tests": 8,
        "rows": [],
        "stage": "tasks",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "VerifyNoLoggingBackendComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyNoLoggingBackendComponentTest.kt",
        "tests": 5,
        "rows": [],
        "stage": "tasks",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "VerifyReleasableMetadataComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyReleasableMetadataComponentTest.kt",
        "tests": 4,
        "rows": [],
        "stage": "tasks",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "VerifyUmbrellaJarsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt",
        "tests": 4,
        "rows": [],
        "stage": "tasks",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "ChecksRegistrationComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ChecksRegistrationComponentTest.kt",
        "tests": 13,
        "rows": [],
        "stage": "verification",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "PublishedOutputsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublishedOutputsComponentTest.kt",
        "tests": 3,
        "rows": [],
        "stage": "wiring",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "ChecksNamesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/ChecksNamesGatingTest.kt",
        "tests": 2,
        "rows": [],
        "stage": "wiring",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "JavaFloorCheckIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/JavaFloorCheckIntegrationTest.kt",
        "tests": 5,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "LoggingBackendCheckIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/LoggingBackendCheckIntegrationTest.kt",
        "tests": 4,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "LoggingBackendRegistrationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/LoggingBackendRegistrationIntegrationTest.kt",
        "tests": 3,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "ReleasableMetadataIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleasableMetadataIntegrationTest.kt",
        "tests": 7,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "UmbrellaJarsIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/UmbrellaJarsIntegrationTest.kt",
        "tests": 4,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "ChecksWiringIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ChecksWiringIntegrationTest.kt",
        "tests": 4,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "ConfigurationCacheReuseIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ConfigurationCacheReuseIntegrationTest.kt",
        "tests": 3,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      }
    ],
    "amended": [
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
        "tests": 3,
        "rows": [
          "checks-wiring",
          "checks-tests"
        ],
        "stage": "settings",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "SettingsBlocksGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/SettingsBlocksGatingTest.kt",
        "tests": 2,
        "rows": [
          "checks-wiring",
          "checks-tests"
        ],
        "stage": "settings",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "PluginAppliesGatingTest",
        "module": "build-publishing",
        "testSet": "gating",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt",
        "tests": 2,
        "rows": [],
        "stage": "wiring",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "MissingSettingIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/MissingSettingIntegrationTest.kt",
        "tests": 4,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "PublicationIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt",
        "tests": 4,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "BuildFeaturesIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt",
        "tests": 5,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "SettingsBlocksIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
        "tests": 2,
        "rows": [],
        "stage": "nested-builds",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "gating",
        "module": "build-publishing",
        "testSet": "gating",
        "tests": 20,
        "result": {
          "state": "passed",
          "passed": 20,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "component",
        "module": "build-publishing",
        "testSet": "component",
        "tests": 112,
        "result": {
          "state": "passed",
          "passed": 112,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "deterministic",
        "module": "build-publishing",
        "testSet": "deterministic",
        "tests": 99,
        "result": {
          "state": "passed",
          "passed": 99,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      },
      {
        "class": "integration",
        "module": "build-publishing",
        "testSet": "integration",
        "tests": 63,
        "result": {
          "state": "passed",
          "passed": 63,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T23:45:22Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-20",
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
        "what": "The stage Registration and wiring now names the four check Rows it touches, the Java-floor, logging-backend, release-metadata and umbrella-jar checks, beside the wiring and the tests: in it each check's task is registered under its name and its settings and outputs are wired to its inputs (plan.md §6.3, and the stage table of §13), so their outcomes wait for that stage. The stage had named the wiring and tests Rows alone, which would have given the four checks their outcomes at the end of stage The five tasks while nothing registered them; checked against the worktree, where no code registers the five tasks yet.",
        "when": "2026-12-20"
      },
      {
        "what": "The checks' tests Row's figures and the Tests Tab's counts of three classes were brought to the code at the merge: 38 deterministic tests in the five new classes, not 37; 13 tests in `ChecksRegistrationComponentTest`, not 12; 5 in `CheckResultsDeterministicTest`, not 4; 2 in `PluginAppliesGatingTest`, not 1; and `./gradlew build` with 231 tests and the integration set in 5 minutes 13 seconds, not 228 and 4 minutes 30 seconds. Established by counting each class's test annotations at the merge 96a55d3 with git, and from final-implementation.md's Verification as merged.",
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
    "8": "../8-publishing-plugin/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "published-output-checks": "../../../dashboards/published-output-checks/index.html"
    }
  }
}
);
