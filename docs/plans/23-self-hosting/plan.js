/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 23,
  "slug": "23-self-hosting",
  "folder": "docs/plans/23-self-hosting",
  "kind": "issue",
  "title": "The latest release builds two of the framework's own modules",
  "issueTitle": "test-harness and acceptance-tests built by the latest release",
  "function": "Until now `build-logic` builds every module of this repository, so nothing here uses the framework as Maven Central serves it. This change has the framework's latest release build the two modules that are never published, `test-harness` and `acceptance-tests`, through its JVM library plugin, applied as the README tells a library to. The settings name the release once, at one exact version, and Dependabot moves that version. `build-logic` builds every other module and takes nothing from a release. Everything the two modules' tests check today is still checked, and no published file and no version changes. The change also marks, in the older documents, what the release of 2026-12-24 settled. It is follow-up F10 of the framework's design, #1, and a unit of the roadmap, #65.",
  "status": "building",
  "sized": "2026-12-26T01:04:40Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-23-self-hosting",
  "baseline": {
    "ref": "main",
    "sha": "c60fbcfb0710c4a1b5a2541010d76f10a8b9ace3",
    "date": "2026-12-25"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "test-harness",
      "name": "Test harness",
      "status": "built",
      "board": "docs/dashboards/test-harness/index.html",
      "slot": 8
    },
    {
      "slug": "acceptance-tests",
      "name": "Acceptance tests",
      "status": "built",
      "board": "docs/dashboards/acceptance-tests/index.html",
      "slot": 9
    },
    {
      "slug": "repository-build",
      "name": "Repository build",
      "status": "built",
      "board": "docs/dashboards/repository-build/index.html",
      "slot": 1
    },
    {
      "slug": "continuous-integration",
      "name": "Continuous integration",
      "status": "built",
      "board": "docs/dashboards/continuous-integration/index.html",
      "slot": 10
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-26T04:15:42Z",
    "updated": "2026-12-26T05:06:06Z",
    "detail": "Document: 5 of 7 stages done; The state boards current.",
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
    "current": [
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-26T03:36:47Z"
    },
    "stages": [
      {
        "id": "release",
        "name": "The release the build takes",
        "state": "done",
        "rows": [],
        "brief": "The settings name the framework's latest release, the root script loads its JVM library plugin with the tools it brings, and Dependabot may move the version.",
        "kind": "work",
        "steps": [
          {
            "id": "release-settings",
            "name": "Import the released catalog",
            "state": "done",
            "finished": "2026-12-26T02:37:20Z"
          },
          {
            "id": "release-root",
            "name": "Load the plugin and its tools",
            "state": "done",
            "finished": "2026-12-26T02:37:29Z"
          },
          {
            "id": "release-dependabot",
            "name": "Let Dependabot move the version",
            "state": "done",
            "finished": "2026-12-26T02:37:35Z"
          },
          {
            "id": "release-gating",
            "name": "Hold the three by gating tests",
            "state": "done",
            "finished": "2026-12-26T02:39:10Z"
          }
        ],
        "started": "2026-12-26T02:33:53Z",
        "finished": "2026-12-26T02:39:10Z",
        "report": "The settings import the framework's catalog at 1.0.0, the root script loads its JVM library plugin with detekt and the validator, and Dependabot moves that version alone. The build passes with all 230 tests of build-logic, four of them new."
      },
      {
        "id": "harness",
        "name": "The test harness on the release",
        "state": "done",
        "rows": [],
        "brief": "The release builds `test-harness`, with each of its settings kept or its change named.",
        "kind": "work",
        "steps": [
          {
            "id": "harness-script",
            "name": "Write the module's script",
            "state": "done",
            "finished": "2026-12-26T02:39:21Z"
          },
          {
            "id": "harness-gating",
            "name": "Hold the script by gating tests",
            "state": "done",
            "finished": "2026-12-26T02:39:47Z"
          }
        ],
        "started": "2026-12-26T02:39:10Z",
        "finished": "2026-12-26T02:39:47Z",
        "report": "The framework's latest release builds test-harness. Its settings are kept, or their change is named in the plan, and explicit API mode, the API check and detekt are switched off in its script. The build passes with all 304 tests of the module, two of them new."
      },
      {
        "id": "acceptance",
        "name": "The acceptance tests on the release",
        "state": "done",
        "rows": [],
        "brief": "The release builds `acceptance-tests`, whose tests still take the framework from this source.",
        "kind": "work",
        "steps": [
          {
            "id": "acceptance-script",
            "name": "Write the module's script",
            "state": "done",
            "finished": "2026-12-26T02:39:58Z"
          },
          {
            "id": "acceptance-dump",
            "name": "Commit the empty API dump",
            "state": "done",
            "finished": "2026-12-26T02:40:07Z"
          },
          {
            "id": "acceptance-gating",
            "name": "Hold the script by gating tests",
            "state": "done",
            "finished": "2026-12-26T02:40:18Z"
          }
        ],
        "started": "2026-12-26T02:39:47Z",
        "finished": "2026-12-26T02:40:18Z",
        "report": "The framework's latest release builds acceptance-tests, whose tests still take the framework from this source. Only detekt is switched off, and the module's empty API dump is in place. The build passes with all 7 tests of the module under check, one of them new."
      },
      {
        "id": "prose",
        "name": "The contributors' guide and the changelog",
        "state": "done",
        "rows": [],
        "brief": "The guide says which modules the latest release builds and how its version moves.",
        "kind": "work",
        "steps": [
          {
            "id": "prose-contributing",
            "name": "Write the guide's section and correct its rows",
            "state": "done",
            "finished": "2026-12-26T02:40:32Z"
          },
          {
            "id": "prose-changelog",
            "name": "Write the changelog's entry",
            "state": "done",
            "finished": "2026-12-26T02:41:01Z"
          }
        ],
        "started": "2026-12-26T02:40:18Z",
        "finished": "2026-12-26T02:41:01Z",
        "report": "The contributors' guide says which modules the latest release builds, how its version moves and which tools load once for the whole build, and the changelog has the entry of this change."
      },
      {
        "id": "marks",
        "name": "The marks on the older documents",
        "state": "done",
        "rows": [],
        "brief": "The older documents say what the first release settled and where the release is named.",
        "kind": "work",
        "steps": [
          {
            "id": "marks-design",
            "name": "Mark the framework's design",
            "state": "done",
            "finished": "2026-12-26T02:41:18Z"
          },
          {
            "id": "marks-units",
            "name": "Mark the units' consequences",
            "state": "done",
            "finished": "2026-12-26T02:41:18Z"
          },
          {
            "id": "marks-roadmap",
            "name": "Mark the roadmap",
            "state": "done",
            "finished": "2026-12-26T02:41:18Z"
          }
        ],
        "started": "2026-12-26T02:41:01Z",
        "finished": "2026-12-26T02:41:20Z",
        "report": "Ten older documents carry 30 dated marks: what the release of 2026-12-24 settled, where the release is named, and which rows are closed. The roadmap's unit reads as landed. Every link of the marked documents resolves."
      },
      {
        "id": "verification",
        "name": "The verification",
        "state": "done",
        "rows": [],
        "brief": "Both modules pass every test on the release, and no published file has changed.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "./gradlew build",
            "state": "done",
            "finished": "2026-12-26T02:41:46Z"
          },
          {
            "id": "verify-docs",
            "name": "The API reference",
            "state": "done",
            "finished": "2026-12-26T02:42:17Z"
          },
          {
            "id": "verify-nested",
            "name": "The nested-build sets of both modules",
            "state": "done",
            "finished": "2026-12-26T02:57:37Z"
          },
          {
            "id": "verify-published",
            "name": "The published files, compared",
            "state": "done",
            "finished": "2026-12-26T02:42:43Z"
          },
          {
            "id": "verify-fault",
            "name": "A named set without a test fails",
            "state": "done",
            "finished": "2026-12-26T02:44:21Z"
          }
        ],
        "started": "2026-12-26T02:41:20Z",
        "finished": "2026-12-26T02:57:48Z",
        "report": "The build, the API reference and the nested-build sets of both modules pass: 304, 50 and 34 tests in test-harness, 7, 72 and 3 in acceptance-tests, none failed or skipped. The five published modules give the same 41 files as before. A named set without a test fails, as does each other fault put in on purpose.",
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
          "started": "2026-12-26T04:13:16Z",
          "finished": "2026-12-26T04:15:42Z",
          "report": "The documents say exactly which steps Dependabot does not make, and the two older places have their marks. The tests pass."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-26T05:06:06Z",
      "note": "5 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T01:04:40Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-26T01:04:40Z",
          "ended": "2026-12-26T01:12:12Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-26T01:04:40Z"
          },
          "detail": "The two unpublished modules move onto the released JVM library plugin. The carried-over settings of the test harness and the rows only a release could settle are part of the work."
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T01:12:12Z",
          "ended": "2026-12-26T02:33:53Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-26T02:31:52Z"
          },
          "detail": "The consequences are recorded: no published file changes, the framework's latest release builds two of this repository's modules from now on, and six follow-ups are listed, first the conventions those two modules still switch off.",
          "plan": {
            "state": "writing",
            "since": "2026-12-26T01:12:12Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-26T01:12:12Z",
                "finished": "2026-12-26T02:18:45Z",
                "report": "The plan is drafted whole: the exact text of every changed file, each setting of the test harness kept or its change named, the marks on ten older documents, the tests, the runs and the stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-26T02:18:45Z",
                "finished": "2026-12-26T02:25:54Z",
                "report": "The plan is accepted: its text gives exactly the change that was tried, the whole build passes after each of its first three stages, and the check added one more gating test, that build-logic takes nothing from a release.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-26T02:25:54Z",
                "finished": "2026-12-26T02:31:52Z",
                "report": "The consequences are recorded: no published file changes, the framework's latest release builds two of this repository's modules from now on, and six follow-ups are listed, first the conventions those two modules still switch off."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-26T02:31:52Z",
                "finished": "2026-12-26T02:33:53Z",
                "report": "The plan is accepted: the whole change was tried in a copy of the repository, where every check passed and no published file changed."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T02:33:53Z",
          "ended": "2026-12-26T02:33:53Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T02:33:53Z"
          },
          "detail": "The plan is accepted: the whole change was tried in a copy of the repository, where every check passed and no published file changed.",
          "branch": "feat/issue-23-self-hosting"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T02:33:53Z",
          "ended": "2026-12-26T02:58:51Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T02:57:48Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The build, the API reference and the nested-build sets of both modules pass: 304, 50 and 34 tests in test-harness, 7, 72 and 3 in acceptance-tests, none failed or skipped. The five published modules give the same 41 files as before. A named set without a test fails, as does each other fault put in on purpose.",
          "stages": [
            {
              "id": "release",
              "name": "The release the build takes",
              "state": "done",
              "rows": [],
              "brief": "The settings name the framework's latest release, the root script loads its JVM library plugin with the tools it brings, and Dependabot moves the version.",
              "kind": "work",
              "steps": [
                {
                  "id": "release-settings",
                  "name": "Import the released catalog",
                  "state": "done",
                  "finished": "2026-12-26T02:37:20Z"
                },
                {
                  "id": "release-root",
                  "name": "Load the plugin and its tools",
                  "state": "done",
                  "finished": "2026-12-26T02:37:29Z"
                },
                {
                  "id": "release-dependabot",
                  "name": "Let Dependabot move the version",
                  "state": "done",
                  "finished": "2026-12-26T02:37:35Z"
                },
                {
                  "id": "release-gating",
                  "name": "Hold the three by gating tests",
                  "state": "done",
                  "finished": "2026-12-26T02:39:10Z"
                }
              ],
              "started": "2026-12-26T02:33:53Z",
              "finished": "2026-12-26T02:39:10Z",
              "report": "The settings import the framework's catalog at 1.0.0, the root script loads its JVM library plugin with detekt and the validator, and Dependabot moves that version alone. The build passes with all 230 tests of build-logic, four of them new."
            },
            {
              "id": "harness",
              "name": "The test harness on the release",
              "state": "done",
              "rows": [],
              "brief": "The release builds `test-harness`, with each of its settings kept or its change named.",
              "kind": "work",
              "steps": [
                {
                  "id": "harness-script",
                  "name": "Write the module's script",
                  "state": "done",
                  "finished": "2026-12-26T02:39:21Z"
                },
                {
                  "id": "harness-gating",
                  "name": "Hold the script by gating tests",
                  "state": "done",
                  "finished": "2026-12-26T02:39:47Z"
                }
              ],
              "started": "2026-12-26T02:39:10Z",
              "finished": "2026-12-26T02:39:47Z",
              "report": "The framework's latest release builds test-harness. Its settings are kept, or their change is named in the plan, and explicit API mode, the API check and detekt are switched off in its script. The build passes with all 304 tests of the module, two of them new."
            },
            {
              "id": "acceptance",
              "name": "The acceptance tests on the release",
              "state": "done",
              "rows": [],
              "brief": "The release builds `acceptance-tests`, whose tests still take the framework from this source.",
              "kind": "work",
              "steps": [
                {
                  "id": "acceptance-script",
                  "name": "Write the module's script",
                  "state": "done",
                  "finished": "2026-12-26T02:39:58Z"
                },
                {
                  "id": "acceptance-dump",
                  "name": "Commit the empty API dump",
                  "state": "done",
                  "finished": "2026-12-26T02:40:07Z"
                },
                {
                  "id": "acceptance-gating",
                  "name": "Hold the script by gating tests",
                  "state": "done",
                  "finished": "2026-12-26T02:40:18Z"
                }
              ],
              "started": "2026-12-26T02:39:47Z",
              "finished": "2026-12-26T02:40:18Z",
              "report": "The framework's latest release builds acceptance-tests, whose tests still take the framework from this source. Only detekt is switched off, and the module's empty API dump is in place. The build passes with all 7 tests of the module under check, one of them new."
            },
            {
              "id": "prose",
              "name": "The contributors' guide and the changelog",
              "state": "done",
              "rows": [],
              "brief": "The guide says which modules the latest release builds and how its version moves.",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-contributing",
                  "name": "Write the guide's section and correct its rows",
                  "state": "done",
                  "finished": "2026-12-26T02:40:32Z"
                },
                {
                  "id": "prose-changelog",
                  "name": "Write the changelog's entry",
                  "state": "done",
                  "finished": "2026-12-26T02:41:01Z"
                }
              ],
              "started": "2026-12-26T02:40:18Z",
              "finished": "2026-12-26T02:41:01Z",
              "report": "The contributors' guide says which modules the latest release builds, how its version moves and which tools load once for the whole build, and the changelog has the entry of this change."
            },
            {
              "id": "marks",
              "name": "The marks on the older documents",
              "state": "done",
              "rows": [],
              "brief": "The older documents say what the first release settled and where the release is named.",
              "kind": "work",
              "steps": [
                {
                  "id": "marks-design",
                  "name": "Mark the framework's design",
                  "state": "done",
                  "finished": "2026-12-26T02:41:18Z"
                },
                {
                  "id": "marks-units",
                  "name": "Mark the units' consequences",
                  "state": "done",
                  "finished": "2026-12-26T02:41:18Z"
                },
                {
                  "id": "marks-roadmap",
                  "name": "Mark the roadmap",
                  "state": "done",
                  "finished": "2026-12-26T02:41:18Z"
                }
              ],
              "started": "2026-12-26T02:41:01Z",
              "finished": "2026-12-26T02:41:20Z",
              "report": "Ten older documents carry 30 dated marks: what the release of 2026-12-24 settled, where the release is named, and which rows are closed. The roadmap's unit reads as landed. Every link of the marked documents resolves."
            },
            {
              "id": "verification",
              "name": "The verification",
              "state": "done",
              "rows": [],
              "brief": "Both modules pass every test on the release, and no published file has changed.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "./gradlew build",
                  "state": "done",
                  "finished": "2026-12-26T02:41:46Z"
                },
                {
                  "id": "verify-docs",
                  "name": "The API reference",
                  "state": "done",
                  "finished": "2026-12-26T02:42:17Z"
                },
                {
                  "id": "verify-nested",
                  "name": "The nested-build sets of both modules",
                  "state": "done",
                  "finished": "2026-12-26T02:57:37Z"
                },
                {
                  "id": "verify-published",
                  "name": "The published files, compared",
                  "state": "done",
                  "finished": "2026-12-26T02:42:43Z"
                },
                {
                  "id": "verify-fault",
                  "name": "A named set without a test fails",
                  "state": "done",
                  "finished": "2026-12-26T02:44:21Z"
                }
              ],
              "started": "2026-12-26T02:41:20Z",
              "finished": "2026-12-26T02:57:48Z",
              "report": "The build, the API reference and the nested-build sets of both modules pass: 304, 50 and 34 tests in test-harness, 7, 72 and 3 in acceptance-tests, none failed or skipped. The five published modules give the same 41 files as before. A named set without a test fails, as does each other fault put in on purpose.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T02:58:51Z",
          "ended": "2026-12-26T03:36:47Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T02:58:51Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T03:36:47Z",
              "findings": {
                "test": 6,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-26T04:01:27Z",
          "ended": "2026-12-26T04:13:16Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T04:01:27Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T04:13:16Z",
              "findings": {
                "test": 0,
                "code": 3
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/949b5d33/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-26T03:36:47Z",
          "ended": "2026-12-26T04:01:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T04:01:27Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "Every setting the two scripts now carry themselves is held by a gating test, and the guide says which releases are taken by hand. The build passes.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T03:36:47Z",
                "finished": "2026-12-26T04:00:00Z",
                "report": "The plan says which releases Dependabot does not offer and what the new gating tests hold."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T03:36:47Z",
                "finished": "2026-12-26T04:01:27Z",
                "report": "Every setting the two scripts now carry themselves is held by a gating test, and the guide says which releases are taken by hand. The build passes."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-26T04:01:27Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T03:36:47Z",
              "findings": {
                "test": 6,
                "code": 2
              },
              "severity": {
                "minor": 4,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-26T04:13:16Z",
          "ended": "2026-12-26T04:15:42Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T04:15:42Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The documents say exactly which steps Dependabot does not make, and the two older places have their marks. The tests pass.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-26T04:13:16Z",
                "finished": "2026-12-26T04:15:42Z",
                "report": "The documents say exactly which steps Dependabot does not make, and the two older places have their marks. The tests pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T04:13:16Z",
              "findings": {
                "test": 0,
                "code": 3
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "23-self-hosting/949b5d33/tests/index.html"
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T03:36:47Z",
        "findings": {
          "test": 6,
          "code": 2
        },
        "severity": {
          "minor": 4,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "23-self-hosting/ca070e8d/tests/index.html"
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T04:13:16Z",
        "findings": {
          "test": 0,
          "code": 3
        },
        "severity": {
          "minor": 3,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "23-self-hosting/949b5d33/tests/index.html"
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
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "The comments read against the standard",
          "state": "done",
          "started": "2026-12-26T04:15:42Z",
          "finished": "2026-12-26T04:28:49Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "The comments corrected",
          "state": "done",
          "started": "2026-12-26T04:28:49Z",
          "finished": "2026-12-26T04:47:49Z"
        },
        {
          "id": "dokka-check",
          "name": "The API reference made",
          "state": "done",
          "finished": "2026-12-26T04:47:49Z"
        },
        {
          "id": "reconcile-plan",
          "name": "The plan's documents brought to the build",
          "state": "done",
          "started": "2026-12-26T04:47:49Z",
          "finished": "2026-12-26T05:06:06Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-26T05:06:06Z"
        },
        {
          "id": "state-boards",
          "name": "The state boards",
          "state": "current",
          "started": "2026-12-26T05:06:06Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "todo"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "no research of its own: the gaps from plan.md §2 and §8.2, the roadmap's findings and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "no architecture step: the options from plan.md §4 to §9 and the roadmap's findings on this build"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md"
    }
  ],
  "trail": [
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted whole: the exact text of every changed file, each setting of the test harness kept or its change named, the marks on ten older documents, the tests, the runs and the stages."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: its text gives exactly the change that was tried, the whole build passes after each of its first three stages, and the check added one more gating test, that build-logic takes nothing from a release."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are recorded: no published file changes, the framework's latest release builds two of this repository's modules from now on, and six follow-ups are listed, first the conventions those two modules still switch off."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Branch `feat/issue-23-self-hosting` cut; implementation starts at release"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "release done; harness current: The test harness on the release"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "harness done; acceptance current: The acceptance tests on the release"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "acceptance done; prose current: The contributors' guide and the changelog"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "prose done; marks current: The marks on the older documents"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "marks done; verification current: The verification"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: changes requested, 8 findings (4 minor, 4 other; 6 test, 2 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Plan re-pass for Quality Review 1's findings | Fixes for Quality Review 1's findings"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: changes requested, 3 findings (3 minor; 3 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction of Quality Review 2: Fixes for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The documentation check current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The comments corrected current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The plan's documents brought to the build current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: The state boards current"
    }
  ],
  "rows": [
    {
      "id": "release-name",
      "group": "Code",
      "name": "What names the release",
      "system": "repository-build",
      "where": "settings.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in this build names a release of the framework. The settings import one catalog beside Gradle's own, `buildLibs`, and every convention comes from `build-logic`. A fault in the artifacts Maven Central serves would first show in a library's build.",
        "evidence": [
          "`settings.gradle.kts:16-18`: one catalog, `buildLibs`, beside Gradle's default `libs`",
          "`settings.gradle.kts:1-3`: the header says that the modules' conventions come from the included `build-logic`",
          "`README.md:26-31`: how the README has a library import the released catalog, as `spartan`"
        ],
        "source": "plan.md §2.1, §5.1",
        "link": "plan.md#51-what-names-the-release"
      },
      "options": [
        {
          "id": "settings-import",
          "name": "The released catalog imported in the settings, as `spartan`",
          "verdict": "accepted",
          "summary": "The way the README gives a library, at one exact version. The catalog's entries carry the plugins' versions, so one line names the release for every plugin of the framework this build applies.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "build-catalog-file",
          "name": "An entry in `gradle/build.versions.toml`",
          "verdict": "declined",
          "why": "GitHub refuses Dependabot's change to a catalog file that the settings declare, so nothing would move the version.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "libs-catalog-file",
          "name": "An entry in `gradle/libs.versions.toml`",
          "verdict": "declined",
          "why": "`build-catalog` publishes every entry of that file.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "root-plugins-block",
          "name": "A version for each plugin in the root script's `plugins` block",
          "verdict": "declined",
          "why": "It works, with a version for each plugin and no alias in the modules, where the import names the release once.",
          "source": "the roadmap's findings on this build, §5",
          "link": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#5-what-can-name-the-release"
        },
        {
          "id": "version-range",
          "name": "A range or `+` as the version",
          "verdict": "declined",
          "why": "One commit would build with different releases on different days.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        },
        {
          "id": "own-version",
          "name": "The `version` of `gradle.properties`",
          "verdict": "declined",
          "why": "It names what this source is and moves at a release. The two are equal only because nothing has been released since `1.0.0`.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-what-names-the-release"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The settings import the framework's published catalog as `spartan`, and that one line names the release for every plugin of the framework this build applies.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "0ca395c369ba"
            }
          },
          {
            "text": "The version is one exact release, never a range or `+`.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "0ca395c369ba"
            }
          },
          {
            "text": "It is not the `version` of `gradle.properties`, and no test ties the two together or names `1.0.0`.",
            "ref": "plan.md#51-what-names-the-release",
            "excerpt": {
              "ref": "plan.md#51-what-names-the-release",
              "heading": "5.1 What names the release",
              "paragraph": "One line in the settings, `create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:1.0.0\") }`. The catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives. · The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes. · One exact version. With a range or …",
              "hash": "0ca395c369ba"
            }
          },
          {
            "text": "`build-logic` takes nothing from a release and always builds without one.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "f50b56e1c56c"
            }
          }
        ]
      }
    },
    {
      "id": "carried-tools",
      "group": "Code",
      "name": "One copy of each tool the release carries",
      "system": "repository-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "risk",
        "summary": "The root script loads the Kotlin plugin and Dokka alone, so detekt and the binary-compatibility validator reach the modules through `build-logic`. Gradle gives every module the copy the root script loads and hides the one a convention brings, and the release's plugin brings both tools.",
        "evidence": [
          "`build.gradle.kts:6-12`: the root's block, the Kotlin plugin and Dokka",
          "`build-logic/build.gradle.kts:29-30`: detekt and the validator on `build-logic`'s class path",
          "measured with the release's plugin on the root script alone and a newer detekt in `gradle/libs.versions.toml`: every module that has detekt gets the release's older one"
        ],
        "source": "plan.md §5.2",
        "link": "plan.md#52-one-copy-of-each-carried-tool"
      },
      "options": [
        {
          "id": "root-names-both",
          "name": "detekt and the validator named in the root script too",
          "verdict": "accepted",
          "summary": "From this build's own catalog, with `apply false`, beside the release's plugin. Gradle then loads the newer of the two versions, so a tool moved in the file moves for every module at once, as today.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-one-copy-of-each-carried-tool"
        },
        {
          "id": "release-plugin-alone",
          "name": "The release's plugin alone on the root script",
          "verdict": "declined",
          "why": "Every module, the plugin modules and `markers-core` included, would get the release's detekt and validator, and a newer version in `gradle/libs.versions.toml` would do nothing.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-one-copy-of-each-carried-tool"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The root script requests the release's JVM library plugin with `apply false`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "f50b56e1c56c"
            }
          },
          {
            "text": "It also names detekt and the binary-compatibility validator from this build's own catalog, with `apply false`, as it already names the Kotlin plugin.",
            "ref": "plan.md#52-one-copy-of-each-carried-tool",
            "excerpt": {
              "ref": "plan.md#52-one-copy-of-each-carried-tool",
              "heading": "5.2 One copy of each carried tool",
              "paragraph": "Gradle gives each module a script class loader whose parent is the root script's. A class the parent has is taken from there. What the root's `plugins {}` block resolves therefore serves every module, and the copy a `build-logic` convention brings to a module is hidden behind it. Within the root's block the usual rule for one class path holds: of two versions the newer wins (`self-hosting-gradle-mechanics.md`, F4). · Today the root names the Kotlin plugin and Dokka, so detekt and the validator come from `build-logic`, at the versions of `gradle/libs.versions.toml`. With the release's plugin …",
              "hash": "3752698c0e1e"
            }
          },
          {
            "text": "A tool moved in `gradle/libs.versions.toml` moves for every module at once, and a version below the release's does nothing.",
            "ref": "plan.md#52-one-copy-of-each-carried-tool",
            "excerpt": {
              "ref": "plan.md#52-one-copy-of-each-carried-tool",
              "heading": "5.2 One copy of each carried tool",
              "paragraph": "Gradle gives each module a script class loader whose parent is the root script's. A class the parent has is taken from there. What the root's `plugins {}` block resolves therefore serves every module, and the copy a `build-logic` convention brings to a module is hidden behind it. Within the root's block the usual rule for one class path holds: of two versions the newer wins (`self-hosting-gradle-mechanics.md`, F4). · Today the root names the Kotlin plugin and Dokka, so detekt and the validator come from `build-logic`, at the versions of `gradle/libs.versions.toml`. With the release's plugin …",
              "hash": "3752698c0e1e"
            }
          }
        ]
      }
    },
    {
      "id": "test-harness-script",
      "group": "Code",
      "name": "The test harness on the release",
      "system": "test-harness",
      "where": "test-harness/build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` builds the harness, not a release. The framework's JVM library plugin holds a module to more than the harness meets: explicit API mode, a committed API dump and detekt. The harness also has settings of its own that a new script must carry over.",
        "evidence": [
          "`test-harness/build.gradle.kts:18-22`: the three conventions of `build-logic`",
          "`test-harness/build.gradle.kts:24-42`: Java 17 and API version 2.4, through Kotlin's and Java's own blocks",
          "on `1.0.0` with nothing switched off: 20 declarations with no visibility, no API dump and 344 detekt findings"
        ],
        "source": "plan.md §2.3, §7",
        "link": "plan.md#23-what-the-two-modules-meet-of-it"
      },
      "options": [
        {
          "id": "three-switched-off",
          "name": "The release's plugin, with those three conventions switched off in the script",
          "verdict": "accepted",
          "summary": "Each goes off through the tool's own setting or task, in one region that says why. The nested-build convention stays, and each setting the harness has today is kept or its change is named.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        },
        {
          "id": "detekt-configuration",
          "name": "A detekt configuration of the module's own",
          "verdict": "declined",
          "why": "It would list what no one acts on, and would have to be kept valid against each new detekt.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module applies the release's JVM library plugin by catalog alias first, and `buildframework.nested-build-tests` second.",
            "ref": "plan.md#63-test-harnessbuildgradlekts",
            "excerpt": {
              "ref": "plan.md#63-test-harnessbuildgradlekts",
              "heading": "6.3 `test-harness/build.gradle.kts`",
              "paragraph": "From the top of the file to the end of the region \"test sets\" it becomes the following. The three regions after it, the files the samples copy, the files the gating tests read and the planted variables, stay as they are.",
              "hash": "ef13dbb964f3"
            }
          },
          {
            "text": "The script switches off explicit API mode, the API check and detekt, each through the tool's own setting or task.",
            "ref": "plan.md#54-what-the-sources-do-not-meet",
            "excerpt": {
              "ref": "plan.md#54-what-the-sources-do-not-meet",
              "heading": "5.4 What the sources do not meet",
              "paragraph": "`test-harness` switches off three conventions: explicit API mode (`kotlin { explicitApi = ExplicitApiMode.Disabled }`), the API check (`apiValidation { validationDisabled = true }`) and detekt (every `Detekt` task disabled). `acceptance-tests` switches off detekt alone. Each goes through the tool's own setting or task, in one region of the script that says why. The README names the first as the way to turn the mode off. · `acceptance-tests` keeps explicit API mode and the API check, which cost it nothing: it has no main source. `apiCheck` needs the empty dump `api/acceptance-tests.api`, …",
              "hash": "da1dcd7eae13"
            }
          },
          {
            "text": "Java 17 and Kotlin API version 2.4 stay, set in `spartanBuild`.",
            "ref": "plan.md#53-what-each-module-takes-and-from-where",
            "excerpt": {
              "ref": "plan.md#53-what-each-module-takes-and-from-where",
              "heading": "5.3 What each module takes, and from where",
              "paragraph": "The release's plugin is applied first and the convention second. The convention configures its three tasks by name, whichever plugin registers them (`buildframework.nested-build-tests.gradle.kts:6-9`). · The configurations of both modules were compared before and after: the class paths, their attributes, and each named set's filter, system properties, timeout, launcher and failure on no match are the same. The differences are those that section 7 names. · `java-library` adds a class-folder variant, so the modules that test with the harness compile against its class folder and no longer its …",
              "hash": "4a1bcfc2005e"
            }
          },
          {
            "text": "Each setting the test harness has today is kept, or its change is named.",
            "ref": "plan.md#7-the-harnesss-settings-carried-over",
            "excerpt": {
              "ref": "plan.md#7-the-harnesss-settings-carried-over",
              "heading": "7. The harness's settings, carried over",
              "paragraph": "Section 12 of the harness's plan lists what the module's script must carry over.",
              "hash": "7fb99d287824"
            }
          }
        ]
      }
    },
    {
      "id": "acceptance-tests-script",
      "group": "Code",
      "name": "The acceptance tests on the release",
      "system": "acceptance-tests",
      "where": "acceptance-tests/build.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` builds this module too. On the framework's plugin it meets explicit API mode, since it has no main source, but has no API dump and does not meet detekt. The plugin also adds logback to the tests' run time, where the harness already brings Gradle's own slf4j provider.",
        "evidence": [
          "`acceptance-tests/build.gradle.kts:19-23`: the three conventions of `build-logic`",
          "on `1.0.0` with nothing switched off: no API dump and 57 detekt findings",
          "`build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt:67-77`: the plugin adds logback to the tests' run time"
        ],
        "source": "plan.md §2.3",
        "link": "plan.md#23-what-the-two-modules-meet-of-it"
      },
      "options": [
        {
          "id": "detekt-switched-off",
          "name": "The release's plugin, with detekt alone switched off",
          "verdict": "accepted",
          "summary": "Explicit API mode and the API check stay on, with an empty API dump committed. logback is left out of the tests' run time, so they log as today.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        },
        {
          "id": "all-three-switched-off",
          "name": "Explicit API mode and the API check off as well, as in `test-harness`",
          "verdict": "declined",
          "why": "Both cost the module nothing, since it has no main source.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-what-the-sources-do-not-meet"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The module applies the release's JVM library plugin by catalog alias first, and `buildframework.nested-build-tests` second.",
            "ref": "plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump",
            "excerpt": {
              "ref": "plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump",
              "heading": "6.4 `acceptance-tests/build.gradle.kts` and its API dump",
              "paragraph": "From the top of the file to the end of the region \"tests\" it becomes the following. The regions after it (the four publications, the README, the files the gating tests read) stay. New file `acceptance-tests/api/acceptance-tests.api`, empty: `./gradlew :acceptance-tests:apiDump` writes it.",
              "hash": "f6969b0b696c"
            }
          },
          {
            "text": "The script switches off detekt alone.",
            "ref": "plan.md#54-what-the-sources-do-not-meet",
            "excerpt": {
              "ref": "plan.md#54-what-the-sources-do-not-meet",
              "heading": "5.4 What the sources do not meet",
              "paragraph": "`test-harness` switches off three conventions: explicit API mode (`kotlin { explicitApi = ExplicitApiMode.Disabled }`), the API check (`apiValidation { validationDisabled = true }`) and detekt (every `Detekt` task disabled). `acceptance-tests` switches off detekt alone. Each goes through the tool's own setting or task, in one region of the script that says why. The README names the first as the way to turn the mode off. · `acceptance-tests` keeps explicit API mode and the API check, which cost it nothing: it has no main source. `apiCheck` needs the empty dump `api/acceptance-tests.api`, …",
              "hash": "da1dcd7eae13"
            }
          },
          {
            "text": "Explicit API mode and the API check, which the release's plugin brings, are left on, so the empty dump `api/acceptance-tests.api` is committed.",
            "ref": "plan.md#54-what-the-sources-do-not-meet",
            "excerpt": {
              "ref": "plan.md#54-what-the-sources-do-not-meet",
              "heading": "5.4 What the sources do not meet",
              "paragraph": "`test-harness` switches off three conventions: explicit API mode (`kotlin { explicitApi = ExplicitApiMode.Disabled }`), the API check (`apiValidation { validationDisabled = true }`) and detekt (every `Detekt` task disabled). `acceptance-tests` switches off detekt alone. Each goes through the tool's own setting or task, in one region of the script that says why. The README names the first as the way to turn the mode off. · `acceptance-tests` keeps explicit API mode and the API check, which cost it nothing: it has no main source. `apiCheck` needs the empty dump `api/acceptance-tests.api`, …",
              "hash": "da1dcd7eae13"
            }
          },
          {
            "text": "The script leaves logback out of the run time, so the module's tests log through Gradle's own slf4j provider, as today.",
            "ref": "plan.md#53-what-each-module-takes-and-from-where",
            "excerpt": {
              "ref": "plan.md#53-what-each-module-takes-and-from-where",
              "heading": "5.3 What each module takes, and from where",
              "paragraph": "The release's plugin is applied first and the convention second. The convention configures its three tasks by name, whichever plugin registers them (`buildframework.nested-build-tests.gradle.kts:6-9`). · The configurations of both modules were compared before and after: the class paths, their attributes, and each named set's filter, system properties, timeout, launcher and failure on no match are the same. The differences are those that section 7 names. · `java-library` adds a class-folder variant, so the modules that test with the harness compile against its class folder and no longer its …",
              "hash": "4a1bcfc2005e"
            }
          }
        ]
      }
    },
    {
      "id": "test-sets",
      "group": "Code",
      "name": "The test sets of the two scripts",
      "system": "test-harness",
      "where": "the test-set lines of both scripts",
      "gap": {
        "kind": "risk",
        "summary": "The release's plugin treats test sets otherwise than `build-logic` does. It registers a task for each of the organization's seven sets, lets one without tests pass, and leaves `test` without a filter. A named set that lost its tests would go unnoticed, and `check` would start nested builds.",
        "evidence": [
          "`test-harness/build.gradle.kts:71`, `acceptance-tests/build.gradle.kts:44`: today each module declares its sets, and `test` runs none that starts nested builds",
          "`build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt:33-48`: the plugin's seven tasks, each of which passes when it selects no test"
        ],
        "source": "plan.md §2.2, §5.5",
        "link": "plan.md#55-the-test-sets"
      },
      "options": [
        {
          "id": "named-sets",
          "name": "The sets named in each script, with two statements",
          "verdict": "accepted",
          "summary": "The value `testSets` names the sets the module has. One statement makes a named set fail when it selects no test, and the other has `test` select only the named sets that start no nested build.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-test-sets"
        },
        {
          "id": "test-sets-convention",
          "name": "`buildframework.test-sets` kept beside the release's plugin",
          "verdict": "declined",
          "why": "Both register the same task names.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-test-sets"
        },
        {
          "id": "shared-helper",
          "name": "A helper in `build-logic` for the two statements",
          "verdict": "declined",
          "why": "It would serve two modules. #79, which moves four more, is the place to weigh one.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-test-sets"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The value `testSets` in each script names the sets the module has.",
            "ref": "plan.md#55-the-test-sets",
            "excerpt": {
              "ref": "plan.md#55-the-test-sets",
              "heading": "5.5 The test sets",
              "paragraph": "The value `testSets` in each script names the sets the module has. Two statements make it count: each named set's task fails when it selects no test, as a set declared through `buildframework.test-sets` does today; and `test` selects the named sets that start no nested build, so `check` stays free of them. `TestSet` and `selectedByTest` are `build-logic`'s own (`TestSet.kt:15`, `:58-59`), which the nested-build convention brings to the script. · A script that named none of the gating, component and deterministic sets would leave `test` without a filter, and `test` would run everything. Both …",
              "hash": "49cd416f1034"
            }
          },
          {
            "text": "Each named set's task fails when it selects no test.",
            "ref": "plan.md#55-the-test-sets",
            "excerpt": {
              "ref": "plan.md#55-the-test-sets",
              "heading": "5.5 The test sets",
              "paragraph": "The value `testSets` in each script names the sets the module has. Two statements make it count: each named set's task fails when it selects no test, as a set declared through `buildframework.test-sets` does today; and `test` selects the named sets that start no nested build, so `check` stays free of them. `TestSet` and `selectedByTest` are `build-logic`'s own (`TestSet.kt:15`, `:58-59`), which the nested-build convention brings to the script. · A script that named none of the gating, component and deterministic sets would leave `test` without a filter, and `test` would run everything. Both …",
              "hash": "49cd416f1034"
            }
          },
          {
            "text": "`test` selects the named sets that start no nested build, so `check` stays free of nested builds.",
            "ref": "plan.md#55-the-test-sets",
            "excerpt": {
              "ref": "plan.md#55-the-test-sets",
              "heading": "5.5 The test sets",
              "paragraph": "The value `testSets` in each script names the sets the module has. Two statements make it count: each named set's task fails when it selects no test, as a set declared through `buildframework.test-sets` does today; and `test` selects the named sets that start no nested build, so `check` stays free of them. `TestSet` and `selectedByTest` are `build-logic`'s own (`TestSet.kt:15`, `:58-59`), which the nested-build convention brings to the script. · A script that named none of the gating, component and deterministic sets would leave `test` without a filter, and `test` would run everything. Both …",
              "hash": "49cd416f1034"
            }
          }
        ]
      }
    },
    {
      "id": "dependabot",
      "group": "Code",
      "name": "What moves the release's version",
      "system": "repository-build",
      "where": ".github/dependabot.yml",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no Dependabot file. Once the settings name a release, nothing would move that version when Maven Central serves the next one.",
        "evidence": [
          "`.github/` holds the workflows and the script of CI's mirror, and no `dependabot.yml`",
          "two of Dependabot's changes to a catalog imported in the settings were merged in other projects, on 2026-12-23 and 2026-12-24"
        ],
        "source": "plan.md §2.1, §3; the roadmap's findings on this build, §5",
        "link": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#5-what-can-name-the-release"
      },
      "options": [
        {
          "id": "released-catalog-weekly",
          "name": "A weekly update of the released catalog alone",
          "verdict": "accepted",
          "summary": "`allow` keeps the update to that one name. Weekly is enough: the framework releases at most a few times a month, and a few days' delay costs nothing.",
          "source": "plan.md §6.5",
          "link": "plan.md#65-githubdependabotyml-new"
        },
        {
          "id": "other-dependencies",
          "name": "Dependabot for the other dependencies, the wrapper or the workflows' actions too",
          "verdict": "declined",
          "why": "Every other version of this build moves by hand. Moving the actions' pins is left to a later change of the file.",
          "source": "plan.md §4, §6.5; consequences.md §7",
          "link": "plan.md#4-non-goals"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A new Dependabot file moves the version of the imported catalog and nothing else.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "f50b56e1c56c"
            }
          },
          {
            "text": "It looks once a week, since a few days' delay costs nothing.",
            "ref": "plan.md#65-githubdependabotyml-new",
            "excerpt": {
              "ref": "plan.md#65-githubdependabotyml-new",
              "heading": "6.5 `.github/dependabot.yml`, new",
              "paragraph": "The interval is weekly because the framework releases at most a few times a month, and a few days' delay costs nothing. `allow` keeps the update to the one name, although Dependabot reads every catalog and script of the build. Dependabot's security updates are switched off for this repository, so nothing but this update opens a pull request. The prefix gives the commit the type its change has.",
              "hash": "5707e6a83369"
            }
          },
          {
            "text": "Its commits take the type `build`.",
            "ref": "plan.md#65-githubdependabotyml-new",
            "excerpt": {
              "ref": "plan.md#65-githubdependabotyml-new",
              "heading": "6.5 `.github/dependabot.yml`, new",
              "paragraph": "The interval is weekly because the framework releases at most a few times a month, and a few days' delay costs nothing. `allow` keeps the update to the one name, although Dependabot reads every catalog and script of the build. Dependabot's security updates are switched off for this repository, so nothing but this update opens a pull request. The prefix gives the commit the type its change has.",
              "hash": "5707e6a83369"
            }
          }
        ]
      }
    },
    {
      "id": "gating-tests",
      "group": "Tests",
      "name": "The gating tests that read the scripts",
      "system": "repository-build",
      "where": "build-logic, test-harness and acceptance-tests, gating sets",
      "gap": {
        "kind": "debt",
        "summary": "The gating tests hold the build scripts to today's text. Three classes look for the three conventions or for `testSets { declare(...) }`, so they fail on the new scripts. None says which release the settings name, what the root script loads or what Dependabot may move.",
        "evidence": [
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt:32-42`: the three conventions, in order",
          "`test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt:22`, and its counterpart in `acceptance-tests`: the declared sets",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:163-170`: of the settings' catalogs, `buildLibs` alone"
        ],
        "source": "plan.md §2.1, §9.1",
        "link": "plan.md#91-the-tests"
      },
      "options": [
        {
          "id": "same-rules-new-text",
          "name": "The same rules on the new text, and new tests for the release",
          "verdict": "accepted",
          "summary": "No check is lost. New tests hold the settings to one exact release, `build-logic` to nothing of a release, the root's `plugins` block line by line, the Dependabot file whole, and the harness's script to its two plugins.",
          "source": "plan.md §9.1",
          "link": "plan.md#91-the-tests"
        },
        {
          "id": "nested-build-on-the-release",
          "name": "A nested build that applies the released plugin from Maven Central",
          "verdict": "declined",
          "why": "It would test the release, not this source. The two modules' own sets already run on the release.",
          "source": "plan.md §9.1",
          "link": "plan.md#91-the-tests"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The changed tests hold the new scripts to what they held the old ones to, so no check is lost.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost: the changed tests hold the new scripts to what they held the old ones to.",
              "hash": "2459acd3b0ee"
            }
          },
          {
            "text": "Four new tests in `build-logic` hold the settings to the catalog of one exact release, `build-logic` to nothing of a release, the root's `plugins` block line by line, and the Dependabot file whole.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost: the changed tests hold the new scripts to what they held the old ones to.",
              "hash": "2459acd3b0ee"
            }
          },
          {
            "text": "A new test in each of the two modules holds that a named set fails without a test, and that `test` runs the named sets that start no nested build.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost: the changed tests hold the new scripts to what they held the old ones to.",
              "hash": "2459acd3b0ee"
            }
          },
          {
            "text": "A new test in `test-harness` holds its script to the release's plugin, then the nested-build convention, and nothing that publishes.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost: the changed tests hold the new scripts to what they held the old ones to.",
              "hash": "2459acd3b0ee"
            }
          },
          {
            "text": "No other set gets a test, since the change is build scripts and the two modules' own sets run on the release.",
            "ref": "plan.md#91-the-tests",
            "excerpt": {
              "ref": "plan.md#91-the-tests",
              "heading": "9.1 The tests",
              "paragraph": "No check is lost: the changed tests hold the new scripts to what they held the old ones to.",
              "hash": "2459acd3b0ee"
            }
          }
        ]
      }
    },
    {
      "id": "contributors-guide",
      "group": "Documents",
      "name": "The contributors' guide and the changelog",
      "system": "repository-build",
      "where": "CONTRIBUTING.md, CHANGELOG.md",
      "gap": {
        "kind": "debt",
        "summary": "The contributors' guide says or implies that `build-logic` builds the two modules. Nothing says how this repository moves to a new release of the framework.",
        "evidence": [
          "`CONTRIBUTING.md:141`: `buildframework.kotlin-jvm` is for an unpublished Kotlin/JVM module",
          "`CONTRIBUTING.md:270-273`: `acceptance-tests` applies the three conventions",
          "`CHANGELOG.md:9-14`: the unreleased section says nothing of who builds the two modules"
        ],
        "source": "plan.md §2.1, §8.1",
        "link": "plan.md#81-what-moves"
      },
      "options": [
        {
          "id": "guide-section",
          "name": "A section on the modules the latest release builds",
          "verdict": "accepted",
          "summary": "It says where the release is named, how its version moves, how each tool loads and what the two scripts switch off. The places that said otherwise are corrected, and the changelog takes an entry.",
          "source": "plan.md §6.10",
          "link": "plan.md#610-contributingmd-and-changelogmd"
        },
        {
          "id": "readme-edited",
          "name": "The README edited too",
          "verdict": "declined",
          "why": "It describes the framework for a library and says nothing of who builds these two modules.",
          "source": "plan.md §6.11",
          "link": "plan.md#611-what-does-not-change"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CONTRIBUTING.md` gains a section on the modules the latest release builds, and the places that said otherwise are corrected.",
            "ref": "plan.md#81-what-moves",
            "excerpt": {
              "ref": "plan.md#81-what-moves",
              "heading": "8.1 What moves",
              "paragraph": "The older documents get the marks of 8.3. No API reference changes (level 2), and the README stays.",
              "hash": "9ef3ed7e9670"
            }
          },
          {
            "text": "`CHANGELOG.md` takes an entry under a `Changed` group.",
            "ref": "plan.md#610-contributingmd-and-changelogmd",
            "excerpt": {
              "ref": "plan.md#610-contributingmd-and-changelogmd",
              "heading": "6.10 `CONTRIBUTING.md` and `CHANGELOG.md`",
              "paragraph": "`CONTRIBUTING.md`:",
              "hash": "b87df198ad4f"
            }
          },
          {
            "text": "The README stays as it is.",
            "ref": "plan.md#611-what-does-not-change",
            "excerpt": {
              "ref": "plan.md#611-what-does-not-change",
              "heading": "6.11 What does not change",
              "paragraph": "Both catalog files, `gradle.properties` and the wrapper. · Every file under `build-logic/src/main`, and `build-logic`'s settings. · The four framework modules, `markers-core` and `markers-core-commoncheck`. · Every workflow and the mirror's init script. · The README, which describes the framework for a library and says nothing of who builds these two modules. · The project site.",
              "hash": "142385ab4900"
            }
          }
        ]
      }
    },
    {
      "id": "older-documents",
      "group": "Documents",
      "name": "The marks on the older documents",
      "system": "repository-build",
      "where": "ten documents of the framework's design and the roadmap",
      "gap": {
        "kind": "debt",
        "summary": "Older documents hold open points that the release of 2026-12-24 has settled, such as whether Maven Central accepts the plugin markers and the catalog. Others put the release's version in the second catalog file, where it will not stand.",
        "evidence": [
          "`docs/plans/1-jvm-build-framework/architecture.md:207`: that Maven Central accepts the plugin markers and the catalog is still an assumption",
          "`docs/plans/1-jvm-build-framework/architecture.md:254-257`: the release pinned in the second catalog file",
          "Maven Central serves nine version folders at `1.0.0` with the 32 files the first release planned, each signed, read on 2026-12-26"
        ],
        "source": "plan.md §8.2, §8.3",
        "link": "plan.md#82-what-maven-central-serves-for-100"
      },
      "options": [
        {
          "id": "dated-marks",
          "name": "A dated mark at each place, and no other edit",
          "verdict": "accepted",
          "summary": "Each mark says what the release settled or where the version stands, with a link to the evidence. They are written once the change is built.",
          "source": "plan.md §8.3",
          "link": "plan.md#83-marks-on-the-older-documents"
        },
        {
          "id": "unit-plans-marked",
          "name": "The landed units' plans marked too",
          "verdict": "declined",
          "why": "Their `consequences.md` holds the row.",
          "source": "plan.md §8.3",
          "link": "plan.md#83-marks-on-the-older-documents"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each place the plan lists gets its mark and no other edit, once the change is built.",
            "ref": "plan.md#83-marks-on-the-older-documents",
            "excerpt": {
              "ref": "plan.md#83-marks-on-the-older-documents",
              "heading": "8.3 Marks on the older documents",
              "paragraph": "Each place below gets its mark and no other edit, once the change is built. `<date>` is the day the mark is written. A callout stands under the text it corrects, with that text's indentation, after a blank line under a paragraph and directly under a bullet. A row takes its text at the end of its last cell, after a full stop, which is added where the cell has none. Landed unit plans get no mark: their `consequences.md` holds the row.",
              "hash": "cd68a925a723"
            }
          },
          {
            "text": "The marks on what the release settled rest on what Maven Central serves for `1.0.0`, read on 2026-12-26 (UTC).",
            "ref": "plan.md#82-what-maven-central-serves-for-100",
            "excerpt": {
              "ref": "plan.md#82-what-maven-central-serves-for-100",
              "heading": "8.2 What Maven Central serves for `1.0.0`",
              "paragraph": "The evidence for the marks, read on 2026-12-26 (UTC) from `https://repo1.maven.org/maven2/io/github/spartanlaboratories/`:",
              "hash": "c794dd9b282c"
            }
          },
          {
            "text": "The landed units' plans get no mark, since their `consequences.md` holds the row.",
            "ref": "plan.md#83-marks-on-the-older-documents",
            "excerpt": {
              "ref": "plan.md#83-marks-on-the-older-documents",
              "heading": "8.3 Marks on the older documents",
              "paragraph": "Each place below gets its mark and no other edit, once the change is built. `<date>` is the day the mark is written. A callout stands under the text it corrects, with that text's indentation, after a blank line under a paragraph and directly under a bullet. A row takes its text at the end of its last cell, after a full stop, which is added where the cell has none. Landed unit plans get no mark: their `consequences.md` holds the row.",
              "hash": "cd68a925a723"
            }
          }
        ]
      }
    },
    {
      "id": "workflows",
      "group": "Left for later",
      "name": "The workflows",
      "system": "continuous-integration",
      "where": ".github/workflows",
      "gap": {
        "kind": "risk",
        "summary": "With a release named in the settings, no build of this repository starts without it. Each workflow would have to resolve the catalog and the plugin: CI behind its mirror of Maven Central, the release rehearsal and the Pages workflow from Maven Central itself.",
        "evidence": [
          "`.github/workflows/ci.yml:47-48`: the script that puts the mirror first, then the build",
          "`.github/workflows/pages.yml:42`: the site's build, with no mirror before it",
          "`.github/workflows/release.yml:24-27`: a pull request rehearses a release only when it changes the workflow or `gradle.properties`"
        ],
        "source": "plan.md §5.6",
        "link": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow"
      },
      "options": [
        {
          "id": "no-edit",
          "name": "Every workflow stays as it is",
          "verdict": "accepted",
          "summary": "CI's script already orders the settings' repositories, which the catalog import resolves from: a build with an empty Gradle home asked the mirror for all of it. The other two take the release from Maven Central, as they take every other plugin.",
          "source": "plan.md §5.6",
          "link": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow"
        },
        {
          "id": "pages-mirror",
          "name": "A mirror for the Pages workflow in this change",
          "verdict": "declined",
          "why": "#74 holds it. The workflow resolves the release from Maven Central as it resolves the build's other plugins.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "CI's workflow needs no edit: its init script puts the mirror first in the repositories the catalog import resolves from.",
            "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
              "heading": "5.6 CI, the release workflow and the Pages workflow",
              "paragraph": "CI (`ci.yml`) needs no edit. Its init script puts the mirror before Maven Central in the settings' plugin and dependency repositories, and the catalog import resolves from the second. A build with an empty Gradle home and that script asked the mirror for the catalog, the plugin's marker and both plugin modules, and Maven Central for none of them. · The release workflow (`release.yml`) runs on a pull request only when it changes `gradle.properties` or `release.yml` itself, and by hand. This change touches neither, and Dependabot's touches `settings.gradle.kts` alone. A pull request that moves …",
              "hash": "6ae9b9fa3773"
            }
          },
          {
            "text": "The release workflow stays as it is: the organization's workflow it calls takes the release from Maven Central, as it takes this build's other plugins.",
            "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
            "excerpt": {
              "ref": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow",
              "heading": "5.6 CI, the release workflow and the Pages workflow",
              "paragraph": "CI (`ci.yml`) needs no edit. Its init script puts the mirror before Maven Central in the settings' plugin and dependency repositories, and the catalog import resolves from the second. A build with an empty Gradle home and that script asked the mirror for the catalog, the plugin's marker and both plugin modules, and Maven Central for none of them. · The release workflow (`release.yml`) runs on a pull request only when it changes `gradle.properties` or `release.yml` itself, and by hand. This change touches neither, and Dependabot's touches `settings.gradle.kts` alone. A pull request that moves …",
              "hash": "6ae9b9fa3773"
            }
          },
          {
            "text": "A mirror for the Pages workflow is left to #74.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Changing the sources of the two modules so that they meet explicit API mode, the API dump or detekt: the unit `test-modules-conventions` of the roadmap (section 10.3). · The release building any other module: the roadmap's units `self-publication` (5b, [#79][i79]) and `markers-on-a-release` (13a, [#80][i80]). · `build-logic` taking anything from a release, or a helper in it for the test-set lines of the two scripts (5.5). · A mirror for the Pages workflow ([#74][i74]), which resolves the release from Maven Central as it resolves the build's other plugins. · Dependabot for any other …",
              "hash": "15b1dc66d53a"
            }
          }
        ]
      }
    },
    {
      "id": "module-conventions",
      "group": "Left for later",
      "name": "The conventions the two modules do not meet",
      "system": "test-harness",
      "where": "the sources of both modules",
      "gap": {
        "kind": "debt",
        "summary": "The sources of the two modules do not meet every convention of the plugin that is to build them. The harness lacks 20 visibilities and an API dump, and detekt reports findings in both modules, almost all on line length and raw strings.",
        "evidence": [
          "`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ModuleMetadata.kt:80-85`, and places in `PomFile.kt` and `ResolutionReport.kt` beside it: declarations with no visibility",
          "detekt on `1.0.0`: 344 findings in `test-harness`, 57 in `acceptance-tests`"
        ],
        "source": "plan.md §2.3",
        "link": "plan.md#23-what-the-two-modules-meet-of-it"
      },
      "options": [
        {
          "id": "follow-up-unit",
          "name": "A follow-up of its own",
          "verdict": "accepted",
          "summary": "The roadmap's unit `test-modules-conventions` meets them and then takes out the lines that switch the conventions off. It is due once this change has shown what the modules meet, and has no issue yet.",
          "source": "plan.md §4, §13",
          "link": "plan.md#follow-ups"
        },
        {
          "id": "sources-changed-here",
          "name": "The sources changed in this change",
          "verdict": "declined",
          "why": "This change edits no source file of either module: each switches off, in its own script, what its sources do not meet as they are.",
          "source": "plan.md §1",
          "link": "plan.md#1-requirements"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The sources of the two modules are not changed to meet explicit API mode, the API dump or detekt: that is the roadmap's unit `test-modules-conventions`.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Changing the sources of the two modules so that they meet explicit API mode, the API dump or detekt: the unit `test-modules-conventions` of the roadmap (section 10.3). · The release building any other module: the roadmap's units `self-publication` (5b, [#79][i79]) and `markers-on-a-release` (13a, [#80][i80]). · `build-logic` taking anything from a release, or a helper in it for the test-set lines of the two scripts (5.5). · A mirror for the Pages workflow ([#74][i74]), which resolves the release from Maven Central as it resolves the build's other plugins. · Dependabot for any other …",
              "hash": "15b1dc66d53a"
            }
          },
          {
            "text": "Each module switches off, in its own script, what its sources do not meet as they are.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "f50b56e1c56c"
            }
          }
        ]
      }
    },
    {
      "id": "other-modules",
      "group": "Left for later",
      "name": "The other modules on a release",
      "system": "repository-build",
      "where": "the published modules and build-logic",
      "gap": {
        "kind": "missing",
        "summary": "`build-logic` builds and publishes the framework's own four modules and `markers-core`. No release can take over their publication yet, and none configures a multiplatform module, which `markers-core` is.",
        "evidence": [
          "`build-base/build.gradle.kts:12-15`, `build-catalog/build.gradle.kts:18-20`: the conventions, the publication's among them",
          "`markers-core/build.gradle.kts:13-16`: the markers' own conventions"
        ],
        "source": "plan.md §4; consequences.md §3",
        "link": "consequences.md#3-adoption"
      },
      "options": [
        {
          "id": "later-units",
          "name": "#79 and #80, each once a release can build its modules",
          "verdict": "accepted",
          "summary": "#79 takes the framework's four modules and #80 the markers. The two test modules go first: they publish nothing, and `1.0.0` gives them what `build-logic` gave.",
          "source": "plan.md §4; consequences.md §3",
          "link": "plan.md#4-non-goals"
        },
        {
          "id": "plugin-modules-now",
          "name": "The plugin modules and the catalog's tests on `1.0.0` now",
          "verdict": "declined",
          "why": "Their scripts change once, together with their publication, which no release can take yet.",
          "source": "consequences.md §3",
          "link": "consequences.md#3-adoption"
        },
        {
          "id": "build-logic-on-a-release",
          "name": "`build-logic` on a release too",
          "verdict": "declined",
          "why": "It has to build whatever a release does.",
          "source": "consequences.md §3",
          "link": "consequences.md#3-adoption"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The release builds no other module here: that is the work of the roadmap's units `self-publication` (#79) and `markers-on-a-release` (#80).",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Changing the sources of the two modules so that they meet explicit API mode, the API dump or detekt: the unit `test-modules-conventions` of the roadmap (section 10.3). · The release building any other module: the roadmap's units `self-publication` (5b, [#79][i79]) and `markers-on-a-release` (13a, [#80][i80]). · `build-logic` taking anything from a release, or a helper in it for the test-set lines of the two scripts (5.5). · A mirror for the Pages workflow ([#74][i74]), which resolves the release from Maven Central as it resolves the build's other plugins. · Dependabot for any other …",
              "hash": "15b1dc66d53a"
            }
          },
          {
            "text": "`build-logic` builds every other module.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its JVM library plugin. `build-logic` builds every other module. · The release is named once, at one exact version, by the import of the released catalog in the settings. The root script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells a library to. · `build-logic` takes nothing from a release and always builds without one. · Each of the two modules switches off, in its own script, what its sources do not meet as they …",
              "hash": "f50b56e1c56c"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "No library's build sees this change: no published file changes and no version moves. This repository's own builds need the framework's latest release from now on, and fail at their start without it. A change to the framework reaches `test-harness` and `acceptance-tests` only with the release that holds it, and each later release is taken up here by a change of its own.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "a `build` change: neither version line moves and no release follows"
    },
    "none": null,
    "downstream": [
      {
        "who": "Libraries that use the framework",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "The five published modules give the same files before and after the change, and the API reference the same pages.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Every build of this repository",
        "kind": "system",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "It needs the release. The first build on a machine downloads the catalog, the plugin's marker and two plugin modules from Maven Central. `build-logic` built by itself needs none of them.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "Every module that has detekt or the validator",
        "kind": "system",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "It takes the tool from the root script, at the newer of this build's version and the release's. The two are the same today. A version set below the release's has no effect, and nothing says so.",
        "link": "consequences.md#8-known-gaps"
      },
      {
        "who": "`test-harness`",
        "kind": "system",
        "system": "test-harness",
        "effect": "behaviour",
        "summary": "The release builds it. Its tests stay under the same tasks, and a named set still fails when it selects no test. It has a task for each of the seven sets, and one it does not name passes without a test.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`acceptance-tests`",
        "kind": "system",
        "system": "acceptance-tests",
        "effect": "behaviour",
        "summary": "The release builds the module, while its tests still take the framework from the source beside it. `check` also checks its API dump, which is empty.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The CI, release and Pages workflows",
        "kind": "system",
        "system": "continuous-integration",
        "effect": "behaviour",
        "summary": "They resolve the release as well, CI through its mirror of Maven Central and the other two from Maven Central. No workflow file changes.",
        "link": "plan.md#56-ci-the-release-workflow-and-the-pages-workflow"
      }
    ],
    "adaptation": [
      {
        "who": "Libraries that use the framework",
        "need": "none",
        "system": null,
        "summary": "Nothing to adopt: no plugin, artifact, setting or version changes.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Whoever takes up a later release of the framework here",
        "need": "required",
        "system": "repository-build",
        "summary": "The version in the settings moves in a change of its own, by Dependabot or by hand, and what the release newly reports is added by hand. A tool that a release adds to the JVM library plugin gets its line in the root script.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Whoever moves the Gradle wrapper",
        "need": "required",
        "system": "repository-build",
        "summary": "The wrapper moves only to a Gradle that the release in the settings runs on, since that release builds two modules.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Whoever adds a test set to one of the two modules, or takes one away",
        "need": "required",
        "system": "test-harness",
        "summary": "The value `testSets` in the module's script changes with the set's folder. `TestSetsGatingTest` fails until it does.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md §1 to §4, §8; plan.md §5.6",
    "link": "consequences.md"
  },
  "tests": {
    "updated": "2026-12-26T04:01:27Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.gating.harness.HarnessModuleGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/HarnessModuleGatingTest.kt",
        "tests": 3,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "test-harness-script",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.build.acceptance.LoggingProviderGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/LoggingProviderGatingTest.kt",
        "tests": 2,
        "rows": [
          "acceptance-tests-script",
          "gating-tests"
        ],
        "stage": "Quality Review 1 fixes"
      }
    ],
    "amended": [
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 26,
        "stage": "release",
        "result": {
          "state": "passed",
          "passed": 25,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "release-name",
          "carried-tools",
          "dependabot",
          "gating-tests"
        ]
      },
      {
        "class": "ConventionsApplyGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ConventionsApplyGatingTest.kt",
        "tests": 5,
        "stage": "release",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.harness.TestSetsGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt",
        "tests": 2,
        "stage": "harness",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "test-sets",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.build.acceptance.TestSetsGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/TestSetsGatingTest.kt",
        "tests": 2,
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "test-sets",
          "gating-tests"
        ]
      },
      {
        "class": "com.spartanlabs.testing.gating.build.acceptance.AcceptanceModuleGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
        "tests": 7,
        "stage": "acceptance",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        },
        "rows": [
          "acceptance-tests-script",
          "gating-tests"
        ]
      }
    ],
    "relevant": [
      {
        "class": "com.spartanlabs.testing.component.buildlogic.CommonCheckConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.GenerateBuildVersionsComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.KotlinJvmConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.MarkersLineConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.MultiplatformLibraryConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.MultiplatformPublicationComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.NestedBuildTestsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.PluginModuleConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.PublicationConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 28,
        "result": {
          "state": "passed",
          "passed": 28,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.TestEnvironmentComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.TestSetsConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.TestSetsMultiplatformConventionComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.VerifySharedSourcesComponentTest",
        "module": "build-logic",
        "testSet": "component",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.CatalogNotationsDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.ProjectSitePagesDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.SigningDecisionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.TestSetDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.TestSetSelectionDeterministicTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.BrandingGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.CatalogsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ConventionIdsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.PagesWorkflowGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ProjectSiteGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.ReleaseDocumentsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.TestEnvironmentGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.buildlogic.WorkflowsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "tests": 16,
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.FileRepositoryComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.JarClassesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 17,
        "result": {
          "state": "passed",
          "passed": 17,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ModuleMetadataComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 23,
        "result": {
          "state": "passed",
          "passed": 23,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.NestedBuildComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.PomFileComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ProjectWorkspaceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 22,
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.PublishedFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.RepositoryFilesComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ResolutionReportComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 10,
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.TestReportsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.build.ThrowawayPgpKeyComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.buildlogic.BuildLogicSourceComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.harness.HarnessLogsComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.harness.LogbackProviderSessionListenerComponentTest",
        "module": "test-harness",
        "testSet": "component",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.BuildOutputDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.CatalogTomlDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 22,
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.FileRepositoryDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.KotlinSnippetDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.KotlinTextDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.ModuleMetadataDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.NestedBuildDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.PluginSourceDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.PomFileDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.PublishedFilesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.ResolutionReportDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.SampleProjectDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 45,
        "result": {
          "state": "passed",
          "passed": 45,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.build.ThrowawayPgpKeyDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.buildlogic.ConventionSamplesDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.build.BuildSupportGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.gating.harness.LogbackProviderSessionListenerGatingTest",
        "module": "test-harness",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.build.NestedBuildSmokeIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 19,
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.CommonCheckConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.KotlinModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.MultiModulePublicationSigningIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.MultiplatformLibraryConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.buildlogic.PluginModuleConventionsIntegrationTest",
        "module": "test-harness",
        "testSet": "integration",
        "tests": 11,
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.NestedBuildNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.PluginSourceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.PomFileNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.ProjectWorkspaceNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.ResolutionReportNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.SampleProjectNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.TestReportsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.ThrowawayPgpKeyNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.buildlogic.ConfigurationCacheNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.buildlogic.IsolatedProjectsNonFunctionalTest",
        "module": "test-harness",
        "testSet": "nonfunctional",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.BasePluginEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.FrameworkVersionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.JvmLibraryConventionEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.LibraryConventionEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.LibraryConventionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.LibraryReleaseEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.MarkerArtifactsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.PluginModuleFilesEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 14,
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.PublishedCatalogEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.ReadmeSnippetsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.build.acceptance.RootScriptsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "tests": 13,
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.build.acceptance.ConfigurationCacheAndIsolatedProjectsNonFunctionalTest",
        "module": "acceptance-tests",
        "testSet": "nonfunctional",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-26T03:36:47Z"
        }
      }
    ]
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "`test-modules-conventions`: the conventions the two modules switch off",
      "note": "The harness's 20 visibilities and its API dump, and detekt's findings in both modules. The lines that switch the conventions off then go. It has no issue yet; the roadmap makes it due with this change (consequences.md §7)."
    },
    {
      "name": "The move to the next release of the framework",
      "note": "The version in the settings moves with the first release after this change, by Dependabot or by hand. That move shows whether Dependabot can make the change and whether a later release runs on this build (consequences.md §7, §9)."
    },
    {
      "name": "A look at what Dependabot monitors, right after the merge",
      "note": "The repository's dependency graph lists the files Dependabot reads. The settings script among them shows that the file works before a release needs it (consequences.md §7)."
    },
    {
      "issue": 79,
      "title": "The framework's own modules built and published by its latest release",
      "note": "It also weighs one definition for the two test-set statements that both scripts repeat, as it gives four more modules the same need (consequences.md §7)."
    },
    {
      "name": "The workflows' action pins moved by the same Dependabot file",
      "note": "A later change to that file. It has no issue: no move of a library needs it (consequences.md §7)."
    },
    {
      "issue": 74,
      "title": "The Pages workflow still resolves from Maven Central alone, so Central's HTTP 429 can fail a site deploy",
      "note": "The Pages workflow asks Maven Central for four more small artifacts with this change (consequences.md §5, §7)."
    }
  ],
  "documents": [
    {
      "label": "The roadmap's section on this repository's own build",
      "path": "../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build",
      "note": "the design this change follows: what each release can take over, and what names it"
    },
    {
      "label": "The roadmap's findings on this build",
      "path": "../65-roadmap-after-1-0-0/research/own-build-on-a-release.md",
      "note": "what was tried on `1.0.0`, and what can name the release"
    },
    {
      "label": "The framework's design",
      "path": "../1-jvm-build-framework/architecture.md#4-non-goals",
      "note": "follow-up F10, which this issue carries out"
    }
  ],
  "notes": {},
  "issueBoards": {
    "1": "../1-jvm-build-framework/dashboard.html",
    "65": "../65-roadmap-after-1-0-0/dashboard.html"
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "test-harness": "../../dashboards/test-harness/index.html",
      "acceptance-tests": "../../dashboards/acceptance-tests/index.html",
      "repository-build": "../../dashboards/repository-build/index.html",
      "continuous-integration": "../../dashboards/continuous-integration/index.html"
    }
  }
}
);
