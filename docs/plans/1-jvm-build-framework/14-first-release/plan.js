/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
  "issue": 14,
  "slug": "14-first-release",
  "folder": "docs/plans/1-jvm-build-framework/14-first-release",
  "kind": "issue",
  "title": "The first release",
  "issueTitle": "The first release",
  "function": "Makes the framework usable by a library: both version lines, the framework's and the markers', move to `1.0.0`, and the README says how a library applies the framework, with a test that compiles each of its script snippets. Each line's CHANGELOG gets its first release section, the site stops saying that nothing is published, and the settings surface freezes as Stable Core. The release itself follows the landing, as one invocation that publishes the five modules to Maven Central.",
  "status": "building",
  "sized": "2026-12-23T21:46:19Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-14-first-release",
  "baseline": {
    "ref": "main",
    "sha": "c52685fd29fd5b9b512c3f2d9253ab9e242e9b18",
    "date": "2026-12-23"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "repository-build",
      "name": "Repository build",
      "slot": 1,
      "top": "Repository build",
      "status": "built",
      "board": "docs/dashboards/repository-build/index.html"
    },
    {
      "slug": "acceptance-tests",
      "name": "Acceptance tests",
      "slot": 9,
      "top": "Acceptance tests",
      "status": "built",
      "board": "docs/dashboards/acceptance-tests/index.html"
    },
    {
      "slug": "markers",
      "name": "Markers",
      "slot": 7,
      "top": "Markers",
      "status": "built",
      "board": "docs/dashboards/markers/index.html"
    },
    {
      "slug": "publishing-plugin",
      "name": "Publishing plugin",
      "slot": 5,
      "top": "Publishing plugin",
      "status": "built",
      "board": "docs/dashboards/publishing-plugin/index.html"
    },
    {
      "slug": "project-site",
      "name": "Project site",
      "slot": 11,
      "top": "Project site",
      "status": "built",
      "board": "docs/dashboards/project-site/index.html"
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
    "step": "document",
    "since": "2026-12-24T02:59:19Z",
    "updated": "2026-12-24T04:58:28Z",
    "detail": "Document: 7 of 7 stages done; every stage done.",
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
    "plan": null,
    "stages": [
      {
        "id": "rename",
        "name": "The renamed setting",
        "state": "done",
        "rows": [
          "settings-surface"
        ],
        "brief": "The setting that says what the source links lead to carries the name it keeps.",
        "kind": "work",
        "steps": [
          {
            "id": "rename-setting",
            "name": "Rename the setting and what reads it",
            "state": "done",
            "finished": "2026-12-24T00:14:38Z"
          },
          {
            "id": "rename-dump",
            "name": "Write the API dump",
            "state": "done",
            "finished": "2026-12-24T00:14:48Z"
          }
        ],
        "started": "2026-12-24T00:11:09Z",
        "finished": "2026-12-24T00:15:23Z",
        "report": "`repository.defaultBranch` is `repository.sourceRef`, with its convention's constant, the function that builds the link, three tests, the README's row and the API dump, which `apiDump` wrote with one changed line. `:build-publishing:check` passes."
      },
      {
        "id": "harness",
        "name": "The harness's reader and init script",
        "state": "done",
        "rows": [
          "snippet-test"
        ],
        "brief": "The test harness reads a document's Kotlin blocks and puts file repositories in front of a build's own.",
        "kind": "work",
        "steps": [
          {
            "id": "harness-snippets",
            "name": "Read a document's Kotlin blocks",
            "state": "done",
            "finished": "2026-12-24T00:15:35Z"
          },
          {
            "id": "harness-init",
            "name": "Make a plugin source's init script",
            "state": "done",
            "finished": "2026-12-24T00:15:51Z"
          }
        ],
        "started": "2026-12-24T00:15:23Z",
        "finished": "2026-12-24T00:15:51Z",
        "report": "`KotlinSnippet` reads the Kotlin blocks of a Markdown document and the scripts of a block that names its files, and `PluginSource.Published.initScript` puts the file repositories in front of a build's own. `:test-harness:check` passes, with 13 tests of the reader and 15 of the plugin source."
      },
      {
        "id": "readme",
        "name": "The README's account",
        "state": "done",
        "rows": [
          "readme-account",
          "settings-surface"
        ],
        "brief": "The README says how a library applies the framework.",
        "kind": "work",
        "steps": [
          {
            "id": "readme-section",
            "name": "Write the new section",
            "state": "done",
            "finished": "2026-12-24T00:16:10Z"
          },
          {
            "id": "readme-reference",
            "name": "Correct the reference sections and the status",
            "state": "done",
            "finished": "2026-12-24T00:16:10Z"
          }
        ],
        "started": "2026-12-24T00:15:51Z",
        "finished": "2026-12-24T00:16:10Z",
        "report": "The README has the section \"Applying the framework\" with its six topics, its status names the first release's version and the releases page, and the reference sections link to the account. It holds fourteen Kotlin blocks: four that name files and ten pieces."
      },
      {
        "id": "changelogs",
        "name": "The first released sections",
        "state": "done",
        "rows": [
          "changelogs"
        ],
        "brief": "Both changelogs have their section for the first release.",
        "kind": "work",
        "steps": [
          {
            "id": "changelogs-root",
            "name": "Write the framework's section",
            "state": "done",
            "finished": "2026-12-24T00:16:24Z"
          },
          {
            "id": "changelogs-markers",
            "name": "Write the markers' section",
            "state": "done",
            "finished": "2026-12-24T00:16:25Z"
          }
        ],
        "started": "2026-12-24T00:16:10Z",
        "finished": "2026-12-24T00:16:25Z",
        "report": "Both changelogs have an empty `[Unreleased]` and a `[1.0.0] - 2026-12-23` section with one group, `Added`. The root one links to the markers' section, and the header links of both lead to the versioning standard's present page."
      },
      {
        "id": "versions",
        "name": "Both lines at 1.0.0",
        "state": "done",
        "rows": [
          "version-lines",
          "central-release"
        ],
        "brief": "Both version lines are at 1.0.0, and the documents that name them are tied to them.",
        "kind": "work",
        "steps": [
          {
            "id": "versions-entries",
            "name": "Move the entries and set the wait",
            "state": "done",
            "finished": "2026-12-24T00:16:41Z"
          },
          {
            "id": "versions-tests",
            "name": "Tie the documents to the entries",
            "state": "done",
            "finished": "2026-12-24T00:17:28Z"
          }
        ],
        "started": "2026-12-24T00:16:25Z",
        "finished": "2026-12-24T00:17:28Z",
        "report": "Both version lines are `1.0.0` and a release waits an hour for Maven Central's validation. `ReleaseDocumentsGatingTest` ties the README's coordinates and both changelogs to the entries. `./gradlew build` passes at `1.0.0`."
      },
      {
        "id": "snippet-test",
        "name": "The test of the README's snippets",
        "state": "done",
        "rows": [
          "snippet-test"
        ],
        "brief": "Every Kotlin snippet of the README is built by a test.",
        "kind": "work",
        "steps": [
          {
            "id": "snippet-library",
            "name": "Read the README as a library",
            "state": "done",
            "finished": "2026-12-24T00:17:45Z"
          },
          {
            "id": "snippet-builds",
            "name": "Build what it shows",
            "state": "done",
            "finished": "2026-12-24T00:19:11Z"
          },
          {
            "id": "snippet-fault",
            "name": "See it fail on a wrong version",
            "state": "done",
            "finished": "2026-12-24T00:19:39Z"
          }
        ],
        "started": "2026-12-24T00:17:28Z",
        "finished": "2026-12-24T00:20:31Z",
        "report": "`ReadmeSnippetsEndToEndTest` builds every Kotlin block of the README and passes, 5 tests over four nested builds. With the README's catalog at `1.0.1` it failed with `Could not find io.github.spartanlaboratories:build-catalog:1.0.1`, and `ReleaseDocumentsGatingTest` failed too; the fault is undone and both pass again."
      },
      {
        "id": "prose",
        "name": "The site and the contributors' guide",
        "state": "done",
        "rows": [
          "site-status",
          "version-lines",
          "central-release"
        ],
        "brief": "The site and the contributors' guide read true before and after the release.",
        "kind": "work",
        "steps": [
          {
            "id": "prose-site",
            "name": "Replace the page's status",
            "state": "done",
            "finished": "2026-12-24T00:20:46Z"
          },
          {
            "id": "prose-contributing",
            "name": "Write the versioning and release rules",
            "state": "done",
            "finished": "2026-12-24T00:20:46Z"
          }
        ],
        "started": "2026-12-24T00:20:31Z",
        "finished": "2026-12-24T00:21:02Z",
        "report": "The page carries no release status and links to the releases page and the README's account, with the links of its lede underlined. `CONTRIBUTING.md` has the rules on what moves a version and how a release is made. `:build-logic:check`, with the site's link tests, passes."
      },
      {
        "id": "verification",
        "name": "The verification at 1.0.0",
        "state": "done",
        "rows": [
          "version-lines",
          "changelogs",
          "site-status",
          "central-release"
        ],
        "brief": "The whole repository passes at 1.0.0, and the files of a release come out complete and signed.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-build",
            "name": "./gradlew build",
            "state": "done",
            "finished": "2026-12-24T00:21:24Z"
          },
          {
            "id": "verify-docs",
            "name": "The API reference",
            "state": "done",
            "finished": "2026-12-24T00:21:50Z"
          },
          {
            "id": "verify-integration",
            "name": "integrationTest",
            "state": "done",
            "finished": "2026-12-24T00:34:19Z"
          },
          {
            "id": "verify-e2e",
            "name": "e2eTest",
            "state": "done",
            "finished": "2026-12-24T00:39:37Z"
          },
          {
            "id": "verify-nonfunctional",
            "name": "nonfunctionalTest",
            "state": "done",
            "finished": "2026-12-24T00:44:41Z"
          },
          {
            "id": "verify-rehearsal",
            "name": "The signed rehearsal",
            "state": "done",
            "finished": "2026-12-24T00:45:01Z"
          },
          {
            "id": "verify-headings",
            "name": "The changelogs' headings and link",
            "state": "done",
            "finished": "2026-12-24T00:22:10Z"
          },
          {
            "id": "verify-page",
            "name": "The lede in both themes",
            "state": "done",
            "finished": "2026-12-24T00:22:10Z"
          }
        ],
        "started": "2026-12-24T00:21:02Z",
        "finished": "2026-12-24T00:45:01Z",
        "report": "Every run passes at `1.0.0`, with no crash and no HTTP 429: `build` (917 tests), the API reference with no warning, `integrationTest` (156 passed, 4 that run on Linux alone skipped), `e2eTest` (73) and `nonfunctionalTest` (48). The signed rehearsal ended with `The files are complete and signed, and none names a snapshot.` The changelogs' headings and link agree, and the lede's links are underlined in both themes.",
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
          "finished": "2026-12-24T02:47:03Z",
          "report": "The seven small points are corrected. All sets pass at 1.0.0, 1206 tests with 4 skipped that run on Linux alone, and the signed rehearsal passed on the final files."
        }
      ]
    },
    "open": [
      {
        "text": "Whether the first release goes ahead while the organization's changelog rule for a second version line (SpartanLaboratories/.github#33) is open.",
        "raised": "sized",
        "ref": "SpartanLaboratories/.github#33",
        "shownOpen": "2026-12-23T21:46:19Z",
        "resolved": "2026-12-23T22:19:20Z"
      },
      {
        "text": "Whether the landing waits for the versioning rule for build tooling (SpartanLaboratories/.github#35).",
        "raised": "halted",
        "ref": "SpartanLaboratories/.github#35",
        "shownOpen": "2026-12-23T22:19:20Z",
        "resolved": "2026-12-23T22:23:02Z"
      }
    ],
    "event": {
      "name": "document",
      "at": "2026-12-24T04:58:28Z",
      "note": "7 of 7 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-23T21:46:19Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-23T21:46:19Z",
          "ended": "2026-12-23T22:19:20Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-23T21:46:19Z"
          },
          "detail": "Sized; the plan starts.",
          "open": [
            {
              "text": "Whether the first release goes ahead while the organization's changelog rule for a second version line (SpartanLaboratories/.github#33) is open.",
              "raised": "sized",
              "ref": "SpartanLaboratories/.github#33",
              "shownOpen": "2026-12-23T21:46:19Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-23T21:46:19Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-23T21:46:19Z"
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
              "text": "What should the setting repository.defaultBranch be called when it freezes?",
              "options": [
                "repository.sourceRef",
                "repository.ref",
                "Keep defaultBranch"
              ],
              "answer": "`repository.sourceRef`",
              "asked": "2026-12-23T22:19:20Z",
              "answered": "2026-12-23T22:23:02Z"
            },
            {
              "text": "Do the other names under review freeze as they are?",
              "options": [
                "Keep all",
                "Rename checks, releaseMetadata and umbrellaJars.modules",
                "Rename only umbrellaJars.modules to moduleDirectories"
              ],
              "answer": "Yes, all of them stay.",
              "asked": "2026-12-23T22:19:20Z",
              "answered": "2026-12-23T22:23:02Z"
            },
            {
              "text": "How much does the README's root block of a library of several modules cover?",
              "options": [
                "Only the lines the build needs",
                "Those and the API reference over the modules",
                "Everything issue #17 lists"
              ],
              "answer": "The plugins and the API reference over the modules.",
              "asked": "2026-12-23T22:19:20Z",
              "answered": "2026-12-23T22:23:02Z"
            },
            {
              "text": "What do the first 1.0.0 changelog sections hold?",
              "options": [
                "Rename the heading and correct what became untrue",
                "Also remove the Fixed groups",
                "Rewrite each section as a short account of the published artifacts"
              ],
              "answer": "They drop their Fixed groups; what a library can see moves into Added.",
              "asked": "2026-12-23T22:19:20Z",
              "answered": "2026-12-23T22:23:02Z"
            },
            {
              "text": "Does the landing wait for SpartanLaboratories/.github#35?",
              "options": [
                "Wait",
                "Do not wait"
              ],
              "answer": "No. That issue has landed since.",
              "asked": "2026-12-23T22:19:20Z",
              "answered": "2026-12-23T22:23:02Z"
            }
          ]
        },
        {
          "since": "2026-12-23T22:23:02Z",
          "ended": "2026-12-23T22:24:22Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-23T22:23:02Z"
          },
          "detail": "Resumed at the plan.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-23T21:46:19Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-23T21:46:19Z"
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
          "since": "2026-12-23T22:50:30Z",
          "ended": "2026-12-24T00:09:44Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-24T00:07:14Z"
          },
          "detail": "The consequences are recorded: nine publications that can never be changed once released, a settings surface frozen from 1.0.0, what each landed unit's open row becomes, and four known gaps, the first being what only the upload can show.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-23T21:46:19Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-23T21:46:19Z",
                "finished": "2026-12-23T23:39:56Z",
                "report": "The unit's scope, seams and stability tiers hold against the landed units and today's rules, and a trial copy with the whole change builds with its tests passing at 1.0.0."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-23T23:39:56Z",
                "finished": "2026-12-23T23:49:31Z",
                "report": "The plan is drafted: both version lines at 1.0.0, the settings surface frozen with one rename, the README's account and the test that builds it, the two changelogs, the site's status, and the release with its checks and its ends."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-23T23:49:31Z",
                "finished": "2026-12-24T00:05:12Z",
                "report": "The plan holds against the code, the design and the findings: its texts rebuild the trial copy file for file, every test set passes there at 1.0.0, and the signed rehearsal, one step of which was corrected, gives the release's 32 files.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-24T00:05:12Z",
                "finished": "2026-12-24T00:07:14Z",
                "report": "The consequences are recorded: nine publications that can never be changed once released, a settings surface frozen from 1.0.0, what each landed unit's open row becomes, and four known gaps, the first being what only the upload can show."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-24T00:07:14Z",
                "finished": "2026-12-24T00:09:44Z",
                "report": "The plan is accepted: both version lines move to 1.0.0 in the change itself, and the release follows the landing as one build over the five modules."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-23T22:24:22Z",
          "ended": "2026-12-23T22:50:30Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-23T22:35:34Z"
          },
          "detail": "The claims the findings rest on are being checked against their sources.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-23T22:24:22Z",
              "research": "2026-12-23T22:33:17Z",
              "verification": "2026-12-23T22:35:34Z",
              "complete": "2026-12-23T22:50:30Z"
            }
          },
          "questions": [
            {
              "question": "central-upload-and-its-outcomes",
              "rows": [
                "central-release"
              ],
              "findings": "research/central-upload-and-its-outcomes.md",
              "state": "complete",
              "started": "2026-12-23T22:33:17Z",
              "returned": "2026-12-23T22:32:59Z"
            }
          ]
        }
      ],
      "branch": [
        {
          "since": "2026-12-24T00:09:44Z",
          "ended": "2026-12-24T00:11:09Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-24T00:09:44Z"
          },
          "detail": "The plan is accepted: both version lines move to 1.0.0 in the change itself, and the release follows the landing as one build over the five modules.",
          "branch": "feat/issue-14-first-release"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-24T00:11:09Z",
          "ended": "2026-12-24T00:45:56Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T00:45:01Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "Every run passes at `1.0.0`, with no crash and no HTTP 429: `build` (917 tests), the API reference with no warning, `integrationTest` (156 passed, 4 that run on Linux alone skipped), `e2eTest` (73) and `nonfunctionalTest` (48). The signed rehearsal ended with `The files are complete and signed, and none names a snapshot.` The changelogs' headings and link agree, and the lede's links are underlined in both themes.",
          "stages": [
            {
              "id": "rename",
              "name": "The renamed setting",
              "state": "done",
              "rows": [
                "settings-surface"
              ],
              "brief": "The setting that says what the source links lead to carries the name it keeps.",
              "kind": "work",
              "steps": [
                {
                  "id": "rename-setting",
                  "name": "Rename the setting and what reads it",
                  "state": "done",
                  "finished": "2026-12-24T00:14:38Z"
                },
                {
                  "id": "rename-dump",
                  "name": "Write the API dump",
                  "state": "done",
                  "finished": "2026-12-24T00:14:48Z"
                }
              ],
              "started": "2026-12-24T00:11:09Z",
              "finished": "2026-12-24T00:15:23Z",
              "report": "`repository.defaultBranch` is `repository.sourceRef`, with its convention's constant, the function that builds the link, three tests, the README's row and the API dump, which `apiDump` wrote with one changed line. `:build-publishing:check` passes."
            },
            {
              "id": "harness",
              "name": "The harness's reader and init script",
              "state": "done",
              "rows": [
                "snippet-test"
              ],
              "brief": "The test harness reads a document's Kotlin blocks and puts file repositories in front of a build's own.",
              "kind": "work",
              "steps": [
                {
                  "id": "harness-snippets",
                  "name": "Read a document's Kotlin blocks",
                  "state": "done",
                  "finished": "2026-12-24T00:15:35Z"
                },
                {
                  "id": "harness-init",
                  "name": "Make a plugin source's init script",
                  "state": "done",
                  "finished": "2026-12-24T00:15:51Z"
                }
              ],
              "started": "2026-12-24T00:15:23Z",
              "finished": "2026-12-24T00:15:51Z",
              "report": "`KotlinSnippet` reads the Kotlin blocks of a Markdown document and the scripts of a block that names its files, and `PluginSource.Published.initScript` puts the file repositories in front of a build's own. `:test-harness:check` passes, with 13 tests of the reader and 15 of the plugin source."
            },
            {
              "id": "readme",
              "name": "The README's account",
              "state": "done",
              "rows": [
                "readme-account",
                "settings-surface"
              ],
              "brief": "The README says how a library applies the framework.",
              "kind": "work",
              "steps": [
                {
                  "id": "readme-section",
                  "name": "Write the new section",
                  "state": "done",
                  "finished": "2026-12-24T00:16:10Z"
                },
                {
                  "id": "readme-reference",
                  "name": "Correct the reference sections and the status",
                  "state": "done",
                  "finished": "2026-12-24T00:16:10Z"
                }
              ],
              "started": "2026-12-24T00:15:51Z",
              "finished": "2026-12-24T00:16:10Z",
              "report": "The README has the section \"Applying the framework\" with its six topics, its status names the first release's version and the releases page, and the reference sections link to the account. It holds fourteen Kotlin blocks: four that name files and ten pieces."
            },
            {
              "id": "changelogs",
              "name": "The first released sections",
              "state": "done",
              "rows": [
                "changelogs"
              ],
              "brief": "Both changelogs have their section for the first release.",
              "kind": "work",
              "steps": [
                {
                  "id": "changelogs-root",
                  "name": "Write the framework's section",
                  "state": "done",
                  "finished": "2026-12-24T00:16:24Z"
                },
                {
                  "id": "changelogs-markers",
                  "name": "Write the markers' section",
                  "state": "done",
                  "finished": "2026-12-24T00:16:25Z"
                }
              ],
              "started": "2026-12-24T00:16:10Z",
              "finished": "2026-12-24T00:16:25Z",
              "report": "Both changelogs have an empty `[Unreleased]` and a `[1.0.0] - 2026-12-23` section with one group, `Added`. The root one links to the markers' section, and the header links of both lead to the versioning standard's present page."
            },
            {
              "id": "versions",
              "name": "Both lines at 1.0.0",
              "state": "done",
              "rows": [
                "version-lines",
                "central-release"
              ],
              "brief": "Both version lines are at 1.0.0, and the documents that name them are tied to them.",
              "kind": "work",
              "steps": [
                {
                  "id": "versions-entries",
                  "name": "Move the entries and set the wait",
                  "state": "done",
                  "finished": "2026-12-24T00:16:41Z"
                },
                {
                  "id": "versions-tests",
                  "name": "Tie the documents to the entries",
                  "state": "done",
                  "finished": "2026-12-24T00:17:28Z"
                }
              ],
              "started": "2026-12-24T00:16:25Z",
              "finished": "2026-12-24T00:17:28Z",
              "report": "Both version lines are `1.0.0` and a release waits an hour for Maven Central's validation. `ReleaseDocumentsGatingTest` ties the README's coordinates and both changelogs to the entries. `./gradlew build` passes at `1.0.0`."
            },
            {
              "id": "snippet-test",
              "name": "The test of the README's snippets",
              "state": "done",
              "rows": [
                "snippet-test"
              ],
              "brief": "Every Kotlin snippet of the README is built by a test.",
              "kind": "work",
              "steps": [
                {
                  "id": "snippet-library",
                  "name": "Read the README as a library",
                  "state": "done",
                  "finished": "2026-12-24T00:17:45Z"
                },
                {
                  "id": "snippet-builds",
                  "name": "Build what it shows",
                  "state": "done",
                  "finished": "2026-12-24T00:19:11Z"
                },
                {
                  "id": "snippet-fault",
                  "name": "See it fail on a wrong version",
                  "state": "done",
                  "finished": "2026-12-24T00:19:39Z"
                }
              ],
              "started": "2026-12-24T00:17:28Z",
              "finished": "2026-12-24T00:20:31Z",
              "report": "`ReadmeSnippetsEndToEndTest` builds every Kotlin block of the README and passes, 5 tests over four nested builds. With the README's catalog at `1.0.1` it failed with `Could not find io.github.spartanlaboratories:build-catalog:1.0.1`, and `ReleaseDocumentsGatingTest` failed too; the fault is undone and both pass again."
            },
            {
              "id": "prose",
              "name": "The site and the contributors' guide",
              "state": "done",
              "rows": [
                "site-status",
                "version-lines",
                "central-release"
              ],
              "brief": "The site and the contributors' guide read true before and after the release.",
              "kind": "work",
              "steps": [
                {
                  "id": "prose-site",
                  "name": "Replace the page's status",
                  "state": "done",
                  "finished": "2026-12-24T00:20:46Z"
                },
                {
                  "id": "prose-contributing",
                  "name": "Write the versioning and release rules",
                  "state": "done",
                  "finished": "2026-12-24T00:20:46Z"
                }
              ],
              "started": "2026-12-24T00:20:31Z",
              "finished": "2026-12-24T00:21:02Z",
              "report": "The page carries no release status and links to the releases page and the README's account, with the links of its lede underlined. `CONTRIBUTING.md` has the rules on what moves a version and how a release is made. `:build-logic:check`, with the site's link tests, passes."
            },
            {
              "id": "verification",
              "name": "The verification at 1.0.0",
              "state": "done",
              "rows": [
                "version-lines",
                "changelogs",
                "site-status",
                "central-release"
              ],
              "brief": "The whole repository passes at 1.0.0, and the files of a release come out complete and signed.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-build",
                  "name": "./gradlew build",
                  "state": "done",
                  "finished": "2026-12-24T00:21:24Z"
                },
                {
                  "id": "verify-docs",
                  "name": "The API reference",
                  "state": "done",
                  "finished": "2026-12-24T00:21:50Z"
                },
                {
                  "id": "verify-integration",
                  "name": "integrationTest",
                  "state": "done",
                  "finished": "2026-12-24T00:34:19Z"
                },
                {
                  "id": "verify-e2e",
                  "name": "e2eTest",
                  "state": "done",
                  "finished": "2026-12-24T00:39:37Z"
                },
                {
                  "id": "verify-nonfunctional",
                  "name": "nonfunctionalTest",
                  "state": "done",
                  "finished": "2026-12-24T00:44:41Z"
                },
                {
                  "id": "verify-rehearsal",
                  "name": "The signed rehearsal",
                  "state": "done",
                  "finished": "2026-12-24T00:45:01Z"
                },
                {
                  "id": "verify-headings",
                  "name": "The changelogs' headings and link",
                  "state": "done",
                  "finished": "2026-12-24T00:22:10Z"
                },
                {
                  "id": "verify-page",
                  "name": "The lede in both themes",
                  "state": "done",
                  "finished": "2026-12-24T00:22:10Z"
                }
              ],
              "started": "2026-12-24T00:21:02Z",
              "finished": "2026-12-24T00:45:01Z",
              "report": "Every run passes at `1.0.0`, with no crash and no HTTP 429: `build` (917 tests), the API reference with no warning, `integrationTest` (156 passed, 4 that run on Linux alone skipped), `e2eTest` (73) and `nonfunctionalTest` (48). The signed rehearsal ended with `The files are complete and signed, and none names a snapshot.` The changelogs' headings and link agree, and the lede's links are underlined in both themes.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-24T00:45:56Z",
          "ended": "2026-12-24T01:07:04Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T00:45:56Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T01:07:04Z",
              "findings": {
                "test": 8,
                "code": 6
              },
              "severity": {
                "minor": 4,
                "other": 10
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/14-first-release/ca070e8d/tests/index.html",
              "note": "Changes requested on 14 findings, 8 on the tests and 6 on the code, 4 of them minor; the 6 on the code are wordings, and neither the code nor the release's 32 files have a defect. They touch six Rows: the two version lines, how a library applies the framework, the test of the README's snippets, the first section of each CHANGELOG, the site's pre-release status, and the release to Maven Central. One of the gaps stays as a known gap: the README's blocks that name no file are only run with Gradle's `help` task, which shows that they compile and run and not that they do what the text around them says. The test check ran the ten test classes the change adds or amends, and all 86 tests passed (28 gating, 22 component, 2 integration, 28 deterministic, 6 end-to-end). The fixes are made, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-24T01:51:27Z",
          "ended": "2026-12-24T02:11:20Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T01:51:27Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:11:20Z",
              "findings": {
                "test": 4,
                "code": 3
              },
              "severity": {
                "minor": 7,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/14-first-release/949b5d33/tests/index.html",
              "note": "Changes requested on 7 findings, all minor, 4 on the tests and 3 on the texts, and none in a published file. The README's snippet for a module with the Kotlin plugin alone needs its precondition stated, `CONTRIBUTING.md` lacks one exception, `consequences.md` is behind the build, and four tests can be tighter. They touch four Rows: how a library applies the framework, the test of the README's snippets, the site's pre-release status, and the settings surface. The test check ran the five test classes the fixes for Quality Review 1 added or changed, and all 57 tests passed (21 gating, 15 deterministic, 13 end-to-end, 8 non-functional). The findings are fixed in place, with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-24T01:07:04Z",
          "ended": "2026-12-24T01:51:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T01:51:27Z",
            "note": "verification"
          },
          "detail": "Seven checks are added, each seen to fail with its fault put in, and six wordings are corrected. All sets pass at 1.0.0; one integration run lost a JVM to a crash and passed when run again. The signed rehearsal passed on the final files.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-24T01:51:27Z",
                "report": "Seven checks are added, each seen to fail with its fault put in, and six wordings are corrected. All sets pass at 1.0.0; one integration run lost a JVM to a crash and passed when run again. The signed rehearsal passed on the final files."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-24T01:51:27Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T01:07:04Z",
              "findings": {
                "test": 8,
                "code": 6
              },
              "severity": {
                "minor": 4,
                "other": 10
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/14-first-release/ca070e8d/tests/index.html",
              "note": "Changes requested on 14 findings, 8 on the tests and 6 on the code, 4 of them minor; the 6 on the code are wordings, and neither the code nor the release's 32 files have a defect. They touch six Rows: the two version lines, how a library applies the framework, the test of the README's snippets, the first section of each CHANGELOG, the site's pre-release status, and the release to Maven Central. One of the gaps stays as a known gap: the README's blocks that name no file are only run with Gradle's `help` task, which shows that they compile and run and not that they do what the text around them says. The test check ran the ten test classes the change adds or amends, and all 86 tests passed (28 gating, 22 component, 2 integration, 28 deterministic, 6 end-to-end). The fixes are made, then Quality Review 2."
            }
          ]
        },
        {
          "since": "2026-12-24T02:11:20Z",
          "ended": "2026-12-24T02:59:19Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T02:47:03Z",
            "note": "verification"
          },
          "detail": "The seven small points are corrected. All sets pass at 1.0.0, 1206 tests with 4 skipped that run on Linux alone, and the signed rehearsal passed on the final files.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-24T02:47:03Z",
                "report": "The seven small points are corrected. All sets pass at 1.0.0, 1206 tests with 4 skipped that run on Linux alone, and the signed rehearsal passed on the final files."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T02:11:20Z",
              "findings": {
                "test": 4,
                "code": 3
              },
              "severity": {
                "minor": 7,
                "other": 0
              },
              "route": "on-the-spot",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-jvm-build-framework/14-first-release/949b5d33/tests/index.html",
              "note": "Changes requested on 7 findings, all minor, 4 on the tests and 3 on the texts, and none in a published file. The README's snippet for a module with the Kotlin plugin alone needs its precondition stated, `CONTRIBUTING.md` lacks one exception, `consequences.md` is behind the build, and four tests can be tighter. They touch four Rows: how a library applies the framework, the test of the README's snippets, the site's pre-release status, and the settings surface. The test check ran the five test classes the fixes for Quality Review 1 added or changed, and all 57 tests passed (21 gating, 15 deterministic, 13 end-to-end, 8 non-functional). The findings are fixed in place, with no further review."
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
        "date": "2026-12-24",
        "at": "2026-12-24T01:07:04Z",
        "findings": {
          "test": 8,
          "code": 6
        },
        "severity": {
          "minor": 4,
          "other": 10
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/14-first-release/ca070e8d/tests/index.html",
        "note": "Changes requested on 14 findings, 8 on the tests and 6 on the code, 4 of them minor; the 6 on the code are wordings, and neither the code nor the release's 32 files have a defect. They touch six Rows: the two version lines, how a library applies the framework, the test of the README's snippets, the first section of each CHANGELOG, the site's pre-release status, and the release to Maven Central. One of the gaps stays as a known gap: the README's blocks that name no file are only run with Gradle's `help` task, which shows that they compile and run and not that they do what the text around them says. The test check ran the ten test classes the change adds or amends, and all 86 tests passed (28 gating, 22 component, 2 integration, 28 deterministic, 6 end-to-end). The fixes are made, then Quality Review 2."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T02:11:20Z",
        "findings": {
          "test": 4,
          "code": 3
        },
        "severity": {
          "minor": 7,
          "other": 0
        },
        "route": "on-the-spot",
        "report": "build/reports/tests/index.html",
        "reportCopy": "1-jvm-build-framework/14-first-release/949b5d33/tests/index.html",
        "note": "Changes requested on 7 findings, all minor, 4 on the tests and 3 on the texts, and none in a published file. The README's snippet for a module with the Kotlin plugin alone needs its precondition stated, `CONTRIBUTING.md` lacks one exception, `consequences.md` is behind the build, and four tests can be tighter. They touch four Rows: how a library applies the framework, the test of the README's snippets, the site's pre-release status, and the settings surface. The test check ran the five test classes the fixes for Quality Review 1 added or changed, and all 57 tests passed (21 gating, 15 deterministic, 13 end-to-end, 8 non-functional). The findings are fixed in place, with no further review."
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
        "text": "What should the setting repository.defaultBranch be called when it freezes?",
        "options": [
          "repository.sourceRef",
          "repository.ref",
          "Keep defaultBranch"
        ],
        "answer": "`repository.sourceRef`",
        "asked": "2026-12-23T22:19:20Z",
        "answered": "2026-12-23T22:23:02Z"
      },
      {
        "step": "plan",
        "text": "Do the other names under review freeze as they are?",
        "options": [
          "Keep all",
          "Rename checks, releaseMetadata and umbrellaJars.modules",
          "Rename only umbrellaJars.modules to moduleDirectories"
        ],
        "answer": "Yes, all of them stay.",
        "asked": "2026-12-23T22:19:20Z",
        "answered": "2026-12-23T22:23:02Z"
      },
      {
        "step": "plan",
        "text": "How much does the README's root block of a library of several modules cover?",
        "options": [
          "Only the lines the build needs",
          "Those and the API reference over the modules",
          "Everything issue #17 lists"
        ],
        "answer": "The plugins and the API reference over the modules.",
        "asked": "2026-12-23T22:19:20Z",
        "answered": "2026-12-23T22:23:02Z"
      },
      {
        "step": "plan",
        "text": "What do the first 1.0.0 changelog sections hold?",
        "options": [
          "Rename the heading and correct what became untrue",
          "Also remove the Fixed groups",
          "Rewrite each section as a short account of the published artifacts"
        ],
        "answer": "They drop their Fixed groups; what a library can see moves into Added.",
        "asked": "2026-12-23T22:19:20Z",
        "answered": "2026-12-23T22:23:02Z"
      },
      {
        "step": "plan",
        "text": "Does the landing wait for SpartanLaboratories/.github#35?",
        "options": [
          "Wait",
          "Do not wait"
        ],
        "answer": "No. That issue has landed since.",
        "asked": "2026-12-23T22:19:20Z",
        "answered": "2026-12-23T22:23:02Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-23T22:19:20Z",
        "ended": "2026-12-23T22:23:02Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-24T02:59:19Z",
          "finished": "2026-12-24T03:17:13Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-24T03:17:13Z",
          "finished": "2026-12-24T04:47:01Z"
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-24T04:47:01Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "finished": "2026-12-24T04:47:01Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-24T04:47:01Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-24T04:47:50Z",
          "finished": "2026-12-24T04:56:32Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-24T04:56:32Z",
          "finished": "2026-12-24T04:58:28Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-12-23",
      "ref": "../research/README.md",
      "note": "The parent's research on releases and Maven Central and its design of this unit, checked against the code at the baseline: both version lines are at `1.0.0-SNAPSHOT`, Maven Central has none of the artifacts, and no test reads the README's snippets."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-06",
      "ref": "../architecture.md#11-decomposition",
      "note": "The parent's architecture: this unit last in the landing order, after every other unit. The options come from its requirements, its non-goals, its section on stability and its alternatives; the site's from the plan of #13. This unit's own plan adds to them when it is accepted."
    },
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-23",
      "ref": "research/README.md#verification-results",
      "note": "This unit's own research, on what Maven Central checks in the upload of the five modules and what each end of the release build leaves behind: 32 signed files in nine publications, their form checked by Central and their content by nobody but this repository's tests, and a deployment that can still be published after a failed build. All 25 statements re-checked against their sources hold. Trial builds showed the 32 files signed and complete at `1.0.0`, and a library of two modules and a plugin the framework does not carry building in the shape the README will describe. Every other point stands on the parent's research."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-24",
      "ref": "plan.md",
      "note": "Seven stages of work and a verification at `1.0.0`: the renamed setting, the harness's reader, the README's account, the CHANGELOGs, the two versions, the test of the README's snippets, and the site with the contributors' guide. A trial copy of the repository with the whole change passed every test set at `1.0.0`, and a signed rehearsal gave the release's 32 files. The release itself follows the landing."
    }
  ],
  "trail": [
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (The names that freeze at 1.0.0, the README's root block, the content of the first changelog sections, and whether the landing waits for SpartanLaboratories/.github#35.)"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Open point resolved: Whether the first release goes ahead while the organization's changelog rule for a second version line (SpartanLaboratories/.github#33) is open.",
      "ref": "SpartanLaboratories/.github#33"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Open point resolved: Whether the landing waits for the versioning rule for build tooling (SpartanLaboratories/.github#35).",
      "ref": "SpartanLaboratories/.github#35"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research started: `central-upload-and-its-outcomes`"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research returned: `central-upload-and-its-outcomes`",
      "ref": "research/central-upload-and-its-outcomes.md"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Verification started: 1 finding"
    },
    {
      "date": "2026-12-23",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's scope, seams and stability tiers hold against the landed units and today's rules, and a trial copy with the whole change builds with its tests passing at 1.0.0."
    },
    {
      "date": "2026-12-23",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: both version lines at 1.0.0, the settings surface frozen with one rename, the README's account and the test that builds it, the two changelogs, the site's status, and the release with its checks and its ends."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds against the code, the design and the findings: its texts rebuild the trial copy file for file, every test set passes there at 1.0.0, and the signed rehearsal, one step of which was corrected, gives the release's 32 files."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are recorded: nine publications that can never be changed once released, a settings surface frozen from 1.0.0, what each landed unit's open row becomes, and four known gaps, the first being what only the upload can show."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Branch `feat/issue-14-first-release` cut; implementation starts at rename"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "rename done; harness current: The harness's reader and init script"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "harness done; readme current: The README's account"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "readme done; changelogs current: The first released sections"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "changelogs done; versions current: Both lines at 1.0.0"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "versions done; snippet-test current: The test of the README's snippets"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "snippet-test done; prose current: The site and the contributors' guide"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "prose done; verification current: The verification at 1.0.0"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: changes requested, 14 findings (4 minor, 10 other; 8 test, 6 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction: verification"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: changes requested, 7 findings (7 minor; 4 test, 3 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction of Quality Review 2: verification"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "version-lines",
      "group": "Code",
      "name": "The two version lines",
      "system": "repository-build",
      "where": "gradle.properties",
      "gap": {
        "kind": "missing",
        "summary": "Both version lines are at `1.0.0-SNAPSHOT`, which Maven Central does not take. A test holds them there until the first release.",
        "evidence": [
          "`gradle.properties:6` — the framework line, `version=1.0.0-SNAPSHOT`",
          "`gradle.properties:10` — the markers line, `markersVersion=1.0.0-SNAPSHOT`",
          "`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:58` — the test that both lines are `1.0.0-SNAPSHOT` until the first release",
          "`CONTRIBUTING.md:301` — the first release moves both entries to `1.0.0`",
          "`research/central-upload-and-its-outcomes.md` §3 — a module still at a `-SNAPSHOT` version is left out of the upload without a failure, and goes to the snapshot repository instead"
        ],
        "source": "../architecture.md §1",
        "link": "../architecture.md#1-requirements"
      },
      "options": [
        {
          "id": "both-lines-together",
          "name": "Both lines to `1.0.0` together, in the last unit",
          "verdict": "accepted",
          "summary": "Every build stays at `1.0.0-SNAPSHOT` until every unit has landed; the last unit moves both lines.",
          "why": "The surface then freezes after every assumption of the design has been tested, and the repository has one first release.",
          "source": "../architecture.md §1, §11",
          "link": "../architecture.md#1-requirements"
        },
        {
          "id": "moved-by-the-landing",
          "name": "The versions moved by the landing, after the tests",
          "verdict": "declined",
          "why": "The tested state would be `1.0.0-SNAPSHOT`, and the README's snippets, which name `1.0.0`, could not be built before the landing.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-two-version-lines"
        },
        {
          "id": "snapshot-after-release",
          "name": "A `-SNAPSHOT` version on `main` after the release",
          "verdict": "declined",
          "why": "It would name no difference to a consumer, and no build of `main` would serve the version the README's snippets name.",
          "source": "plan.md §5.1",
          "link": "plan.md#51-the-two-version-lines"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`version` and `markersVersion` in `gradle.properties` were both set to `1.0.0`, and every test set passed at that version.",
            "state": "as-planned"
          },
          {
            "text": "The entries moved in this change, together with the README's coordinates and the first section of each CHANGELOG.",
            "state": "as-planned"
          },
          {
            "text": "The change set the versions itself and left no bump to the landing.",
            "state": "as-planned"
          },
          {
            "text": "`CONTRIBUTING.md` was given the rule that `main` stays at the last version set, with no `-SNAPSHOT` between releases, and what moves the framework line.",
            "state": "as-planned"
          },
          {
            "text": "`ReleaseDocumentsGatingTest` was added with 3 tests, one each for the README's coordinates, each line's newest section and the root's link. It failed with the README's catalog at `1.0.1`, put in on purpose.",
            "state": "as-planned"
          },
          {
            "text": "The pattern in `RootBuildFilesGatingTest` was widened to take an optional letter, and the test that held both lines at `1.0.0-SNAPSHOT` was removed.",
            "state": "as-planned"
          }
        ],
        "files": [
          "gradle.properties",
          "build-logic/build.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ReleaseDocumentsGatingTest.kt",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt",
          "CONTRIBUTING.md"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`version` and `markersVersion` in `gradle.properties` both move to `1.0.0`.",
            "ref": "plan.md#51-the-two-version-lines",
            "excerpt": {
              "ref": "plan.md#51-the-two-version-lines",
              "heading": "5.1 The two version lines",
              "paragraph": "The entries move in this change, beside the README and the changelogs that name them, and not after the tests. What is tested is then what is released:",
              "hash": "483139e132db"
            }
          },
          {
            "text": "Both entries move in this change, beside the README and the changelogs that name them.",
            "ref": "plan.md#51-the-two-version-lines",
            "excerpt": {
              "ref": "plan.md#51-the-two-version-lines",
              "heading": "5.1 The two version lines",
              "paragraph": "The entries move in this change, beside the README and the changelogs that name them, and not after the tests. What is tested is then what is released:",
              "hash": "483139e132db"
            }
          },
          {
            "text": "The landing adds no version bump.",
            "ref": "plan.md#51-the-two-version-lines",
            "excerpt": {
              "ref": "plan.md#51-the-two-version-lines",
              "heading": "5.1 The two version lines",
              "paragraph": "The entries move in this change, beside the README and the changelogs that name them, and not after the tests. What is tested is then what is released:",
              "hash": "483139e132db"
            }
          },
          {
            "text": "`main` stays at `1.0.0` after the release, until a change that a consumer sees.",
            "ref": "plan.md#51-the-two-version-lines",
            "excerpt": {
              "ref": "plan.md#51-the-two-version-lines",
              "heading": "5.1 The two version lines",
              "paragraph": "The entries move in this change, beside the README and the changelogs that name them, and not after the tests. What is tested is then what is released:",
              "hash": "483139e132db"
            }
          },
          {
            "text": "`ReleaseDocumentsGatingTest` fails when the README's coordinates, a CHANGELOG's newest section or the root's link to the markers' section do not agree with the two entries.",
            "ref": "plan.md#51-the-two-version-lines",
            "excerpt": {
              "ref": "plan.md#51-the-two-version-lines",
              "heading": "5.1 The two version lines",
              "paragraph": "The entries move in this change, beside the README and the changelogs that name them, and not after the tests. What is tested is then what is released:",
              "hash": "483139e132db"
            }
          },
          {
            "text": "The version pattern of `RootBuildFilesGatingTest` takes the optional letter of the organization's version scheme.",
            "ref": "plan.md#51-the-two-version-lines",
            "excerpt": {
              "ref": "plan.md#51-the-two-version-lines",
              "heading": "5.1 The two version lines",
              "paragraph": "The entries move in this change, beside the README and the changelogs that name them, and not after the tests. What is tested is then what is released:",
              "hash": "483139e132db"
            }
          }
        ],
        "defense": "What is tested is what is released. The version is in the plugins' classes, the catalog's entries, the POMs and the module metadata, and the tests of those files take another branch at a release version. Off a snapshot, a version says something to a consumer, so it moves only with a change a consumer sees, and one test keeps the documents that name it in step.",
        "steps": [
          {
            "id": "version-entries",
            "what": "Move both entries to `1.0.0`.",
            "files": [
              "gradle.properties"
            ],
            "check": "`./gradlew build` passes at `1.0.0`",
            "link": "plan.md#65-the-versions-and-what-holds-them"
          },
          {
            "id": "version-documents-test",
            "what": "Write the gating test that ties the README's coordinates, both CHANGELOGs and the root's link to the entries, and make those documents inputs of the tests that read them.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ReleaseDocumentsGatingTest.kt",
              "build-logic/build.gradle.kts"
            ],
            "check": "`ReleaseDocumentsGatingTest` fails on a catalog version changed in the README",
            "link": "plan.md#65-the-versions-and-what-holds-them"
          },
          {
            "id": "version-pattern",
            "what": "Drop the test that holds both lines at `1.0.0-SNAPSHOT` and let a version end in a letter.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt"
            ],
            "check": "both classes pass at `1.0.0`",
            "link": "plan.md#65-the-versions-and-what-holds-them"
          },
          {
            "id": "version-rules",
            "what": "Write down what moves each line and what moves with it.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the rules agree with the README's section on versioning",
            "link": "plan.md#67-contributingmd-and-the-site"
          }
        ],
        "tests": [
          "gating — `ReleaseDocumentsGatingTest`, new, 3 tests: the README's coordinates, each line's newest section, the root's links to the markers' sections",
          "gating — `RootBuildFilesGatingTest`, changed: a version may end in a letter, and the pin to the snapshot goes",
          "e2e — `FrameworkVersionsEndToEndTest`, changed: its newer framework version is made from any version, with a letter or without"
        ],
        "risks": [
          "A later version bump committed apart from the README and the CHANGELOGs fails `check` until they agree, which is the test's purpose.",
          "Off a snapshot, publishing a module anywhere but to its `test` repository needs a signing key.",
          "Nested builds share one Gradle home while the version stays the same; a trial showed that a republished framework reaches them."
        ],
        "source": "plan.md §5.1, §6.5",
        "link": "plan.md#51-the-two-version-lines"
      }
    },
    {
      "id": "settings-surface",
      "group": "Code",
      "name": "The settings surface",
      "system": "publishing-plugin",
      "where": "build-base/api/, build-publishing/api/",
      "gap": {
        "kind": "risk",
        "summary": "The settings are still open to correction. A library that pins `1.0.0` needs their names, shapes and defaults to stay, and the README promises that only for the catalog and the markers.",
        "evidence": [
          "#1's `architecture.md:193` — the settings surface freezes at the release unit, so an earlier unit may still correct a shape",
          "`README.md:337-339` — the promise from `1.0.0`, for the catalog's coordinates and alias names",
          "`README.md:363-372` — what the markers promise",
          "`build-base/api/build-base.api`, `build-publishing/api/build-publishing.api` — the dumps that record the settings types"
        ],
        "source": "../architecture.md §3, §9",
        "link": "../architecture.md#9-extension-and-stability"
      },
      "options": [
        {
          "id": "one-extension-frozen",
          "name": "One extension, `spartanBuild`, frozen as Stable Core at `1.0.0`",
          "verdict": "accepted",
          "summary": "The plugin ids, the settings and their defaults, the task names and the catalog's alias names change incompatibly only at `2.0.0`. New settings may be added.",
          "why": "A library configures the framework as one thing, and the freeze comes after every assumption has been tested.",
          "source": "../architecture.md §1, §9",
          "link": "../architecture.md#9-extension-and-stability"
        },
        {
          "id": "extension-per-plugin",
          "name": "One settings extension for each plugin",
          "verdict": "declined",
          "why": "Three top-level names that share nothing, for one product. It was the fallback if a plugin could not attach its blocks to `spartanBuild`, and that works.",
          "source": "../architecture.md §3, §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "gradle-properties",
          "name": "Gradle properties as the settings",
          "verdict": "declined",
          "why": "They are untyped, and every name would become a string the framework has to keep.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "keep-default-branch",
          "name": "The setting `repository.defaultBranch` under its old name",
          "verdict": "declined",
          "why": "It takes a branch, a tag or a commit, so the name says less than the setting holds: a library that links to its tag would write `defaultBranch = \"v1.2.3\"`.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-settings-surface-frozen"
        },
        {
          "id": "rename-the-checks",
          "name": "New names for the block `checks`, its settings and the five check tasks",
          "verdict": "declined",
          "why": "The names fit. Libraries of the organization already have tasks of these names, and `modules` leaves room for project paths later without a break.",
          "source": "plan.md §5.2",
          "link": "plan.md#52-the-settings-surface-frozen"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The setting is `repository.sourceRef`, with the default `HEAD`, in the plugin, its API dump, three tests and the README.",
            "state": "as-planned"
          },
          {
            "text": "The block `checks` kept its name, with `loggingBackend`, `releaseMetadata` and `umbrellaJars` in it.",
            "state": "as-planned"
          },
          {
            "text": "The five check tasks kept their names.",
            "state": "as-planned"
          },
          {
            "text": "The release-tag property stayed `spartanBuild.releaseTag`.",
            "state": "as-planned"
          },
          {
            "text": "The README's \"How releases are versioned\" lists the surface that only a major release may break, from the plugin ids to the catalog's alias names.",
            "state": "as-planned"
          },
          {
            "text": "The target seam of `build-base` stayed behind `ExperimentalSpartanBuildApi`. The README and `CONTRIBUTING.md` say that what the annotation marks may change without a major release, except `SpartanBuildFramework.version`, whose name and type stay until `2.0.0`.",
            "state": "amended"
          }
        ],
        "files": [
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt",
          "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt",
          "build-publishing/api/build-publishing.api",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
          "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
          "README.md",
          "CONTRIBUTING.md"
        ],
        "changes": [
          {
            "what": "The README says that what is marked experimental may change in a minor release, and that `SpartanBuildFramework.version` stays until `2.0.0`.",
            "why": "The README now says what the KDoc of the annotated code says.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`CONTRIBUTING.md` names the same exception: `SpartanBuildFramework.version` stays until `2.0.0`.",
            "why": "Its rule on what is marked experimental lacked the exception the README gives.",
            "when": "Quality Review 2 fixes",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`repository.defaultBranch` becomes `repository.sourceRef`, and its default stays `HEAD`.",
            "ref": "plan.md#52-the-settings-surface-frozen",
            "excerpt": {
              "ref": "plan.md#52-the-settings-surface-frozen",
              "heading": "5.2 The settings surface, frozen",
              "paragraph": "From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a major release (architecture, section 9). So this is the last change in which a name can move freely.",
              "hash": "3439f37453a4"
            }
          },
          {
            "text": "The block `checks` keeps its name, with `loggingBackend`, `releaseMetadata` and `umbrellaJars` in it.",
            "ref": "plan.md#52-the-settings-surface-frozen",
            "excerpt": {
              "ref": "plan.md#52-the-settings-surface-frozen",
              "heading": "5.2 The settings surface, frozen",
              "paragraph": "From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a major release (architecture, section 9). So this is the last change in which a name can move freely.",
              "hash": "3439f37453a4"
            }
          },
          {
            "text": "The five check tasks keep their names.",
            "ref": "plan.md#52-the-settings-surface-frozen",
            "excerpt": {
              "ref": "plan.md#52-the-settings-surface-frozen",
              "heading": "5.2 The settings surface, frozen",
              "paragraph": "From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a major release (architecture, section 9). So this is the last change in which a name can move freely.",
              "hash": "3439f37453a4"
            }
          },
          {
            "text": "The release-tag property stays `spartanBuild.releaseTag`.",
            "ref": "plan.md#52-the-settings-surface-frozen",
            "excerpt": {
              "ref": "plan.md#52-the-settings-surface-frozen",
              "heading": "5.2 The settings surface, frozen",
              "paragraph": "From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a major release (architecture, section 9). So this is the last change in which a name can move freely.",
              "hash": "3439f37453a4"
            }
          },
          {
            "text": "From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a major release.",
            "ref": "plan.md#52-the-settings-surface-frozen",
            "excerpt": {
              "ref": "plan.md#52-the-settings-surface-frozen",
              "heading": "5.2 The settings surface, frozen",
              "paragraph": "From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a major release (architecture, section 9). So this is the last change in which a name can move freely.",
              "hash": "3439f37453a4"
            }
          },
          {
            "text": "The target seam of `build-base` stays Experimental.",
            "ref": "plan.md#52-the-settings-surface-frozen",
            "excerpt": {
              "ref": "plan.md#52-the-settings-surface-frozen",
              "heading": "5.2 The settings surface, frozen",
              "paragraph": "From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a major release (architecture, section 9). So this is the last change in which a name can move freely.",
              "hash": "3439f37453a4"
            }
          }
        ],
        "defense": "This is the last change in which a name can move freely, since nothing is published and no library is affected. Every name was looked at once more, and one says less than it holds. The rest is held by tests that already exist, by the API dumps and by the new test of the README's snippets, so a later break fails a test.",
        "steps": [
          {
            "id": "surface-rename",
            "what": "Rename the setting, its default's constant, its one use and the tests that name it.",
            "files": [
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt",
              "build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
              "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt"
            ],
            "check": "`:build-publishing:check` passes",
            "link": "plan.md#61-the-renamed-setting"
          },
          {
            "id": "surface-dump",
            "what": "Let the build write the API dump.",
            "files": [
              "build-publishing/api/build-publishing.api"
            ],
            "check": "one line of the dump changes",
            "link": "plan.md#61-the-renamed-setting"
          },
          {
            "id": "surface-promise",
            "what": "Give the README the new name and the list of what a release may not break.",
            "files": [
              "README.md"
            ],
            "check": "the list agrees with the design's section on stability",
            "link": "plan.md#63-readmemd"
          }
        ],
        "tests": [
          "component — `ApiDocsComponentTest` and `AppliedPluginsComponentTest`, changed: the source links follow `sourceRef`, and it is not read while the plugins are applied",
          "integration — `SettingsBlocksIntegrationTest`, changed: a script sets `sourceRef` in its block"
        ],
        "risks": [
          "A script with the old name fails to compile. No library has one, since nothing was published."
        ],
        "source": "plan.md §5.2, §6.1",
        "link": "plan.md#52-the-settings-surface-frozen"
      }
    },
    {
      "id": "snippet-test",
      "group": "Tests",
      "name": "The test of the README's snippets",
      "system": "acceptance-tests",
      "where": "acceptance-tests/",
      "gap": {
        "kind": "missing",
        "summary": "Nothing compiles the README's script snippets. A renamed setting or a mistyped block would stay in the README until a library copied it.",
        "evidence": [
          "`README.md` — eleven Kotlin script snippets at the baseline, before the account of how a library applies the framework is written",
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/` — ten end-to-end test classes, none of which reads the README",
          "`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/LibrarySample.kt` — the sample library's script, which #12 leaves as a model for the snippets"
        ],
        "source": "../architecture.md §9, §11 unit 12",
        "link": "../architecture.md#9-extension-and-stability"
      },
      "options": [
        {
          "id": "compile-each-snippet",
          "name": "A test in `acceptance-tests` that compiles each script snippet the README documents",
          "verdict": "accepted",
          "summary": "It joins the module that already takes the framework from published files, as a library does.",
          "why": "The settings only grow from `1.0.0`, and the test shows that what the README tells a library to write still compiles.",
          "source": "../architecture.md §9, §11",
          "link": "../architecture.md#9-extension-and-stability"
        },
        {
          "id": "fixed-headings",
          "name": "A fixed list of the README's headings, with a build for each",
          "verdict": "declined",
          "why": "A new block would go untested until someone adds it to the list.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-test-of-the-readmes-snippets"
        },
        {
          "id": "generated-readme",
          "name": "Sample files that the README is generated from",
          "verdict": "declined",
          "why": "It brings a generator to maintain and a README nobody can edit by hand.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-test-of-the-readmes-snippets"
        },
        {
          "id": "compiler-alone",
          "name": "The blocks compiled with the Kotlin compiler alone",
          "verdict": "declined",
          "why": "The compiler does not know Gradle's plugins, accessors or repositories.",
          "source": "plan.md §5.4",
          "link": "plan.md#54-the-test-of-the-readmes-snippets"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`ReadmeSnippetsEndToEndTest` read the README itself and built every Kotlin block in it: 9 tests over four nested builds passed. It was given a check that no Kotlin block goes unread, and one of what the root's API reference holds. With the README's catalog at `1.0.1`, put in on purpose, it failed.",
            "state": "amended"
          },
          {
            "text": "`ReadmeLibrary` places each block by the block alone: a part of the documented library, another form of it, or the script of one more module named after its line. A script the README shows for `stats` was given the place of the one the test adds.",
            "state": "amended"
          },
          {
            "text": "The settings are the README's own. `PluginSource.Published.initScript` puts the framework's file repositories in front of them and adds no Maven Central.",
            "state": "as-planned"
          },
          {
            "text": "`KotlinSnippet` is a part of `test-harness`, with 15 deterministic tests of its own. It was given `looseCount`, which counts whatever looks like the start of a Kotlin block.",
            "state": "amended"
          },
          {
            "text": "The README is an input of `e2eTest`, and `AcceptanceModuleGatingTest` holds that.",
            "state": "as-planned"
          }
        ],
        "files": [
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/KotlinSnippet.kt",
          "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinSnippetDeterministicTest.kt",
          "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
          "acceptance-tests/build.gradle.kts",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/ReadmeLibrary.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt",
          "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt"
        ],
        "changes": [
          {
            "what": "The library the test builds has one style sheet and one brand asset, and the test asserts that the root's API reference has both, and the footer.",
            "why": "Without them the test would pass over a root script that names no such folder.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A script the README shows for `stats` takes the place of the one the test adds. Today the README shows none.",
            "why": "The script the test adds is `core`'s, and stands in only while the README shows none for `stats`.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A test holds, for every piece, that one with its own `plugins` block is built as it is, and that the README has a piece for a module without the JVM library plugin.",
            "why": "The README's block for such a module now applies its own plugins, so it is built without the JVM library plugin.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`KotlinSnippet.looseCount` counts whatever looks like the opening of a Kotlin block, and the test fails when the reader reads fewer.",
            "why": "A block in a form the reader does not know would otherwise go unbuilt with nothing said.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`KotlinSnippet.looseCount` counts whatever looks like the opening of a Kotlin block, such as one fenced with tildes, one in a block quote or one marked `kotlin,ignore`, and the test fails when the reader reads fewer.",
            "why": "A block in a form the reader does not know would otherwise go unbuilt with nothing said.",
            "when": "Quality Review 1 fixes, tightened after Quality Review 2",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`ReadmeSnippetsEndToEndTest` reads the README itself and builds every Kotlin block in it.",
            "ref": "plan.md#54-the-test-of-the-readmes-snippets",
            "excerpt": {
              "ref": "plan.md#54-the-test-of-the-readmes-snippets",
              "heading": "5.4 The test of the README's snippets",
              "paragraph": "The README is the source and the test reads it, so the text a library copies is the text that is built. Nothing is repeated in the test, and no marker or tool is added to the README.",
              "hash": "9b523d543d9c"
            }
          },
          {
            "text": "Where a block goes follows from the block alone, so a block added later is built with no change to the test.",
            "ref": "plan.md#54-the-test-of-the-readmes-snippets",
            "excerpt": {
              "ref": "plan.md#54-the-test-of-the-readmes-snippets",
              "heading": "5.4 The test of the README's snippets",
              "paragraph": "The README is the source and the test reads it, so the text a library copies is the text that is built. Nothing is repeated in the test, and no marker or tool is added to the README.",
              "hash": "9b523d543d9c"
            }
          },
          {
            "text": "The settings are the README's own, with the framework's file repositories put in front of them by an init script.",
            "ref": "plan.md#54-the-test-of-the-readmes-snippets",
            "excerpt": {
              "ref": "plan.md#54-the-test-of-the-readmes-snippets",
              "heading": "5.4 The test of the README's snippets",
              "paragraph": "The README is the source and the test reads it, so the text a library copies is the text that is built. Nothing is repeated in the test, and no marker or tool is added to the README.",
              "hash": "9b523d543d9c"
            }
          },
          {
            "text": "The reader of a document's Kotlin blocks, `KotlinSnippet`, is a part of `test-harness`.",
            "ref": "plan.md#54-the-test-of-the-readmes-snippets",
            "excerpt": {
              "ref": "plan.md#54-the-test-of-the-readmes-snippets",
              "heading": "5.4 The test of the README's snippets",
              "paragraph": "The README is the source and the test reads it, so the text a library copies is the text that is built. Nothing is repeated in the test, and no marker or tool is added to the README.",
              "hash": "9b523d543d9c"
            }
          },
          {
            "text": "The README is an input of `e2eTest`, so a change to it runs the set again.",
            "ref": "plan.md#54-the-test-of-the-readmes-snippets",
            "excerpt": {
              "ref": "plan.md#54-the-test-of-the-readmes-snippets",
              "heading": "5.4 The test of the README's snippets",
              "paragraph": "The README is the source and the test reads it, so the text a library copies is the text that is built. Nothing is repeated in the test, and no marker or tool is added to the README.",
              "hash": "9b523d543d9c"
            }
          }
        ],
        "defense": "The text a library copies is the text that is built: nothing is repeated in the test, and the README gets no marker or tool. The framework at `1.0.0` is on no server before the release, so its file repositories go in front of the README's own settings, for the framework's groups alone. A README that names another version, or leaves Maven Central out, therefore still fails.",
        "steps": [
          {
            "id": "snippet-reader",
            "what": "Give the harness a reader of a document's Kotlin blocks, and a published plugin source its init script.",
            "files": [
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/KotlinSnippet.kt",
              "test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinSnippetDeterministicTest.kt",
              "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt"
            ],
            "check": "the harness's deterministic tests pass",
            "link": "plan.md#62-the-harness"
          },
          {
            "id": "snippet-library",
            "what": "Write the rule that gives each block its place: the documented library, another form of it, or one more module.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/ReadmeLibrary.kt"
            ],
            "check": "each of the README's fourteen blocks has a place",
            "link": "plan.md#66-the-acceptance-tests"
          },
          {
            "id": "snippet-builds",
            "what": "Build what the README shows, in four nested builds.",
            "files": [
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt"
            ],
            "check": "the class passes, and fails with the README's catalog at `1.0.1`",
            "link": "plan.md#66-the-acceptance-tests"
          },
          {
            "id": "snippet-input",
            "what": "Make the README an input of `e2eTest`, and hold that with a test.",
            "files": [
              "acceptance-tests/build.gradle.kts",
              "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt"
            ],
            "check": "a change to the README runs the set again",
            "link": "plan.md#66-the-acceptance-tests"
          }
        ],
        "tests": [
          "e2e — `ReadmeSnippetsEndToEndTest`, new, 5 tests over four nested builds: the library builds, its API reference has both modules' pages, each other form compiles, every other block runs",
          "deterministic — `KotlinSnippetDeterministicTest`, new, 13 tests: the blocks of a document, the scripts of a block, each refusal with its line",
          "deterministic — `PluginSourceDeterministicTest`, one more: the init script puts its repositories in front and adds no Maven Central",
          "gating — `AcceptanceModuleGatingTest`, one more: the README is an input of `e2eTest`"
        ],
        "risks": [
          "A README block that is no build script, such as a library's own source, fails the class until `ReadmeLibrary` gives it a place.",
          "The class adds a minute or two to the hosted end-to-end job, which took 8 min 41 s and may take 60.",
          "Maven Central can answer the nested builds with HTTP 429 (#46)."
        ],
        "source": "plan.md §5.4, §6.2, §6.6",
        "link": "plan.md#54-the-test-of-the-readmes-snippets"
      }
    },
    {
      "id": "readme-account",
      "group": "Documents",
      "name": "How a library applies the framework",
      "system": "repository-build",
      "where": "README.md",
      "gap": {
        "kind": "missing",
        "summary": "The README describes each module and never the whole. It says that no library can apply the framework, and leaves the repositories, the root block of a library of several modules and the rest to the first release.",
        "evidence": [
          "`README.md:8-9` — nothing is published yet, and no library can apply the framework",
          "`README.md:319-320` — how a library applies the framework is the first release's account",
          "`README.md:287-290` — the root script's two `apply false` lines, in prose with no snippet",
          "`README.md` — names no Gradle version a library needs",
          "#14, its acceptance criteria — the settings block, the module block, the root block, a plugin the framework does not carry, the Gradle range and how releases are versioned"
        ],
        "source": "../architecture.md §11 unit 12",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "documented-blocks",
          "name": "The README documents each block a library writes, the root block among them",
          "verdict": "accepted",
          "summary": "The settings block, the module block and the root block, a plugin the framework does not carry, the Gradle range and the versioning of releases.",
          "why": "The three plugins do not cover a library's root project, so the library writes that block itself.",
          "source": "../architecture.md §4, §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "root-plugin",
          "name": "A plugin for the root of a multi-module library, in place of a documented block",
          "verdict": "declined",
          "why": "It is left out of the framework's first release and has its own issue, #17.",
          "source": "../architecture.md §4, F3",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "page-under-docs",
          "name": "A page of its own under `docs/`",
          "verdict": "declined",
          "why": "The README is where a library looks, and the issue asks for the README.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-readmes-account"
        },
        {
          "id": "spread-over-sections",
          "name": "The account spread over the sections on each plugin",
          "verdict": "declined",
          "why": "A reader would have to put it together.",
          "source": "plan.md §5.3",
          "link": "plan.md#53-the-readmes-account"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "\"Applying the framework\" stands right after \"Status\", with six subsections: the settings, a module, the root script, a plugin the framework does not carry, the Gradle version and how releases are versioned.",
            "state": "as-planned"
          },
          {
            "text": "One library, `sample`, with the modules `core` and `stats`, runs through the scripts.",
            "state": "as-planned"
          },
          {
            "text": "The root script has the framework's two plugins with `apply false`, and Dokka with one line for each module.",
            "state": "as-planned"
          },
          {
            "text": "The sections on each plugin stayed the reference. The account links to them, and the catalog's own import snippet gave way to a link. The publishing plugin's section was given how long a release waits for Maven Central, and, for a module without the JVM library plugin, a script with plugins of its own and what that script needs around it.",
            "state": "amended"
          },
          {
            "text": "\"How releases are versioned\" lists the framework's own surface and says that what the checks report is not part of it, nor the versions of the tools it carries.",
            "state": "as-planned"
          },
          {
            "text": "The status names `1.0.0` as the version of the first release and links to the releases page for what is out.",
            "state": "as-planned"
          }
        ],
        "files": [
          "README.md"
        ],
        "changes": [
          {
            "what": "The script for a module without the JVM library plugin applies its own plugins, `kotlin(\"jvm\")` and the publishing plugin.",
            "why": "The test then builds the block without the JVM library plugin, as its text describes.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The README says how long a library's release waits for Maven Central, 15 minutes unless `SONATYPE_CLOSE_TIMEOUT_SECONDS` says otherwise, and what to read after a build that fails there.",
            "why": "A build that fails there can still end in a release.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The README and `CONTRIBUTING.md` give about twenty-five minutes for the first run of the test sets that start nested builds.",
            "why": "A wording corrected after the review.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The README says where `kotlin(\"jvm\")` stands without a version, below the root script of a library of several modules, and what a library of one module writes.",
            "why": "The script for a module without the JVM library plugin did not state that it needs the root script to bring the Kotlin plugin.",
            "when": "Quality Review 2 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The README and `CONTRIBUTING.md` give about half an hour for the first run of the test sets that start nested builds.",
            "why": "The three sets took 31 minutes together in the last run.",
            "when": "Quality Review 2 fixes",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One new section, \"Applying the framework\", stands right after \"Status\", with the issue's six topics as its subsections.",
            "ref": "plan.md#53-the-readmes-account",
            "excerpt": {
              "ref": "plan.md#53-the-readmes-account",
              "heading": "5.3 The README's account",
              "paragraph": "One new section, \"Applying the framework\", stands right after \"Status\". It has the six topics of the issue as six subsections. The sections on each plugin stay the reference, and the account links to them instead of repeating a setting's table. Three passages that would now say the same thing twice give way to a link: the catalog's own snippet with the paragraph after it, and the publishing plugin's sentence on the root's API reference.",
              "hash": "c3591debb13c"
            }
          },
          {
            "text": "One library of the modules `core` and `stats` runs through the section's scripts.",
            "ref": "plan.md#53-the-readmes-account",
            "excerpt": {
              "ref": "plan.md#53-the-readmes-account",
              "heading": "5.3 The README's account",
              "paragraph": "One new section, \"Applying the framework\", stands right after \"Status\". It has the six topics of the issue as six subsections. The sections on each plugin stay the reference, and the account links to them instead of repeating a setting's table. Three passages that would now say the same thing twice give way to a link: the catalog's own snippet with the paragraph after it, and the publishing plugin's sentence on the root's API reference.",
              "hash": "c3591debb13c"
            }
          },
          {
            "text": "The root script has the framework's two plugins with `apply false` and the API reference over the modules.",
            "ref": "plan.md#53-the-readmes-account",
            "excerpt": {
              "ref": "plan.md#53-the-readmes-account",
              "heading": "5.3 The README's account",
              "paragraph": "One new section, \"Applying the framework\", stands right after \"Status\". It has the six topics of the issue as six subsections. The sections on each plugin stay the reference, and the account links to them instead of repeating a setting's table. Three passages that would now say the same thing twice give way to a link: the catalog's own snippet with the paragraph after it, and the publishing plugin's sentence on the root's API reference.",
              "hash": "c3591debb13c"
            }
          },
          {
            "text": "The sections on each plugin stay the reference, and the account links to them.",
            "ref": "plan.md#53-the-readmes-account",
            "excerpt": {
              "ref": "plan.md#53-the-readmes-account",
              "heading": "5.3 The README's account",
              "paragraph": "One new section, \"Applying the framework\", stands right after \"Status\". It has the six topics of the issue as six subsections. The sections on each plugin stay the reference, and the account links to them instead of repeating a setting's table. Three passages that would now say the same thing twice give way to a link: the catalog's own snippet with the paragraph after it, and the publishing plugin's sentence on the root's API reference.",
              "hash": "c3591debb13c"
            }
          },
          {
            "text": "\"How releases are versioned\" lists the framework's own surface, and what its checks report is not part of it.",
            "ref": "plan.md#53-the-readmes-account",
            "excerpt": {
              "ref": "plan.md#53-the-readmes-account",
              "heading": "5.3 The README's account",
              "paragraph": "One new section, \"Applying the framework\", stands right after \"Status\". It has the six topics of the issue as six subsections. The sections on each plugin stay the reference, and the account links to them instead of repeating a setting's table. Three passages that would now say the same thing twice give way to a link: the catalog's own snippet with the paragraph after it, and the publishing plugin's sentence on the root's API reference.",
              "hash": "c3591debb13c"
            }
          },
          {
            "text": "The status names `1.0.0` as the version of the first release and sends the reader to the releases page for what is out.",
            "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
            "excerpt": {
              "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
              "heading": "5.6 What is said of the release before it happens",
              "paragraph": "The change lands before the release, and Central serves the files some time after it. One text is true at all three moments.",
              "hash": "795c4516432d"
            }
          }
        ],
        "defense": "A library that starts needs one text to follow from its settings to its root script, and one example that runs through it. The sections on each plugin stay the reference, so no table is repeated. The rules the landed units left for this account each have their place in it, among them the two `apply false` lines, without which a root script can break the build of its modules.",
        "steps": [
          {
            "id": "account-section",
            "what": "Write \"Applying the framework\" with its six topics.",
            "files": [
              "README.md"
            ],
            "check": "each acceptance criterion on the README has its subsection",
            "link": "plan.md#63-readmemd"
          },
          {
            "id": "account-reference",
            "what": "Turn the passages that would repeat it into links, and correct the status and every sentence on the release.",
            "files": [
              "README.md"
            ],
            "check": "no sentence says that nothing is published yet",
            "link": "plan.md#63-readmemd"
          }
        ],
        "tests": [
          "e2e — `ReadmeSnippetsEndToEndTest`, new: every Kotlin block of the README is built",
          "gating — `ReleaseDocumentsGatingTest`, new: the README's coordinates are at their lines' versions"
        ],
        "risks": [
          "The prose, the tables and the shell commands are not tested.",
          "A library that tries the README before Maven Central serves the files gets `Could not find`. The README says that serving can take a while longer and links to the releases page.",
          "The README names Gradle 9.7.1 as tested. That later releases of Gradle 9 work is expected and not shown."
        ],
        "source": "plan.md §5.3, §5.6, §6.3",
        "link": "plan.md#53-the-readmes-account"
      }
    },
    {
      "id": "changelogs",
      "group": "Documents",
      "name": "The first section of each CHANGELOG",
      "system": "markers",
      "where": "CHANGELOG.md, markers-core/CHANGELOG.md",
      "gap": {
        "kind": "missing",
        "summary": "Neither CHANGELOG has a release section, and the root file does not name the markers' release. The organization's rule still asks for one CHANGELOG in each repository; its sentence for a second version line is open.",
        "evidence": [
          "`CHANGELOG.md:9` — the framework line's entries, all under `Unreleased`",
          "`markers-core/CHANGELOG.md:11` — the markers' entries, all under `Unreleased`",
          "`CONTRIBUTING.md:296-297` — the markers' changes are recorded in their own file, and the root file names each of their releases in one line",
          "SpartanLaboratories/.github#33, open — the rule has nothing for the CHANGELOG of a second version line"
        ],
        "source": "../architecture.md §1, §8.7",
        "link": "../architecture.md#87-organization-rules-and-documents"
      },
      "options": [
        {
          "id": "file-per-line",
          "name": "A CHANGELOG for each version line, the root file naming each markers release with a link",
          "verdict": "accepted",
          "summary": "Each file gets its first `## [1.0.0]` section.",
          "why": "The markers have a version of their own and are released only when they change.",
          "source": "../architecture.md §1",
          "link": "../architecture.md#1-requirements"
        },
        {
          "id": "fixed-groups-kept",
          "name": "The `### Fixed` groups kept in the first sections",
          "verdict": "declined",
          "why": "No version was published that their seven entries fix. What a library can see of them goes into `### Added`.",
          "source": "plan.md §5.5",
          "link": "plan.md#55-the-changelogs-the-tags-and-the-release-notes"
        }
      ],
      "asBuilt": {
        "state": "partially-built",
        "summary": "Both files have their `## [1.0.0]` section, with `### Added` alone, below an empty `## [Unreleased]`, and the root's link leads to the markers' heading. Left: the date, `2026-12-24` now, is set to the day of the landing just before it, and the tags and the GitHub releases with these sections as their notes follow the release.",
        "files": [
          "CHANGELOG.md",
          "markers-core/CHANGELOG.md"
        ],
        "changes": [
          {
            "what": "The root `CHANGELOG.md` names all eight conventions of `build-logic`.",
            "why": "A wording corrected after the review.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each line's CHANGELOG has a `## [1.0.0] - <date>` section below an empty `## [Unreleased]`.",
            "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
            "excerpt": {
              "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
              "heading": "5.5 The changelogs, the tags and the release notes",
              "paragraph": "Each line's CHANGELOG has an empty `## [Unreleased]` and below it `## [1.0.0] - <date>`, where `<date>` is the day of the landing. The implementer writes the day of the work. Just before the landing the date is set to its day, in both headings and in the root's link, and `ReleaseDocumentsGatingTest` fails when the link and the markers' heading differ. · There is one group, `### Added`. The seven entries under `### Fixed`, six in the root file and one in the markers', go: no version was published that they fix. What a library can see of them is in `Added`, such as `build-base` in compile scope …",
              "hash": "c89ea8f36d03"
            }
          },
          {
            "text": "Each section has one group, `### Added`, and no `### Fixed`.",
            "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
            "excerpt": {
              "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
              "heading": "5.5 The changelogs, the tags and the release notes",
              "paragraph": "Each line's CHANGELOG has an empty `## [Unreleased]` and below it `## [1.0.0] - <date>`, where `<date>` is the day of the landing. The implementer writes the day of the work. Just before the landing the date is set to its day, in both headings and in the root's link, and `ReleaseDocumentsGatingTest` fails when the link and the markers' heading differ. · There is one group, `### Added`. The seven entries under `### Fixed`, six in the root file and one in the markers', go: no version was published that they fix. What a library can see of them is in `Added`, such as `build-base` in compile scope …",
              "hash": "c89ea8f36d03"
            }
          },
          {
            "text": "The root CHANGELOG names the markers' release in one entry, with a link to its section.",
            "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
            "excerpt": {
              "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
              "heading": "5.5 The changelogs, the tags and the release notes",
              "paragraph": "Each line's CHANGELOG has an empty `## [Unreleased]` and below it `## [1.0.0] - <date>`, where `<date>` is the day of the landing. The implementer writes the day of the work. Just before the landing the date is set to its day, in both headings and in the root's link, and `ReleaseDocumentsGatingTest` fails when the link and the markers' heading differ. · There is one group, `### Added`. The seven entries under `### Fixed`, six in the root file and one in the markers', go: no version was published that they fix. What a library can see of them is in `Added`, such as `build-base` in compile scope …",
              "hash": "c89ea8f36d03"
            }
          },
          {
            "text": "The tags are `1.0.0` for the framework line and `markers-core-1.0.0` for the markers line.",
            "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
            "excerpt": {
              "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
              "heading": "5.5 The changelogs, the tags and the release notes",
              "paragraph": "Each line's CHANGELOG has an empty `## [Unreleased]` and below it `## [1.0.0] - <date>`, where `<date>` is the day of the landing. The implementer writes the day of the work. Just before the landing the date is set to its day, in both headings and in the root's link, and `ReleaseDocumentsGatingTest` fails when the link and the markers' heading differ. · There is one group, `### Added`. The seven entries under `### Fixed`, six in the root file and one in the markers', go: no version was published that they fix. What a library can see of them is in `Added`, such as `build-base` in compile scope …",
              "hash": "c89ea8f36d03"
            }
          },
          {
            "text": "The notes of each GitHub release are its line's CHANGELOG section.",
            "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
            "excerpt": {
              "ref": "plan.md#55-the-changelogs-the-tags-and-the-release-notes",
              "heading": "5.5 The changelogs, the tags and the release notes",
              "paragraph": "Each line's CHANGELOG has an empty `## [Unreleased]` and below it `## [1.0.0] - <date>`, where `<date>` is the day of the landing. The implementer writes the day of the work. Just before the landing the date is set to its day, in both headings and in the root's link, and `ReleaseDocumentsGatingTest` fails when the link and the markers' heading differ. · There is one group, `### Added`. The seven entries under `### Fixed`, six in the root file and one in the markers', go: no version was published that they fix. What a library can see of them is in `Added`, such as `build-base` in compile scope …",
              "hash": "c89ea8f36d03"
            }
          }
        ],
        "defense": "The sections are the notes of the two GitHub releases, so each is written for a reader who has never seen the framework. The organization's rule for the CHANGELOG of a second version line is in force and is followed: the markers keep their own file, and the root file names their release with a link.",
        "steps": [
          {
            "id": "changelog-root",
            "what": "Write the framework line's section, with the entry that names the markers' release.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the link leads to the markers' heading",
            "link": "plan.md#64-the-changelogs"
          },
          {
            "id": "changelog-markers",
            "what": "Write the markers line's section.",
            "files": [
              "markers-core/CHANGELOG.md"
            ],
            "check": "the heading reads `## [1.0.0] - <date>`",
            "link": "plan.md#64-the-changelogs"
          },
          {
            "id": "changelog-date",
            "what": "Set the day of the landing in both headings and in the link just before the landing.",
            "files": [
              "CHANGELOG.md",
              "markers-core/CHANGELOG.md"
            ],
            "check": "`ReleaseDocumentsGatingTest` passes, and both headings are read once more against the rule",
            "link": "plan.md#55-the-changelogs-the-tags-and-the-release-notes"
          }
        ],
        "tests": [
          "gating — `ReleaseDocumentsGatingTest`, new: each line's newest section is for its version, and the root links to each released section of the markers"
        ],
        "risks": [
          "A landing that slips past midnight leaves the headings a day old, so the date is set last."
        ],
        "source": "plan.md §5.5, §6.4",
        "link": "plan.md#55-the-changelogs-the-tags-and-the-release-notes"
      }
    },
    {
      "id": "site-status",
      "group": "Documents",
      "name": "The site's pre-release status",
      "system": "project-site",
      "where": "website/index.html, website/README.md",
      "gap": {
        "kind": "missing",
        "summary": "The landing page says that nothing is published yet and calls its plugin ids and coordinates planned. Both stop being true at the first release.",
        "evidence": [
          "`website/index.html:7`, `website/index.html:11` — the two description metas",
          "`website/index.html:52`, `website/index.html:57` — the line above the page's title, and its opening paragraph",
          "`website/index.html:81`, `website/index.html:85` — the modules' introduction and the table's column header",
          "`website/README.md:17-20` — the maintainers' note that names the five places and leaves them to the first release"
        ],
        "source": "../13-project-site/consequences.md §4",
        "link": "../13-project-site/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "five-elements",
          "name": "The released state in the page's five elements, with no version number",
          "verdict": "accepted",
          "summary": "The page was built for this change: its status is in five elements and nowhere else.",
          "why": "A page that names no version has nothing to go stale at a later release.",
          "source": "../13-project-site/plan.md §5.1",
          "link": "../13-project-site/plan.md#51-the-landing-page"
        },
        {
          "id": "install-section",
          "name": "An install section or a version number on the landing page",
          "verdict": "declined",
          "why": "A release would leave it stale. The page links to the releases page and to the README's account in its place.",
          "source": "plan.md §4, §5.6",
          "link": "plan.md#56-what-is-said-of-the-release-before-it-happens"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The release status was taken out of the five elements: the two descriptions in the page's head, the hero's eyebrow and lede, and the modules section with its table's header.",
            "state": "as-planned"
          },
          {
            "text": "The hero's lede was given two links, to the releases page and to the README's account of how a library applies the framework.",
            "state": "as-planned"
          },
          {
            "text": "The page was left without a version number, and the maintainers' notes in `website/README.md` and `CONTRIBUTING.md` now say that a release leaves it as it is.",
            "state": "as-planned"
          },
          {
            "text": "One rule in `website/assets/styles.css` underlined the lede's links, and `ProjectSiteAccessibilityNonFunctionalTest` was given a test that holds it. In pictures of the page in both themes they are underlined and stand apart from the text.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "The look of the lede's links was checked on pictures of the page rendered in each theme, not by switching the theme by hand.",
            "why": "The pictures show what the check asks for: both links underlined and apart from the text in each theme. The theme button was not exercised; the change leaves `site.js` as it is.",
            "when": "stage verification",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`ProjectSiteAccessibilityNonFunctionalTest` holds the underline of the lede's links.",
            "why": "The links' colour alone does not set them apart from the text, so the rule must not go unseen.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`ProjectSiteAccessibilityNonFunctionalTest` holds that the lede has a link, and that the last `text-decoration` the stylesheet gives the lede's links, comments aside, is the underline.",
            "why": "The links' colour alone does not set them apart from the text, so the rule must not go unseen.",
            "when": "Quality Review 1 fixes, tightened after Quality Review 2",
            "link": "final-implementation.md#deviations"
          }
        ],
        "files": [
          "website/index.html",
          "website/assets/styles.css",
          "website/README.md",
          "CONTRIBUTING.md",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The landing page's five elements state no release status.",
            "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
            "excerpt": {
              "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
              "heading": "5.6 What is said of the release before it happens",
              "paragraph": "The change lands before the release, and Central serves the files some time after it. One text is true at all three moments.",
              "hash": "795c4516432d"
            }
          },
          {
            "text": "The hero's lede links to the releases page and to the README's account.",
            "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
            "excerpt": {
              "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
              "heading": "5.6 What is said of the release before it happens",
              "paragraph": "The change lands before the release, and Central serves the files some time after it. One text is true at all three moments.",
              "hash": "795c4516432d"
            }
          },
          {
            "text": "The page still names no version number.",
            "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
            "excerpt": {
              "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
              "heading": "5.6 What is said of the release before it happens",
              "paragraph": "The change lands before the release, and Central serves the files some time after it. One text is true at all three moments.",
              "hash": "795c4516432d"
            }
          },
          {
            "text": "One stylesheet rule underlines the lede's links, whose colour alone is too close to the text's.",
            "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
            "excerpt": {
              "ref": "plan.md#56-what-is-said-of-the-release-before-it-happens",
              "heading": "5.6 What is said of the release before it happens",
              "paragraph": "The change lands before the release, and Central serves the files some time after it. One text is true at all three moments.",
              "hash": "795c4516432d"
            }
          }
        ],
        "defense": "The change lands before the release, and Maven Central serves the files some time after it. A page that states no status is true at all three moments and stays true if the release is put off, so no second change is needed.",
        "steps": [
          {
            "id": "site-page",
            "what": "Take the status out of the five elements and put the two links into the lede.",
            "files": [
              "website/index.html"
            ],
            "check": "`ProjectSiteGatingTest` passes, and no page says that it is pre-release",
            "link": "plan.md#67-contributingmd-and-the-site"
          },
          {
            "id": "site-links",
            "what": "Underline the lede's links.",
            "files": [
              "website/assets/styles.css"
            ],
            "check": "the links are looked at in both themes",
            "link": "plan.md#67-contributingmd-and-the-site"
          },
          {
            "id": "site-notes",
            "what": "Rewrite the maintainers' notes on what the page says of releases.",
            "files": [
              "website/README.md",
              "CONTRIBUTING.md"
            ],
            "check": "the notes name no status",
            "link": "plan.md#67-contributingmd-and-the-site"
          }
        ],
        "tests": [
          "gating — `ProjectSiteGatingTest`, unchanged: the page names no version number"
        ],
        "risks": [
          "The merge deploys the page before the release is out. The page says where the releases are, never which one is out."
        ],
        "source": "plan.md §5.6, §6.7",
        "link": "plan.md#56-what-is-said-of-the-release-before-it-happens"
      }
    },
    {
      "id": "central-release",
      "group": "Release",
      "name": "The release to Maven Central",
      "system": "repository-build",
      "where": "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
      "gap": {
        "kind": "missing",
        "summary": "None of the five modules is on Maven Central, and a version published there can never be changed or removed. Central checks the form of the 32 files, not what they hold. The form can be checked before the upload; whether the credentials may publish to the namespace, and whether Central can fetch the public key, shows only at the upload. The build stops waiting for the validation after 15 minutes, and the upload can still be published after that.",
        "evidence": [
          "Maven Central, read on 2026-12-23 — no `build-base`, `build-catalog` or `markers-core` under `io.github.spartanlaboratories`",
          "`README.md:416-419` — what a file repository proves, and what waits for the first release",
          "#1's `architecture.md:207` — the assumption that Central accepts the marker artifacts and the catalog, left to this unit",
          "#1's `architecture.md:1092-1094` — a failed validation publishes nothing, so both lines stay unreleased together",
          "`research/central-upload-and-its-outcomes.md` §1 — what Central requires of each kind of module, and what it does not check: the intended version, the contents and the dependencies",
          "`research/central-upload-and-its-outcomes.md` §4 — each way the release build can end, and whether something may have been published",
          "`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:40-42` — the wait of up to 15 minutes, which no property in `gradle.properties` makes longer",
          "`research/README.md`, Measured in trial builds — the release's 32 files, signed and complete at `1.0.0` in a copy of this repository"
        ],
        "source": "research/README.md, Summary; ../architecture.md §3, §12",
        "link": "research/README.md#summary"
      },
      "options": [
        {
          "id": "one-invocation",
          "name": "One invocation over the five modules, after the landing",
          "verdict": "accepted",
          "summary": "It goes through the organization's release process. If Central rejects an artifact, this repository's publication convention is corrected before the release is retried.",
          "why": "Both lines are released together, and a failed validation leaves neither half published.",
          "source": "../architecture.md §3, §11, §12",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "release-workflow",
          "name": "A release workflow in this repository",
          "verdict": "declined",
          "why": "A release goes through the organization's release process, which every repository shares.",
          "source": "../architecture.md §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "check-in-the-build",
          "name": "A check task inside the release build",
          "verdict": "declined",
          "why": "It would read the very files the upload sends. Maven Central checks their form, and the tests cover what they hold.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-release"
        },
        {
          "id": "published-by-hand",
          "name": "An upload that a person publishes afterwards",
          "verdict": "declined",
          "why": "It leaves a deployment on the Portal that a later step has to publish or drop.",
          "source": "plan.md §5.7",
          "link": "plan.md#57-the-release"
        }
      ],
      "asBuilt": {
        "state": "partially-built",
        "summary": "What comes before the landing is built: the hour's wait in `gradle.properties`, which a test holds; the section on releases in `CONTRIBUTING.md`; and the signed rehearsal, which ended with the files complete and signed and none naming a snapshot. Left: the release itself, after the landing, with its checks of the key and the credentials, the upload, and, as soon as its build succeeds, the tags and the two GitHub releases. The publication is confirmed later.",
        "files": [
          "gradle.properties",
          "build-logic/src/main/kotlin/buildframework.publication.gradle.kts",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
          "CONTRIBUTING.md",
          "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/e2e/annotation/MarkersFilesEndToEndTest.kt"
        ],
        "changes": [
          {
            "what": "`MarkersFilesEndToEndTest` holds the eleven files of `markers-core` and `markers-core-jvm`, their checksums, what their sources and javadoc jars hold, and the licence, developer and SCM entries of both POMs.",
            "why": "The plan left the list of files to the signed rehearsal.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`RootBuildFilesGatingTest` also fails when the Maven publish plugin names no `SONATYPE_` property that `gradle.properties` sets.",
            "why": "An upgrade of the plugin that renames the property of the release's wait is then seen.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A comment of `buildframework.publication` says that nothing is uploaded where a task fails.",
            "why": "A wording corrected after the review.",
            "when": "Quality Review 1 fixes",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The tags are pushed and the two GitHub releases made as soon as the release build succeeds, not once Central says `PUBLISHED`.",
            "why": "A build that succeeds has had the upload validated, and Maven Central then publishes it with no further step.",
            "when": "Document step",
            "link": "plan.md#when-it-is-done"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The release is one Gradle build from the merged commit that names `publishAndReleaseToMavenCentral` for each of the five modules.",
            "ref": "plan.md#57-the-release",
            "excerpt": {
              "ref": "plan.md#57-the-release",
              "heading": "5.7 The release",
              "paragraph": "",
              "hash": "510b2df0909e"
            }
          },
          {
            "text": "A signed rehearsal before the landing compares the files with the list of 32 and verifies each signature, with nothing uploaded.",
            "ref": "plan.md#93-the-signed-rehearsal",
            "excerpt": {
              "ref": "plan.md#93-the-signed-rehearsal",
              "heading": "9.3 The signed rehearsal",
              "paragraph": "A test publication is unsigned at every version, so no test sees a signed file. The script below publishes the five modules to an empty folder of its own, not to `~/.m2`, signed with a key it makes for the run, and compares the files with the list of 5.7. It needs no key or credential of the machine. It is run from the repository's root and is not committed.",
              "hash": "a945e22c8cae"
            }
          },
          {
            "text": "The signing key, the credentials and the key server are checked by the release step, the properties by name only.",
            "ref": "plan.md#57-the-release",
            "excerpt": {
              "ref": "plan.md#57-the-release",
              "heading": "5.7 The release",
              "paragraph": "",
              "hash": "510b2df0909e"
            }
          },
          {
            "text": "A release waits an hour for Maven Central's validation, by `SONATYPE_CLOSE_TIMEOUT_SECONDS` in the root `gradle.properties`.",
            "ref": "plan.md#57-the-release",
            "excerpt": {
              "ref": "plan.md#57-the-release",
              "heading": "5.7 The release",
              "paragraph": "",
              "hash": "510b2df0909e"
            }
          },
          {
            "text": "After a build that ends without an answer, the deployment's state on the Portal is read before anything is uploaded again.",
            "ref": "plan.md#57-the-release",
            "excerpt": {
              "ref": "plan.md#57-the-release",
              "heading": "5.7 The release",
              "paragraph": "",
              "hash": "510b2df0909e"
            }
          },
          {
            "text": "The tags and the GitHub releases are made once Central says `PUBLISHED`.",
            "ref": "plan.md#57-the-release",
            "excerpt": {
              "ref": "plan.md#57-the-release",
              "heading": "5.7 The release",
              "paragraph": "",
              "hash": "510b2df0909e"
            }
          }
        ],
        "defense": "A version on Maven Central can never be changed, so everything that can be tested is tested before the upload. One build is one deployment, and a release takes every upload of its build, so all five modules go in one. The wait is an hour, because a build that stops waiting changes nothing at Maven Central and only loses the answer.",
        "steps": [
          {
            "id": "release-wait",
            "what": "Set the hour's wait, and name it where the convention uses it.",
            "files": [
              "gradle.properties",
              "build-logic/src/main/kotlin/buildframework.publication.gradle.kts"
            ],
            "check": "`RootBuildFilesGatingTest` holds the entry",
            "link": "plan.md#65-the-versions-and-what-holds-them"
          },
          {
            "id": "release-rules",
            "what": "Write down how a release is made and what to read when its build fails.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "the section names the one invocation",
            "link": "plan.md#67-contributingmd-and-the-site"
          },
          {
            "id": "release-rehearsal",
            "what": "Publish the five modules to an empty folder, signed with a key made for the run.",
            "files": [],
            "check": "the files are the 32 of the plan's list, each signature verifies, and none names a `-SNAPSHOT`",
            "link": "plan.md#93-the-signed-rehearsal"
          },
          {
            "id": "release-upload",
            "what": "After the landing, check what only the release can check, then run the one build and follow the deployment to its end.",
            "files": [],
            "check": "Maven Central says `PUBLISHED` and serves the nine version folders",
            "link": "plan.md#57-the-release"
          }
        ],
        "tests": [
          "gating — `RootBuildFilesGatingTest`, one more: a release waits 3600 seconds",
          "e2e — `PluginModuleFilesEndToEndTest`, `MarkerArtifactsEndToEndTest` and `PublishedCatalogEndToEndTest`, unchanged: their release branch runs for the first time"
        ],
        "risks": [
          "Whether Maven Central's validation accepts the plugin markers and the catalog shows only at the upload. If it does not, nothing is published, and the same version is released again after a correction.",
          "Whether the credentials may publish to the namespace shows only there too. A refusal publishes nothing.",
          "A build can end while the upload can still be published. The deployment's state decides what comes next, never a second upload.",
          "Nothing yet refuses a release of one module beside an upload of another (#57)."
        ],
        "source": "plan.md §5.7, §9.3",
        "link": "plan.md#57-the-release"
      }
    },
    {
      "id": "built-by-release",
      "group": "Left for later",
      "name": "The test modules built by the latest release",
      "system": "acceptance-tests",
      "where": "test-harness/, acceptance-tests/",
      "gap": {
        "kind": "missing",
        "summary": "No module of this repository applies the framework as Maven Central serves it: its tests take the plugins built from source. That cannot change before `1.0.0` is on Central.",
        "evidence": [
          "#1's `architecture.md:254-257` — the follow-up, which waits for `1.0.0` on Central",
          "#23, open — `test-harness` and `acceptance-tests` built by the latest release"
        ],
        "source": "../architecture.md §4, F10",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "after-the-release",
          "name": "Left to #23, once `1.0.0` is on Central: the two test modules, at a pinned release",
          "verdict": "accepted",
          "summary": "The release is named by an exact version, which moves in a pull request of its own after each release.",
          "why": "The first release can be built no other way than by this repository's own build logic: nothing is on Central before it.",
          "source": "../architecture.md §5",
          "link": "../architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "own-logic-for-all",
          "name": "This repository's own build logic for every module after the first release too",
          "verdict": "declined",
          "why": "Nothing here would then use the artifacts as Central serves them.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        },
        {
          "id": "dynamic-version",
          "name": "A dynamic version in place of the pin",
          "verdict": "declined",
          "why": "One commit could build with another release on another day, and a defective release would reach every build at once.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "`test-harness` and `acceptance-tests` stay on this repository's own conventions, since no release exists to build them with; #23 changes that after the release.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "A guard that refuses a release of one module beside an upload of another ([#57][i57]). Until then the release is the one invocation of 5.7. · Retries for HTTP 429 from Maven Central ([#46][i46]). · The rest a root script of a library can hold, `verifyDocsAggregate`, the toolchain resolver and an umbrella's construction, and a root plugin ([#17][i17]). · Building `test-harness` and `acceptance-tests` by the framework's latest release ([#23][i23]). Both stay on the repository's own conventions, since no release exists to build them with. · The moves of the organization's libraries onto the …",
              "hash": "bf36380723c0"
            }
          }
        ],
        "defense": "The follow-up needs `1.0.0` on Maven Central, which only the release after this change brings. Until then the two test modules are built as every other module here is.",
        "tests": [],
        "risks": [],
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The change publishes nothing. It sets both version lines to `1.0.0`, and the release after its landing uploads nine publications to Maven Central, the first version of each, which can never be changed. From that release on the settings, the plugin ids, the task names, the coordinates and the alias names are frozen. In the repository, one setting has a new name, a test builds the README's snippets, and `check` ties the documents that name a version to it.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "unreleased": true,
      "note": "the change sets both version lines to `1.0.0` and publishes nothing; the five modules' first release follows its landing"
    },
    "downstream": [
      {
        "who": "The five modules, new at `1.0.0`: `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`",
        "kind": "artifact",
        "system": "repository-build",
        "effect": "additive",
        "summary": "Nine publications of 32 files, the three plugin markers and `markers-core-jvm` among them, released in one build after the landing. A mistake in one stays, and only a new version answers it.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The organization's libraries",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Once Maven Central serves the release, each can move onto the framework in an issue of its own, with the README's account to follow and a surface that only a major release breaks. None changes here.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "Anyone building the repository",
        "kind": "operator",
        "system": "repository-build",
        "effect": "behaviour",
        "summary": "Every build is at `1.0.0`. `publishToMavenLocal` fails without a signing key, and with one it leaves a release version in the local Maven repository that can shadow the released one. `check` fails when the README, a CHANGELOG or the root's link does not agree with `gradle.properties`.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The end-to-end set",
        "kind": "operator",
        "system": "acceptance-tests",
        "effect": "additive",
        "summary": "Two more classes. `ReadmeSnippetsEndToEndTest` runs four nested builds, about a minute on the work machine, and a change to the README runs its set again. `MarkersFilesEndToEndTest` starts no nested build.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "`test-harness`",
        "kind": "system",
        "system": "test-harness",
        "effect": "additive",
        "summary": "A reader of a Markdown document's Kotlin blocks, and an init script that puts a plugin source's file repositories in front of a build's own. The harness stays unpublished.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The project site",
        "kind": "system",
        "system": "project-site",
        "effect": "additive",
        "summary": "The merge deploys the landing page without its pre-release status, before the release is out. The page links to the releases page and to the README's account.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "#23, the test modules built by the latest release",
        "kind": "system",
        "system": "acceptance-tests",
        "effect": "additive",
        "summary": "It can start once Maven Central serves `1.0.0`.",
        "link": "consequences.md#5-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "A library of the organization",
        "system": null,
        "need": "none",
        "summary": "The setting's old name has no user: nothing was published, and no library applies the framework.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "A later version bump",
        "system": "repository-build",
        "need": "required",
        "summary": "It moves the README's coordinates and the line's CHANGELOG section with the entry in `gradle.properties`. `ReleaseDocumentsGatingTest` names each document that is behind.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A new README block that is no build script",
        "system": "acceptance-tests",
        "need": "required",
        "summary": "It needs a place in `ReadmeLibrary`, or the end-to-end class fails. Any other new Kotlin block is built with no change to the test.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A module published outside its `test` repository",
        "system": "repository-build",
        "need": "required",
        "summary": "It needs a signing key, which the Maven publish plugin asks for at every version that is no snapshot.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "api": [
      {
        "surface": "`repository.sourceRef`, in place of `repository.defaultBranch`",
        "system": "publishing-plugin",
        "change": "changed",
        "tier": "stable-core",
        "extendTier": null,
        "summary": "The branch, tag or commit the API reference's source links lead to; the default stays `HEAD`. It is Stable Core from the first release on, like every other setting.",
        "link": "plan.md#52-the-settings-surface-frozen"
      },
      {
        "surface": "`KotlinSnippet`",
        "system": "test-harness",
        "change": "added",
        "tier": null,
        "extendTier": null,
        "summary": "Reads the Kotlin blocks of a Markdown document, and the scripts of a block that names its files. A member of the unpublished harness, for which the plan states no stability tier.",
        "link": "plan.md#62-the-harness"
      },
      {
        "surface": "`PluginSource.Published.initScript()`",
        "system": "test-harness",
        "change": "added",
        "tier": null,
        "extendTier": null,
        "summary": "Gives the init script that puts the file repositories in front of those a build names itself. A member of the unpublished harness, for which the plan states no stability tier.",
        "link": "plan.md#62-the-harness"
      }
    ],
    "conversion": [],
    "changes": [
      {
        "entry": "downstream.3",
        "what": "The end-to-end set gains two classes, not one: `MarkersFilesEndToEndTest` is the second.",
        "why": "The plan left the list of the markers' files to the signed rehearsal, and a test holds it now. It starts no nested build.",
        "when": "Quality Review 1 fixes",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "entry": "api.1",
        "what": "`KotlinSnippet` also has `looseCount`, which counts what looks like the opening of a Kotlin block.",
        "why": "The test of the README's snippets compares it with what the reader read, so no block goes unbuilt unseen.",
        "when": "Quality Review 1 fixes",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts"
  },
  "tests": {
    "updated": "2026-12-24T02:11:20Z",
    "added": [
      {
        "class": "KotlinSnippetDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinSnippetDeterministicTest.kt",
        "tests": 15,
        "stage": "harness",
        "rows": [
          "snippet-test"
        ],
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T02:11:20Z"
        }
      },
      {
        "class": "ReleaseDocumentsGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ReleaseDocumentsGatingTest.kt",
        "tests": 3,
        "stage": "versions",
        "rows": [
          "version-lines",
          "changelogs",
          "readme-account"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T01:07:04Z"
        }
      },
      {
        "class": "ReadmeSnippetsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt",
        "tests": 9,
        "stage": "snippet-test",
        "rows": [
          "snippet-test",
          "readme-account"
        ],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T02:11:20Z"
        }
      },
      {
        "class": "MarkersFilesEndToEndTest",
        "module": "markers-core",
        "testSet": "e2e",
        "path": "markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/e2e/annotation/MarkersFilesEndToEndTest.kt",
        "tests": 4,
        "rows": [
          "central-release"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T02:11:20Z"
        }
      }
    ],
    "amended": [
      {
        "class": "ApiDocsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt",
        "stage": "rename",
        "tests": 19,
        "rows": [
          "settings-surface"
        ],
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T01:07:04Z"
        }
      },
      {
        "class": "AppliedPluginsComponentTest",
        "module": "build-publishing",
        "testSet": "component",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt",
        "stage": "rename",
        "tests": 3,
        "rows": [
          "settings-surface"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T01:07:04Z"
        }
      },
      {
        "class": "SettingsBlocksIntegrationTest",
        "module": "build-publishing",
        "testSet": "integration",
        "path": "build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt",
        "stage": "rename",
        "tests": 2,
        "rows": [
          "settings-surface"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T01:07:04Z"
        }
      },
      {
        "class": "PluginSourceDeterministicTest",
        "module": "test-harness",
        "testSet": "deterministic",
        "path": "test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt",
        "tests": 15,
        "stage": "harness",
        "rows": [
          "snippet-test"
        ],
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T01:07:04Z"
        }
      },
      {
        "class": "RootBuildFilesGatingTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt",
        "tests": 21,
        "stage": "versions",
        "rows": [
          "version-lines",
          "central-release"
        ],
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T02:11:20Z"
        }
      },
      {
        "class": "FrameworkVersionsEndToEndTest",
        "module": "acceptance-tests",
        "testSet": "e2e",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt",
        "stage": "versions",
        "tests": 1,
        "rows": [
          "version-lines"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T01:07:04Z"
        }
      },
      {
        "class": "AcceptanceModuleGatingTest",
        "module": "acceptance-tests",
        "testSet": "gating",
        "path": "acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt",
        "tests": 5,
        "stage": "snippet-test",
        "rows": [
          "snippet-test"
        ],
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-24T01:07:04Z"
        }
      },
      {
        "class": "ProjectSiteAccessibilityNonFunctionalTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt",
        "rows": [
          "site-status"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T02:11:20Z"
        },
        "tests": 8
      }
    ],
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "JVM build framework: convention plugins, version catalog and the organization's markers",
    "asOf": "2026-12-23",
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 11,
        "title": "The markers module",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 12,
        "title": "The acceptance tests",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 13,
        "title": "The project site",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
        "what": "The Correction of Quality Review 1 was saved without its two stages: the update sent at 2026-12-24 01:51:27 UTC carried them, and they were left out when it was recorded. They are restored on that Correction's saved visit: the fixes for Quality Review 1's findings, finished at 01:51:27 UTC with the report that update gave, and Quality Review 2, started at the same time. They were established from that update as it was received, and checked against the visit's own times and report. No start of the fixes was recorded, so none is shown.",
        "when": "2026-12-24"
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
    "9": "../9-published-output-checks/dashboard.html",
    "10": "../10-published-version-catalog/dashboard.html",
    "11": "../11-markers/dashboard.html",
    "12": "../12-acceptance-tests/dashboard.html",
    "13": "../13-project-site/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "repository-build": "../../../dashboards/repository-build/index.html",
      "acceptance-tests": "../../../dashboards/acceptance-tests/index.html",
      "markers": "../../../dashboards/markers/index.html",
      "publishing-plugin": "../../../dashboards/publishing-plugin/index.html",
      "project-site": "../../../dashboards/project-site/index.html",
      "test-harness": "../../../dashboards/test-harness/index.html"
    }
  }
}
);
